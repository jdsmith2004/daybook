/* The free lifetime gift (supporter.ts, Gift): claimed only while the window is open, kept for good after it, through every
   path that replaces settings, and kept apart from paid tips. */
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import * as core from '../src/index';
import {
  claimGift,
  giftAsk,
  giftLater,
  extraOpen,
  giftClaimable,
  giftHeld,
  isSupporter,
  keepGift,
  normGift,
  patOpen,
  PROMO_FIRST,
  promoEnded,
  promoHeld,
  promoOpen,
  normPromo,
  setPromo,
  giftEb,
  giftLine,
  GIFT_WORDS,
  supBest,
  type Supporter,
  tipAsk,
  tipButton,
  tipLifetime,
} from '../src/index';
import type { Settings } from '../src/types';

const PROMO_UNTIL = PROMO_FIRST.until;
const IN = Date.parse('2026-12-10T18:00:00Z');
const AFTER = PROMO_UNTIL + 3600_000;
const st = (u = 1, more: Partial<Settings> = {}): Settings => ({ ...core.normSettings({ start: '2026-10-01', u }), u, ...more }) as Settings;
const tip: Supporter = { since: IN + 5000, kind: 'tip', until: null, src: 'apple', cents: 500, ref: 'T1' };

describe('the free lifetime gift', () => {
  /* the app holds the server's first answer (lib/promo.ts); each test that needs another sets it */
  beforeEach(() => setPromo(PROMO_FIRST));
  afterEach(() => setPromo(null));

  it('the window closes at the end of December 31 in Chicago', () => {
    expect(promoOpen(Date.parse('2026-12-31T23:59:00-06:00'))).toBe(true);
    expect(promoOpen(Date.parse('2027-01-01T00:00:00-06:00'))).toBe(false);
  });

  it('claimed in the window, it makes a supporter and opens the extras', () => {
    const a = st();
    expect(giftClaimable(a, IN)).toBe(true);
    const b = claimGift(a, IN);
    expect(b.gift).toEqual({ at: IN });
    expect(giftHeld(b)).toBe(true);
    expect(isSupporter(b, IN)).toBe(true);
    expect(extraOpen(b, 'sync', IN)).toBe(true);
    expect(extraOpen(b, 'stats', IN)).toBe(true);
    /* claimed once: a second claim changes nothing */
    expect(claimGift(b, IN + 1)).toBe(b);
  });

  it('cannot be claimed after the window', () => {
    const a = st();
    expect(giftClaimable(a, AFTER)).toBe(false);
    expect(claimGift(a, AFTER)).toBe(a);
    expect(isSupporter(a, AFTER)).toBe(false);
    /* a gift is never judged by today's window, which can move: one claimed is held */
    expect(giftHeld(st(1, { gift: { at: AFTER } }))).toBe(true);
    expect(normGift({ at: 0 })).toBeNull();
    expect(normGift({ at: 'soon' })).toBeNull();
  });

  it('a supporter already never claims it', () => {
    expect(giftClaimable(st(1, { sup: tip }), IN + 6000)).toBe(false);
  });

  it('is kept for good after the window closes', () => {
    const b = claimGift(st(), IN);
    const later = Date.parse('2030-06-01T12:00:00Z');
    expect(isSupporter(b, later)).toBe(true);
    expect(extraOpen(b, 'sync', later)).toBe(true);
    /* and the deeper pattern stays open after Daybook Pattern goes on sale, like a tip from before that day */
    expect(patOpen(b, later, PROMO_UNTIL + 86400_000)).toBe(true);
  });

  it('the window opens on December 5, 2026', () => {
    expect(promoOpen(Date.parse('2026-12-04T23:00:00-06:00'))).toBe(false);
    expect(promoOpen(Date.parse('2026-12-05T00:00:00-06:00'))).toBe(true);
  });

  it('while it can be claimed it is the one ask; once held, every tip ask stops for good', () => {
    const tk = '2026-12-10';
    const near = { now: IN, sos: null };
    expect(tipAsk({}, st(), tk, 12, null, 'https://x', near)).toBe(false);
    expect(giftAsk({}, st(), tk, near)).toBe(true);
    /* put off for today: back tomorrow */
    expect(giftAsk({}, giftLater(st(), tk, IN).st!, tk, near)).toBe(false);
    expect(giftAsk({}, giftLater(st(), tk, IN).st!, '2026-12-11', { now: IN + 86400_000, sos: null })).toBe(true);
    /* never in the hours after an SOS */
    expect(giftAsk({}, st(), tk, { now: IN, sos: IN - 3600_000 })).toBe(false);
    const b = claimGift(st(), IN);
    expect(giftAsk({}, b, tk, near)).toBe(false);
    expect(tipButton({}, tk, 'https://x', b, IN)).toBe(false);
    const after = { now: AFTER + 86400_000 * 3, sos: null };
    expect(tipAsk({}, b, '2027-01-04', 12, null, 'https://x', after)).toBe(false);
    /* someone who never claimed it is asked for a tip again once it is over */
    expect(giftAsk({}, st(), '2027-01-04', after)).toBe(false);
    expect(tipAsk({}, st(), '2027-01-04', 12, null, 'https://x', after)).toBe(true);
  });

  it('newer settings from the account without it do not take it away', () => {
    const snap = { settings: st(100, { gift: { at: IN } }), days: {}, reviews: {} };
    const m = core.mergeRemote(snap, {}, [{ id: 'settings', u: 200, data: st(200) }]);
    expect(m.snap.settings?.u).toBe(200);
    expect(m.snap.settings?.gift).toEqual({ at: IN });
  });

  it('an older backup and a device joining an account keep it', () => {
    const here = { settings: st(100, { gift: { at: IN } }), days: {}, reviews: {} };
    expect(core.restoreBackup(here, { settings: st(10), days: {}, reviews: {} }, 500).snap.settings?.gift).toEqual({ at: IN });
    const recs = [
      { id: 'settings' as const, u: 50, data: st(50) },
      { id: 'days/2026-10-02' as const, u: 50, data: core.normDay({ events: [{ id: 'e', time: '22:00', outcome: 'rode' }] }, '2026-10-02') },
    ];
    const j = core.joinRecords(here, recs);
    expect((j.recs.find((r) => r.id === 'settings')!.data as Settings).gift).toEqual({ at: IN });
  });

  it('keepGift keeps the earlier claim and never takes one away', () => {
    const a = st(1, { gift: { at: IN } });
    expect(keepGift(a, null)).toBe(a);
    expect(keepGift(a, { at: IN + 10 })).toBe(a);
    expect(keepGift(a, { at: IN - 10 }).gift).toEqual({ at: IN - 10 });
    expect(keepGift(st(), { at: IN }).gift).toEqual({ at: IN });
    expect(keepGift(a, { at: AFTER })).toBe(a);
    expect(keepGift(a, { at: 0 })).toBe(a);
  });

  it('a gift and a later tip: the tip is kept as a paid tip, and the gift counts toward nothing paid', () => {
    const b = claimGift(st(), IN);
    expect(tipLifetime(b.sup)).toBe(false);
    expect(core.supPaid(b.sup, IN)).toBe(false);
    const c = core.keepSup(b, tip);
    expect(c.sup).toEqual(tip);
    expect(c.gift).toEqual({ at: IN });
    expect(core.supPaid(c.sup, IN + 6000)).toBe(true);
    expect(supBest(c.sup, null)).toEqual(tip);
  });

  it('with no answer from the server ever (offline on the first open), there is no gift and no card, and the tips ask as before', () => {
    setPromo(null);
    expect(promoHeld()).toBeNull();
    expect(promoOpen(IN)).toBe(false);
    expect(giftClaimable(st(), IN)).toBe(false);
    expect(giftAsk({}, st(), '2026-12-10', { now: IN, sos: null })).toBe(false);
    expect(tipAsk({}, st(), '2026-12-10', 12, null, 'https://x', { now: IN, sos: null })).toBe(true);
    expect(giftEb()).toBe('A gift');
    expect(giftLine()).toBe('Everything a supporter gets, free and for good.');
  });

  it('the server turns it off (its end set to now): no card, and the gift page says it ended', () => {
    setPromo({ until: IN - 1, last: '2026-12-10' });
    expect(giftClaimable(st(), IN)).toBe(false);
    expect(promoEnded(IN)).toBe(true);
    /* before the window began, it never says it ended */
    expect(promoEnded(Date.parse('2026-11-01T12:00:00Z'), { until: Date.parse('2026-11-01T00:00:00Z'), last: '2026-10-31' })).toBe(false);
    expect(promoEnded(IN, null)).toBe(false);
  });

  it('the server moves the end: the card follows, and its words name the new day', () => {
    const jan = { until: Date.parse('2027-01-16T06:00:00Z'), last: '2027-01-15' };
    setPromo(jan);
    expect(giftClaimable(st(), PROMO_UNTIL + 86400_000)).toBe(true);
    expect(giftEb()).toBe('A gift, until January 15');
    expect(giftLine()).toBe('Everything a supporter gets, free and for good, when you claim it by January 15.');
    setPromo(PROMO_FIRST);
    expect(giftEb()).toBe('A gift, until December 31');
  });

  it('claimed, then the server ends it or says nothing: the gift stays for good', () => {
    const b = claimGift(st(), IN);
    setPromo({ until: IN + 10, last: '2026-12-10' });
    expect(isSupporter(b, IN + 86400_000)).toBe(true);
    setPromo(null);
    expect(isSupporter(b, IN + 86400_000)).toBe(true);
    expect(extraOpen(b, 'sync', IN + 86400_000)).toBe(true);
  });

  it('a server answer is cleaned: nonsense is no answer', () => {
    expect(normPromo({ until: PROMO_UNTIL, last: '2026-12-31' })).toEqual(PROMO_FIRST);
    expect(normPromo({ on: false, until: null, last: null })).toBeNull();
    expect(normPromo({ until: PROMO_UNTIL, last: 'soon' })).toBeNull();
    expect(normPromo('x')).toBeNull();
  });

  it('no word the build carries names a day', () => {
    for (const w of Object.values(GIFT_WORDS)) expect(w).not.toMatch(/December|January|31/);
    const e = core.WHATS_NEW.find((x: { v: string }) => x.v === '1.3.7')!;
    expect(JSON.stringify(e)).not.toMatch(/December|January|31/);
  });
});
