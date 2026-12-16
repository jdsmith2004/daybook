/* Supporters on the server (src/supporter.ts) through the sync handler: the sync gate, the grandfather rule, web tips
   (Stripe Checkout Sessions), Apple tips, the open door for a signed-out device, and closing an account. Stripe and Apple
   are stand-ins here (test/apple.test.ts checks the real Apple verifier); the rules around them are the real ones. */
import { GRANDFATHER_BEFORE, PROMO_FIRST, type Supporter } from '@daybook/core';
import type { APIGatewayProxyEventV2WithJWTAuthorizer } from 'aws-lambda';
import { beforeEach, describe, expect, it } from 'vitest';

import { BadProof, type AppleTip } from '../src/apple';
import { MemoryStore } from '../src/store';
import { NotSetUp, type StripeSession } from '../src/stripe';
import { claimStripe as claimStripeDirect, supKeep, type Pay } from '../src/supporter';
import { promoAnswer, promoLast, promoUntil } from '../src/promo';
import { makeHandler, OPEN_CLAIM, OPEN_PROMO } from '../src/sync';

const A = 'aaaaaaaa-1111-4111-8111-111111111111';
const B = 'bbbbbbbb-2222-4222-8222-222222222222';
let now = GRANDFATHER_BEFORE + 86400_000;
let store: MemoryStore;
let sessions: Record<string, StripeSession>;
let stripeCalls: number;
let apple: Record<string, AppleTip>;
let created: Record<string, number>;
let pay: Pay;
let handler: ReturnType<typeof makeHandler>;
/* the free gift's end, as the function's setting would say it (promo.ts) */
let until: number | null = PROMO_FIRST.until;

function ev(method: string, o: { user?: string | null; body?: unknown; query?: Record<string, string>; route?: string } = {}) {
  const user = o.user === undefined ? A : o.user;
  return {
    routeKey: o.route ?? `${method} /sync`,
    requestContext: { http: { method }, authorizer: user == null ? undefined : { jwt: { claims: { sub: user, username: user }, scopes: [] } } },
    queryStringParameters: o.query,
    body: o.body === undefined ? undefined : JSON.stringify(o.body),
    isBase64Encoded: false,
  } as unknown as APIGatewayProxyEventV2WithJWTAuthorizer;
}
const call = async (e: APIGatewayProxyEventV2WithJWTAuthorizer) => {
  const r = await handler(e);
  return { status: r.statusCode ?? 0, body: JSON.parse(r.body as string) };
};
const day = (k: string, u: number) => ({
  id: `days/${k}`,
  u,
  data: { d: k, events: [{ id: 'e' + u, time: '22:00', outcome: 'rode' }], checkin: null, p: null, u },
});
const push = (user: string | null = A) => call(ev('POST', { user, body: { records: [day('2026-10-14', 500)] } }));
const sup = (user = A) => call(ev('GET', { user, query: { sup: '1' } }));
const claimStripe = (session: string, user: string | null = A) => call(ev('POST', { user, query: { claim: 'stripe' }, body: { session } }));
const claimOpen = (session: string) => call(ev('POST', { user: null, route: OPEN_CLAIM, body: { session } }));
const claimApple = (jws: string, user = A) => call(ev('POST', { user, query: { claim: 'apple' }, body: { jws } }));

const cs = (id: string, over: Partial<StripeSession> = {}): StripeSession => ({
  id,
  mode: 'payment',
  status: 'complete',
  payment_status: 'paid',
  amount_total: 500,
  currency: 'usd',
  client_reference_id: null,
  created: 1_800_000_000,
  ...over,
});
const ID1 = 'cs_test_a1b2c3d4e5f6g7h8';
const ID2 = 'cs_test_z9y8x7w6v5u4t3s2';

beforeEach(() => {
  now = GRANDFATHER_BEFORE + 86400_000;
  store = new MemoryStore();
  sessions = {};
  stripeCalls = 0;
  apple = {};
  created = {};
  pay = {
    stripe: async (id) => {
      stripeCalls++;
      return sessions[id] ?? null;
    },
    apple: async (jws) => {
      const t = apple[jws];
      if (!t) throw new BadProof('Apple could not confirm that purchase.');
      return t;
    },
    createdAt: async (u) => created[u] ?? null,
  };
  until = PROMO_FIRST.until;
  handler = makeHandler(
    store,
    () => now,
    undefined,
    pay,
    undefined,
    () => until,
  );
});

describe('the sync gate', () => {
  it('a new account with no tip cannot save, and nothing is stored', async () => {
    const r = await push();
    expect(r.status).toBe(402);
    expect(r.body.need).toBe('support');
    expect(await store.hasData(A)).toBe(false);
    expect((await sup()).body.sup).toBeNull();
  });

  it('but it can still read, erase, and close its account', async () => {
    expect((await call(ev('GET', { query: { since: '0' } }))).status).toBe(200);
    expect((await call(ev('DELETE'))).status).toBe(200);
    expect((await call(ev('GET', { query: { erased: '1' } }))).status).toBe(200);
    expect((await call(ev('DELETE', { query: { all: '1' } }))).status).toBe(200);
  });

  it('a supporter saves as before', async () => {
    sessions[ID1] = cs(ID1);
    expect((await claimStripe(ID1)).status).toBe(200);
    expect((await push()).status).toBe(200);
  });

  it('monthly support that has ended stops new saves, and keeps what was saved', async () => {
    await store.putSup(A, { since: 1, kind: 'monthly', until: now + 1000, src: 'stripe' });
    expect((await push()).status).toBe(200);
    now += 2000;
    expect((await push()).status).toBe(402);
    const g = await call(ev('GET', { query: { since: '0' } }));
    expect(g.body.records.length).toBe(1);
    /* the data it holds does not make it grandfathered: it has a record, so the rule never runs */
    expect((await sup()).body.sup.src).toBe('stripe');
  });
});

describe('grandfathered accounts', () => {
  it('an account that already holds synced data keeps sync, for good', async () => {
    await store.putIfNewer(A, { id: 'settings', u: 1, s: 1, d: '{}' });
    expect((await push()).status).toBe(200);
    const s = (await sup()).body.sup as Supporter;
    expect(s.src).toBe('grandfather');
    expect(s.until).toBeNull();
    /* kept, so it holds even if the data goes */
    await call(ev('DELETE'));
    expect((await sup()).body.sup.src).toBe('grandfather');
  });

  it('a deleted log (records turned into deletions) counts as synced data too', async () => {
    await store.putIfNewer(A, { id: 'days/2026-10-01', u: 1, s: 1, d: null });
    expect((await push()).status).toBe(200);
  });

  it('an account made before the cutoff keeps sync even if it never synced; one made after does not', async () => {
    created[A] = GRANDFATHER_BEFORE - 1;
    created[B] = GRANDFATHER_BEFORE + 1;
    expect((await push(A)).status).toBe(200);
    expect((await push(B)).status).toBe(402);
  });

  it('when Cognito cannot be asked, the data rule alone decides', async () => {
    pay.createdAt = async () => {
      throw new Error('AccessDenied');
    };
    expect((await push()).status).toBe(402);
  });

  it('a tip later replaces the grandfathered record (it carries the amount), and nothing is lost', async () => {
    await store.putIfNewer(A, { id: 'settings', u: 1, s: 1, d: '{}' });
    expect((await sup()).body.sup.src).toBe('grandfather');
    sessions[ID1] = cs(ID1, { amount_total: 1000 });
    const r = await claimStripe(ID1);
    expect(r.body.sup.src).toBe('stripe');
    expect(r.body.sup.cents).toBe(1000);
    expect((await push()).status).toBe(200);
  });
});

describe('web tips (Stripe)', () => {
  it('a paid session of $5 or more makes a supporter, once per session', async () => {
    sessions[ID1] = cs(ID1);
    const r = await claimStripe(ID1);
    expect(r.status).toBe(200);
    expect(r.body.sup).toMatchObject({ kind: 'tip', until: null, src: 'stripe', cents: 500, ref: ID1 });
    expect(r.body.sup.since).toBe(1_800_000_000_000);
    /* the same account bringing it again is fine */
    expect((await claimStripe(ID1)).status).toBe(200);
    /* another account cannot use it */
    const b = await claimStripe(ID1, B);
    expect(b.status).toBe(409);
    expect((await sup(B)).body.sup).toBeNull();
  });

  it('refuses unpaid, too small, other currencies, other modes, unknown and malformed sessions', async () => {
    sessions[ID1] = cs(ID1, { payment_status: 'unpaid' });
    expect((await claimStripe(ID1)).status).toBe(409);
    sessions[ID1] = cs(ID1, { amount_total: 499 });
    expect((await claimStripe(ID1)).body.error).toMatch(/\$5 or more/);
    sessions[ID1] = cs(ID1, { currency: 'eur', amount_total: 2000 });
    expect((await claimStripe(ID1)).status).toBe(409);
    sessions[ID1] = cs(ID1, { mode: 'subscription' });
    expect((await claimStripe(ID1)).status).toBe(409);
    expect((await claimStripe(ID2)).status).toBe(404);
    stripeCalls = 0;
    expect((await claimStripe('cs_test_../../v1/charges')).status).toBe(400);
    expect((await claimStripe('pi_123')).status).toBe(400);
    expect(stripeCalls).toBe(0);
    expect((await sup()).body.sup).toBeNull();
  });

  it('a session paid from a signed-in account goes to that account, whoever brings it', async () => {
    sessions[ID1] = cs(ID1, { client_reference_id: B });
    expect((await claimStripe(ID1, A)).status).toBe(403);
    expect((await sup(A)).body.sup).toBeNull();
    /* a signed-out device brings it: the tip goes to B, and the device gets a record to keep */
    const o = await claimOpen(ID1);
    expect(o.status).toBe(200);
    expect(o.body.sup.src).toBe('stripe');
    expect((await sup(B)).body.sup.src).toBe('stripe');
    expect((await push(B)).status).toBe(200);
  });

  it('a tip from a signed-out device is linked to the first account that brings it, and only that one', async () => {
    sessions[ID1] = cs(ID1);
    const o = await claimOpen(ID1);
    expect(o.status).toBe(200);
    expect(o.body.sup.ref).toBe(ID1);
    expect(store.claims.get('stripe/' + ID1)?.sub).toBe('');
    /* the same signed-out device can ask again (an answer lost on the way) */
    expect((await claimOpen(ID1)).status).toBe(200);
    expect((await claimStripe(ID1, A)).status).toBe(200);
    expect((await claimStripe(ID1, B)).status).toBe(409);
    /* once linked, a signed-out device is told to sign in */
    expect((await claimOpen(ID1)).status).toBe(409);
  });

  it('the open door never reads a sign-in sent to it', async () => {
    sessions[ID1] = cs(ID1);
    const e = ev('POST', { user: A, route: OPEN_CLAIM, body: { session: ID1 } });
    expect((await call(e)).status).toBe(200);
    expect((await sup(A)).body.sup).toBeNull();
    /* and it does nothing but claim */
    expect((await call(ev('POST', { user: null, route: OPEN_CLAIM, body: { records: [day('2026-10-14', 1)] } }))).status).toBe(400);
  });

  it('says plainly when web tips are not set up yet, or Stripe cannot be reached', async () => {
    pay.stripe = async () => {
      throw new NotSetUp('no key');
    };
    expect((await claimStripe(ID1)).status).toBe(503);
    pay.stripe = async () => {
      throw new Error('ECONNRESET');
    };
    expect((await claimStripe(ID1)).status).toBe(502);
    delete pay.stripe;
    expect((await claimStripe(ID1)).status).toBe(503);
  });

  it('needs a sign-in on the signed-in door', async () => {
    expect((await claimStripe(ID1, null)).status).toBe(401);
  });
});

describe('Apple tips', () => {
  const tip = (over: Partial<AppleTip> = {}): AppleTip => ({ tier: 'kind', otid: '1000', since: 123, cents: 500, token: null, env: 'Production', ...over });

  it('a checked purchase makes a supporter, and opens sync', async () => {
    apple.j1 = tip();
    const r = await claimApple('j1');
    expect(r.status).toBe(200);
    expect(r.body.sup).toMatchObject({ src: 'apple', cents: 500, since: 123, ref: '1000', until: null });
    expect((await push()).status).toBe(200);
  });

  it('refuses what Apple did not sign, and a purchase made for another account', async () => {
    expect((await claimApple('nope')).status).toBe(400);
    apple.j2 = tip({ token: B });
    expect((await claimApple('j2', A)).status).toBe(403);
    expect((await claimApple('j2', B)).status).toBe(200);
  });

  it('one purchase opens one account; a restore on the same account is fine', async () => {
    apple.j1 = tip();
    apple.j1b = tip({ since: 456 }); /* the same purchase, restored on a new phone */
    expect((await claimApple('j1')).status).toBe(200);
    expect((await claimApple('j1b')).status).toBe(200);
    expect((await claimApple('j1', B)).status).toBe(409);
  });

  it('closing the account lets its tips go, so they can open a new account', async () => {
    apple.j1 = tip();
    sessions[ID1] = cs(ID1);
    await claimApple('j1');
    await claimStripe(ID1);
    await push();
    expect(store.claims.size).toBe(2);
    const d = await call(ev('DELETE', { query: { all: '1' } }));
    expect(d.status).toBe(200);
    expect(store.claims.size).toBe(0);
    expect(await store.getSup(A)).toBeNull();
    expect((await claimApple('j1', B)).status).toBe(200);
    expect((await claimStripe(ID1, B)).status).toBe(200);
  });

  it('a purchase linked to an account that is gone is free again, even if its claim was left behind', async () => {
    apple.j1 = tip();
    await claimApple('j1');
    /* the account closed, but the claim was not removed (a failure part way) */
    store.sups.delete(A);
    expect((await claimApple('j1', B)).status).toBe(200);
  });
});

describe('which record is kept', () => {
  const g: Supporter = { since: 1, kind: 'tip', until: null, src: 'grandfather' };
  const t: Supporter = { since: 2, kind: 'tip', until: null, src: 'apple', cents: 500 };
  const m: Supporter = { since: 3, kind: 'monthly', until: 100, src: 'stripe' };
  it('no end beats an end; a paid tip replaces a grandfathered record; else the first stays', () => {
    expect(supKeep(null, m)).toBe(m);
    expect(supKeep(m, t)).toBe(t);
    expect(supKeep(t, m)).toBe(t);
    expect(supKeep(g, m)).toBe(g);
    expect(supKeep(g, t)).toBe(t);
    expect(supKeep(t, g)).toBe(t);
    /* a tip of $10 or more replaces a smaller one, since it opens more; between two of a size, the first stays */
    const small = { ...t, cents: 500 };
    const big = { ...t, since: t.since + 9, cents: 1000 };
    expect(supKeep(small, big)).toBe(big);
    expect(supKeep(big, small)).toBe(big);
    expect(supKeep(big, { ...big, since: big.since + 1, cents: 3000 })).toBe(big);
    expect(supKeep(m, { ...m, until: 200 }).until).toBe(200);
  });
});

describe('Daybook Pattern', () => {
  const FROM = 1000;
  const base = { otid: 'OTID', since: 5000, token: null, env: 'Sandbox' as const };
  const monthly = (until: number) => ({ ...base, pat: 'monthly' as const, until, cents: 300 });
  const pat = async (user = A) => (await sup(user)).body.pat;
  const stubApple = (jws: string, p: unknown) => (apple[jws] = p as AppleTip);

  it('an account with neither answers with nulls', async () => {
    expect((await sup()).body).toEqual({ sup: null, pat: null, gift: null });
  });
  it('monthly from Apple opens sync, and its record moves on with each renewal', async () => {
    stubApple('m1', monthly(now + 1000));
    const r = await claimApple('m1');
    expect(r.status).toBe(200);
    expect(r.body.pat.kind).toBe('monthly');
    expect(r.body.sup).toBeNull();
    expect((await push()).status).toBe(200);
    stubApple('m2', monthly(now + 90_000));
    expect((await claimApple('m2')).body.pat.until).toBe(now + 90_000);
    /* an older transaction brought later never moves it back */
    expect((await claimApple('m1')).body.pat.until).toBe(now + 90_000);
    expect((await pat()).kind).toBe('monthly');
  });
  it('a plan that has ended stops new saves after the grace days, and keeps what was saved', async () => {
    stubApple('m', monthly(now + 1000));
    await claimApple('m');
    expect((await push()).status).toBe(200);
    now += 1000 + 3 * 86400_000 - 1;
    expect((await push()).status).toBe(200);
    now += 2;
    expect((await push()).status).toBe(402);
    const g = await call(ev('GET', { query: { since: '0' } }));
    expect(g.body.records.length).toBe(1);
    /* the record stays, and the data it holds does not make the account grandfathered */
    expect((await pat()).kind).toBe('monthly');
    expect((await sup()).body.sup).toBeNull();
  });
  it('lifetime is a tip of $10 or more: it never ends, and a smaller tip before or after it does not replace it', async () => {
    const tip = (otid: string, since: number, cents: number) => ({
      otid,
      since,
      cents,
      tier: cents >= 1000 ? 'generous' : 'kind',
      token: null,
      env: 'Sandbox' as const,
    });
    stubApple('small', tip('S', 5000, 500));
    stubApple('big', tip('L', 6000, 1000));
    await claimApple('small');
    expect((await claimApple('big')).body.sup.cents).toBe(1000);
    expect((await claimApple('small')).body.sup.cents).toBe(1000);
    now += 1e12;
    expect((await push()).status).toBe(200);
  });
  it('a tip and the product live side by side, and neither claim drops the other', async () => {
    sessions[ID1] = cs(ID1);
    stubApple('m', monthly(now + 1000));
    expect((await claimStripe(ID1)).body.sup.kind).toBe('tip');
    const r = await claimApple('m');
    expect(r.body.sup.kind).toBe('tip');
    expect(r.body.pat.kind).toBe('monthly');
    /* the plan ends, and the tip still opens sync */
    now += 30 * 86400_000;
    expect((await push()).status).toBe(200);
  });
  it('a purchase from another Daybook account is refused, and so is one already linked', async () => {
    stubApple('x', { ...monthly(now + 1000), token: B });
    expect((await claimApple('x')).status).toBe(403);
    stubApple('m', monthly(now + 1000));
    expect((await claimApple('m')).status).toBe(200);
    expect((await claimApple('m', B)).status).toBe(409);
  });
  it('closing an account lets go of the purchase, so it can open another', async () => {
    stubApple('m', monthly(now + 1000));
    await claimApple('m');
    expect((await call(ev('DELETE', { query: { all: '1' } }))).status).toBe(200);
    expect((await pat()) ?? null).toBeNull();
    expect((await claimApple('m', B)).status).toBe(200);
  });

  describe('on the web', () => {
    const stripeClaim = (id: string, user: string) => claimStripeDirect(store, pay, user, user, id, now);
    it('a payment of $10 or more is a tip with its amount, which is what makes it lifetime', async () => {
      sessions[ID1] = cs(ID1, { amount_total: 1000 });
      const r = await stripeClaim(ID1, A);
      expect(r.sup).toMatchObject({ kind: 'tip', until: null, src: 'stripe', cents: 1000, ref: ID1 });
      expect(r.pat).toBeNull();
      expect((await push(A)).status).toBe(200);
    });
    it('a signed-out device keeps the record it brought, and it links to the first account that brings it', async () => {
      sessions[ID1] = cs(ID1, { amount_total: 1000 });
      const out = await stripeClaim(ID1, '');
      expect(out.sup?.ref).toBe(ID1);
      expect(await store.getSup(A)).toBeNull();
      expect((await stripeClaim(ID1, A)).sup?.cents).toBe(1000);
      expect((await store.getSup(A))?.sup.cents).toBe(1000);
      await expect(stripeClaim(ID1, B)).rejects.toThrow(/another Daybook account/);
    });
  });
});

describe('the free lifetime gift', () => {
  const PROMO_UNTIL = PROMO_FIRST.until;
  const claimGift = (at?: number, user = A) => call(ev('POST', { user, query: { gift: '1' }, body: at == null ? {} : { at } }));
  const promo = () => call(ev('GET', { user: null, route: OPEN_PROMO }));
  beforeEach(() => {
    now = Date.parse('2026-12-10T18:00:00Z');
  });

  it('the window comes from the setting: an ISO time or ms, and nothing (or nonsense) is no gift', () => {
    expect(promoUntil('2027-01-01T06:00:00Z')).toBe(PROMO_UNTIL);
    expect(promoUntil(String(PROMO_UNTIL))).toBe(PROMO_UNTIL);
    expect(promoUntil('')).toBeNull();
    expect(promoUntil(undefined)).toBeNull();
    expect(promoUntil('soon')).toBeNull();
    expect(promoLast(PROMO_UNTIL)).toBe('2026-12-31');
    expect(promoLast(Date.parse('2027-01-16T06:00:00Z'))).toBe('2027-01-15');
  });
  it('GET /sync/promo answers with no sign-in: on in the window, off after it, off with no setting', async () => {
    expect((await promo()).body).toEqual({ on: true, until: PROMO_UNTIL, last: '2026-12-31' });
    now = PROMO_UNTIL;
    expect((await promo()).body).toEqual({ on: false, until: PROMO_UNTIL, last: '2026-12-31' });
    until = null;
    expect((await promo()).body).toEqual({ on: false, until: null, last: null });
    /* never before the window's start, whatever the setting says */
    until = PROMO_UNTIL;
    expect(promoAnswer(until, Date.parse('2026-11-30T12:00:00Z')).on).toBe(false);
  });
  it('claimed while the window is open, it opens sync and is kept', async () => {
    expect((await push()).status).toBe(402);
    const r = await claimGift(now);
    expect(r.status).toBe(200);
    expect(r.body.gift).toEqual({ at: now });
    expect((await push()).status).toBe(200);
    expect((await sup()).body.gift).toEqual({ at: now });
  });
  it('a claim time in the future is stamped no later than now, and a second claim never moves it later', async () => {
    expect((await claimGift(now + 5000)).body.gift).toEqual({ at: now });
    now += 1000;
    expect((await claimGift(now)).body.gift).toEqual({ at: now - 1000 });
  });
  it('after the window, a new claim is refused, a phone that claimed in the window is taken, and a gift held stays', async () => {
    now = PROMO_UNTIL + 1000;
    expect((await claimGift()).status).toBe(409);
    expect((await push()).status).toBe(402);
    const r = await claimGift(PROMO_UNTIL - 60_000);
    expect(r.body.gift).toEqual({ at: PROMO_UNTIL - 60_000 });
    expect((await push()).status).toBe(200);
    /* a bad claim later never takes it away */
    expect((await claimGift(PROMO_UNTIL + 5)).body.gift).toEqual({ at: PROMO_UNTIL - 60_000 });
  });
  it('the owner moves the end later: a claim after the old end is taken', async () => {
    until = Date.parse('2027-01-16T06:00:00Z');
    now = PROMO_UNTIL + 86400_000;
    expect((await claimGift(now)).body.gift).toEqual({ at: now });
  });
  it('the owner ends it now (off): new claims are refused, and a gift claimed before stays and keeps sync', async () => {
    await claimGift(now);
    until = now + 1;
    now += 60_000;
    expect((await claimGift(now, B)).status).toBe(409);
    expect((await sup()).body.gift).toEqual({ at: now - 60_000 });
    expect((await push()).status).toBe(200);
    /* no setting at all: the same */
    until = null;
    expect((await claimGift(now, B)).status).toBe(409);
    expect((await push()).status).toBe(200);
  });
  it('a gift and a later tip: the tip is kept as a tip, the gift stays beside it', async () => {
    await claimGift(now);
    sessions['cs_test_aaaaaaaaaaaa'] = cs('cs_test_aaaaaaaaaaaa', { amount_total: 1000 });
    const r = await claimStripe('cs_test_aaaaaaaaaaaa');
    expect(r.status).toBe(200);
    expect(r.body.sup.cents).toBe(1000);
    const held = (await sup()).body;
    expect(held.sup.src).toBe('stripe');
    expect(held.gift).toEqual({ at: now });
  });
});
