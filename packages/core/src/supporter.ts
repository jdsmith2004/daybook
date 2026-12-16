/* Supporters. A tip of at least SUPPORT_MIN dollars makes a person a supporter (the owner, October 23, 2026), which opens
   the extras: sync and the safe copy, the deeper stats and pattern pages, and the extra flame looks. Care is never
   locked: SOS and its tools, Already happened, Planning a slip?, Rekindle, logging, the plan and Today stay free.

   The record is built so monthly support can come later without a change of shape: a tip has no end (until: null), and
   a monthly plan would set `until` to the end of the paid month. People who already had an account before tips opened
   sync keep it (src 'grandfather'): earned things stay earned.

   On the device the record lives in Settings.sup. For sync, the server keeps its own record and decides; the device
   copy only shows and hides the extras.

   Daybook Pattern (the owner, October 30, 2026) opens the deeper pattern, the month read and sync, and comes two ways: monthly
   ($3, Apple's subscription, its own record, Settings.pat) or lifetime, which is simply a tip of LIFETIME_USD or more. From the
   day it goes on sale (PATTERN_FROM) a smaller tip opens sync and the safe copy; a tip from before that day keeps everything it
   opened, for good. Until PATTERN_FROM is set, nothing changes for anyone. */
import type { DayKey, Settings } from './types';

/** where a tip goes (the old single tip page). Empty: nothing about tips shows. */
export const SUPPORT_URL: string = 'https://buy.stripe.com/fZudRb2Rn3QafC3gWCeUU00';
/** the public pages next to the web app (apps/mobile/public): help, the privacy policy and the terms, which the App
    Store links to as well */
export const SITE_URL = 'https://d3c9g6kent5bsr.cloudfront.net';

/** the smallest tip, in US dollars, that makes a supporter */
export const SUPPORT_MIN = 5;

/** where a supporter record came from */
export type SupSrc = 'apple' | 'stripe' | 'grandfather';

export interface Supporter {
  /** when it started, ms */
  since: number;
  /** a one-time tip, or (later) monthly support */
  kind: 'tip' | 'monthly';
  /** when it ends, ms. null: never (a tip, or a grandfathered account) */
  until: number | null;
  src: SupSrc;
  /** the tip's amount in cents, when known */
  cents?: number;
  /** what proves it, kept on the device so it can be linked to an account later: the Stripe Checkout Session id, or Apple's
      original transaction id. Never a card detail. */
  ref?: string;
}

/** the extras a supporter gets */
export type Extra = 'sync' | 'stats' | 'looks';

const SRCS: SupSrc[] = ['apple', 'stripe', 'grandfather'];

/** a record that came from somewhere else (storage, another device, the server), cleaned; null when it is not one */
export function normSup(x: unknown): Supporter | null {
  if (!x || typeof x !== 'object') return null;
  const o = x as Record<string, unknown>;
  const since = Number(o.since);
  if (!Number.isFinite(since) || since < 0) return null;
  if (o.kind !== 'tip' && o.kind !== 'monthly') return null;
  if (!SRCS.includes(o.src as SupSrc)) return null;
  const until = o.until == null ? null : Number(o.until);
  if (until != null && !Number.isFinite(until)) return null;
  /* a tip never ends; only monthly support has an end */
  if (o.kind === 'monthly' && until == null) return null;
  const out: Supporter = { since, kind: o.kind, until: o.kind === 'tip' ? null : until, src: o.src as SupSrc };
  const cents = Number(o.cents);
  if (o.cents != null && Number.isInteger(cents) && cents >= 0 && cents < 100_000_000) out.cents = cents;
  if (typeof o.ref === 'string' && /^[A-Za-z0-9_.-]{1,200}$/.test(o.ref)) out.ref = o.ref;
  return out;
}

/** whether a record is a supporter now */
export const supActive = (sup: Supporter | null | undefined, now = Date.now()): boolean => {
  const s = normSup(sup);
  return !!s && (s.until == null || s.until > now);
};

/** whether a record is a paid tip that is active now (not a grandfathered account) */
export const supPaid = (sup: Supporter | null | undefined, now = Date.now()): boolean => {
  const s = normSup(sup);
  return !!s && s.src !== 'grandfather' && supActive(s, now);
};

/* ---------- Daybook Pattern ---------- */

/** The moment Daybook Pattern went on sale, ms: set in the same change that turns it on (docs/launch.md), and never moved
    after that, because a tip from before it keeps the whole pattern. null: not on sale, and tips open what they always did. */
export const PATTERN_FROM: number | null = null;

/** what the monthly plan costs, in US dollars */
export const PAT_MONTHLY_USD = 3;
/** Apple's product for the monthly plan, an auto-renewable subscription. Lifetime is the tip products (TIP_USD). */
export const APPLE_MONTHLY = 'daybook.pattern.monthly';
/** a tip of this much or more is lifetime: it opens everything, for good */
export const LIFETIME_USD = 10;
export const LIFETIME_CENTS = LIFETIME_USD * 100;
/** whether a tip's record is enough to be lifetime */
export const tipLifetime = (s: Supporter | null | undefined): boolean => (s?.cents ?? 0) >= LIFETIME_CENTS;
/** days a monthly record stays open past its end, so a renewal that is late or still being retried never flashes a lock */
export const PAT_GRACE = 3;
const GRACE_MS = PAT_GRACE * 86400_000;

export interface PatRec {
  /** when it started, ms */
  since: number;
  kind: 'monthly';
  /** when the paid month ends, ms */
  until: number;
  src: 'apple';
  /** what it cost, in cents, when known */
  cents?: number;
  /** what proves it, as on a tip's record: Apple's original transaction id */
  ref?: string;
}

/** a record that came from somewhere else, cleaned; null when it is not one */
export function normPat(x: unknown): PatRec | null {
  if (!x || typeof x !== 'object') return null;
  const o = x as Record<string, unknown>;
  const since = Number(o.since);
  if (!Number.isFinite(since) || since < 0) return null;
  if (o.kind !== 'monthly' || o.src !== 'apple' || o.until == null) return null;
  const until = Number(o.until);
  if (!Number.isFinite(until)) return null;
  const out: PatRec = { since, kind: 'monthly', until, src: 'apple' };
  const cents = Number(o.cents);
  if (o.cents != null && Number.isInteger(cents) && cents >= 0 && cents < 100_000_000) out.cents = cents;
  if (typeof o.ref === 'string' && /^[A-Za-z0-9_.-]{1,200}$/.test(o.ref)) out.ref = o.ref;
  return out;
}

/** whether a record is active now: until its end and PAT_GRACE days after */
export const patActive = (pat: PatRec | null | undefined, now = Date.now()): boolean => {
  const p = normPat(pat);
  return !!p && p.until + GRACE_MS > now;
};

/** the better of two records: the later end, keeping the earlier start */
export function patBest(a: PatRec | null | undefined, b: PatRec | null | undefined): PatRec | null {
  if (!a) return b ?? null;
  if (!b) return a;
  const later = b.until > a.until ? b : a;
  return b.since < a.since && later === a ? { ...a, since: b.since } : a.since < b.since && later === b ? { ...b, since: a.since } : later;
}

/** the settings with the better of their own record and `pat`, the same object when that is what they had, as keepSup does */
export function keepPat<T extends Settings | null>(st: T, pat: PatRec | null | undefined): T {
  if (!st) return st;
  const mine = normPat(st.pat);
  const best = patBest(mine, normPat(pat));
  if (!best || JSON.stringify(best) === JSON.stringify(mine)) return st;
  return { ...st, pat: best };
}

/* ---------- the free lifetime gift (the owner, December 5, 2026) ---------- */

/** The gift: for a limited time, anyone can claim the supporter upgrade for free, for good, with one tap (no account, no code,
    no payment). It is not a payment, so it is kept apart from tips (Settings.gift, not Settings.sup): it never counts toward
    lifetime (tipLifetime), a tip made later is kept as a tip, and the tip asks stop once it is held (isSupporter). Claims are
    taken only while the window is open; a gift claimed in it is kept forever after, through every sync and backup (keepGift). */
export interface Gift {
  /** when it was claimed, ms */
  at: number;
}
/** the start of the window, ms: December 5, 2026, the day the owner said to build it, in Chicago. Nothing is claimed before it,
    whatever the server says, so a phone with a wrong clock never sees the gift early. */
export const PROMO_FROM = Date.parse('2026-12-05T06:00:00Z');

/** The window's end, as the sync server says it (GET /sync/promo, services/api promo.ts). It lives in the server's settings, never
    in an app build, so the owner can move or end it without a new build (the owner, December 16, 2026: "nah don't have an expiration
    date on apple can we do it somewhere where we set expiration from parameter store or smn", and "so i can change it when i want").
    The app keeps the last answer it got; with no answer ever, there is no gift to offer. */
export interface Promo {
  /** the end of the window, ms: claims are taken until then */
  until: number;
  /** the last day a claim is taken, in Chicago, for the words ("A gift, until December 31") */
  last: DayKey;
}
/** the first value of the server's setting: the end of December 31, 2026, in Chicago (CST, UTC-6). The demo uses it too. */
export const PROMO_FIRST: Promo = { until: Date.parse('2027-01-01T06:00:00Z'), last: '2026-12-31' };

/** an answer from the server (or the kept copy of one), cleaned; null when it is not one */
export function normPromo(x: unknown): Promo | null {
  if (!x || typeof x !== 'object') return null;
  const o = x as Record<string, unknown>;
  const until = Number(o.until);
  if (!Number.isFinite(until) || until <= 0) return null;
  const last = typeof o.last === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.last) ? (o.last as DayKey) : null;
  return last ? { until, last } : null;
}
/* the answer the app holds now (set from the server's answer, or the kept copy of it, by the app; the demo sets PROMO_FIRST) */
let held: Promo | null = null;
/** the server's answer, as the app last heard it; null for none, which offers no gift */
export const setPromo = (p: unknown): void => void (held = normPromo(p));
/** the answer the app holds now, or null */
export const promoHeld = (): Promo | null => held;

/** a gift record from somewhere else, cleaned; null when it is not one. A gift is never judged by today's window: the window
    can move, and a gift claimed in it is for good. */
export function normGift(x: unknown): Gift | null {
  if (!x || typeof x !== 'object') return null;
  const at = Number((x as Record<string, unknown>).at);
  if (!Number.isFinite(at) || at <= 0) return null;
  return { at };
}
/** whether the window for claiming is open now: the server said so, and it is after PROMO_FROM */
export const promoOpen = (now = Date.now(), p: Promo | null = held): boolean => !!p && now >= PROMO_FROM && now < p.until;
/** whether the window was open once and has ended, as far as the app has heard (the gift page says so; before it began, nothing) */
export const promoEnded = (now = Date.now(), p: Promo | null = held): boolean => !!p && now >= p.until && p.until > PROMO_FROM;
/** whether a gift is held: claimed while the window was open, kept for good */
export const giftHeld = (st: Pick<Settings, 'gift'> | null | undefined): boolean => !!normGift(st?.gift);
/** the better of two gifts: the earlier claim (both mean the same; the earlier is the one that was really first) */
export function giftBest(a: Gift | null | undefined, b: Gift | null | undefined): Gift | null {
  const x = normGift(a);
  const y = normGift(b);
  if (!x) return y;
  if (!y) return x;
  return y.at < x.at ? y : x;
}
/** the settings with the better of their own gift and `gift`, the same object when that is what they had, as keepSup does */
export function keepGift<T extends Settings | null>(st: T, gift: Gift | null | undefined): T {
  if (!st) return st;
  const mine = normGift(st.gift);
  const best = giftBest(mine, gift);
  if (!best || (mine && best.at === mine.at)) return st;
  return { ...st, gift: best };
}
/** whether the gift can be claimed now: the window is open, and the person is not a supporter or a gift holder already */
export const giftClaimable = (st: Holds, now = Date.now(), p: Promo | null = held): boolean => promoOpen(now, p) && !!st && !isSupporter(st, now);
/** the gift, claimed: the settings with it, or the same object when it cannot be claimed now */
export function claimGift<T extends Settings>(st: T, now = Date.now(), p: Promo | null = held): T {
  if (!giftClaimable(st, now, p)) return st;
  return { ...st, gift: { at: now } };
}

/** what a person holds, on their settings or as records just found */
type Holds = Pick<Settings, 'sup' | 'pat' | 'gift'> | null | undefined;

/** whether the whole pattern is open: the monthly plan while it is active, a tip of LIFETIME_USD or more, or a tip from before it
    went on sale, for good. On sale or not, a grandfathered account has only sync. */
export const patOpen = (st: Holds, now = Date.now(), from: number | null = PATTERN_FROM): boolean => {
  if (patActive(st?.pat, now)) return true;
  /* the gift opens what a tip opened on the day it was claimed, for good, like a tip from before Daybook Pattern went on sale */
  const g = normGift(st?.gift);
  if (g && (from == null || g.at < from)) return true;
  if (!supPaid(st?.sup, now)) return false;
  const s = normSup(st?.sup)!;
  return from == null || s.since < from || tipLifetime(s);
};

/** whether a month's read can be opened: while the pattern is open, every month; after a monthly plan has ended, the months
    that finished while it was active, which stay readable for good. monthEnd: the moment that month was over, ms. */
export const patMonthOpen = (st: Holds, monthEnd: number, now = Date.now(), from: number | null = PATTERN_FROM): boolean => {
  if (patOpen(st, now, from)) return true;
  const p = normPat(st?.pat);
  return !!p && monthEnd <= p.until;
};

/** whether the person on this device is a supporter now: a tip, Daybook Pattern or the free gift, not a grandfathered account
    (which keeps sync only, and is still asked, and thanked, like anyone who has not tipped) */
export const isSupporter = (st: Holds, now = Date.now()): boolean => supPaid(st?.sup, now) || patActive(st?.pat, now) || giftHeld(st);

/** whether an extra is open. Sync and the looks open with support, and sync also for an account from before tips. The
    deeper pattern opens with patOpen, which is the same as support until Daybook Pattern is on sale. */
export const extraOpen = (st: Settings | null | undefined, extra: Extra, now = Date.now(), from: number | null = PATTERN_FROM): boolean =>
  extra === 'stats' ? patOpen(st, now, from) : isSupporter(st, now) || (extra === 'sync' && supActive(st?.sup, now));

/** whether a payment of this many cents is enough to make a supporter */
export const tipEnough = (cents: number): boolean => Number.isFinite(cents) && cents >= SUPPORT_MIN * 100;

/** which of two paid tips to keep: a lifetime one over a smaller one (it opens everything whatever its date), else the
    earlier, because the first tip's date decides what it keeps (patOpen). So what a person holds never shrinks. */
export const tipBetter = (cur: Supporter, next: Supporter): Supporter => {
  if (tipLifetime(cur) !== tipLifetime(next)) return tipLifetime(next) ? next : cur;
  return next.since < cur.since ? next : cur;
};

/** the better of two records: one with no end wins (a tip over a grandfathered account), else the later end. Between two
    paid tips, tipBetter. Used to merge the server's and the device's. */
export function supBest(a: Supporter | null | undefined, b: Supporter | null | undefined): Supporter | null {
  if (!a) return b ?? null;
  if (!b) return a;
  if (a.until == null && b.until == null) {
    if (a.src === 'grandfather') return b.src !== 'grandfather' ? b : a;
    return b.src !== 'grandfather' ? tipBetter(a, b) : a;
  }
  if (a.until == null) return a;
  if (b.until == null) return b;
  return b.until > a.until ? b : a;
}

/** the settings with the better of their own record and `sup`, unchanged (the same object) when that is what they had.
    Every path that replaces settings (sync, a backup, a device joining an account) keeps the record this way, so a tip
    is never lost to an older copy of the settings: earned things stay earned. */
export function keepSup<T extends Settings | null>(st: T, sup: Supporter | null | undefined): T {
  if (!st) return st;
  const mine = normSup(st.sup);
  const other = normSup(sup);
  const best = supBest(mine, other);
  if (!best || best === mine) return st;
  return { ...st, sup: best };
}

/* ---------- paying a tip ---------- */

/** the three tips (Kind $5, Generous $10, Amazing $20, the owner's choice). Once Daybook Pattern is on sale, Generous and Amazing
    are its lifetime form, and Amazing is $30 (the owner, October 30, 2026): its price in App Store Connect and its web link
    change in the same step as PATTERN_FROM (docs/launch.md). */
export type TipTierId = 'kind' | 'generous' | 'amazing';
export const TIP_TIER_IDS: TipTierId[] = ['kind', 'generous', 'amazing'];
export const TIP_USD: Record<TipTierId, number> = { kind: 5, generous: 10, amazing: PATTERN_FROM == null ? 20 : 30 };

/** Apple's in-app purchase products, one per tip: non-consumable, so a tip shows up again on a new phone (StoreKit keeps
    them in the person's purchase history) and can be restored. A second tip of the same size would be a new product later
    (a consumable "tip again", or monthly support as a subscription). */
export const APPLE_TIPS: Record<TipTierId, string> = {
  kind: 'daybook.tip.kind',
  generous: 'daybook.tip.generous',
  amazing: 'daybook.tip.amazing',
};
/** the tip a product is, or null when it is not one of ours */
export function appleTier(productId: unknown): TipTierId | null {
  return TIP_TIER_IDS.find((t) => APPLE_TIPS[t] === productId) ?? null;
}

/** The web tip pages: Stripe Payment Links, one per tip, made by the owner (docs/plan.md, "Payments"). Empty until they are
    made; the old tip page (SUPPORT_URL) stands in for the Kind tip until then. Each link sends the person back to TIPPED_URL
    with the Checkout Session id once they have paid. */
export const TIP_LINKS: Record<TipTierId, string> = {
  kind: 'https://buy.stripe.com/9B6bJ39fL0DY2PhgWCeUU01',
  generous: 'https://buy.stripe.com/5kQaEZdw13QaexZbCieUU02',
  amazing: 'https://buy.stripe.com/aFa4gBgIdcmGdtV9uaeUU03',
};
/** the page a Payment Link sends the person back to after paying; Stripe fills in {CHECKOUT_SESSION_ID} */
export const TIPPED_PAGE = SITE_URL + '/tipped.html';
export const TIPPED_REDIRECT = TIPPED_PAGE + '?session_id={CHECKOUT_SESSION_ID}';
/** the address the tipped page sends the app back to, on a phone (the app's scheme, app.json) */
export const TIPPED_APP = 'daybook://tipped';

/** the web tip page for a tip, or '' when there is none. `account`: the signed-in account id, so Stripe hands it back with
    the payment and the tip is linked to that account even if this device never hears back. */
export function tipLink(tier: TipTierId, account?: string | null, links: Record<TipTierId, string> = TIP_LINKS): string {
  const base = links[tier] || (tier === 'kind' ? SUPPORT_URL : '');
  if (!base) return '';
  if (!account || !ACCOUNT_RE.test(account)) return base;
  return base + (base.includes('?') ? '&' : '?') + 'client_reference_id=' + encodeURIComponent(account);
}
/** a Cognito account id (a UUID), the only thing ever sent as client_reference_id */
export const ACCOUNT_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
/** a Stripe Checkout Session id */
export const STRIPE_SESSION_RE = /^cs_(live|test)_[A-Za-z0-9]{10,200}$/;

/* ---------- where the web tip page may be offered ---------- */

/** how a tip is paid: Apple's in-app purchase (iPhone only) or the web tip page */
export type TipVia = 'apple' | 'web';

/** The App Store storefronts where an iPhone app may link out to pay on the web: the United States only (Guidelines
    3.1.1(a) and 3.1.3). In every other storefront Daybook is offered in (the UK, Canada, Australia, New Zealand, Ireland
    and any added later), an iPhone shows Apple's in-app purchase alone. StoreKit names the country in ISO 3166-1 alpha-3
    ("USA"); alpha-2 is taken too. */
export const WEB_TIP_STOREFRONTS: readonly string[] = ['USA', 'US'];

/** whether an App Store storefront allows the link to the web tip page; false while it is not known (the safe side) */
export const webTipStorefront = (code: unknown): boolean => typeof code === 'string' && WEB_TIP_STOREFRONTS.includes(code.trim().toUpperCase());

/** The ways a tip can be paid on a device, best first. On iPhone: Apple's in-app purchase (when the build has it), then the
    web tip page only when the storefront is known to allow it. Anywhere else (the web, and Android, where support.tsx
    shows no tips for now): the web tip page. */
export function tipWaysFor(os: string, iap: boolean, storefront: string | null | undefined): TipVia[] {
  if (os !== 'ios') return ['web'];
  const ways: TipVia[] = iap ? ['apple'] : [];
  if (webTipStorefront(storefront)) ways.push('web');
  return ways;
}

/** The ask's words in the person's own currency. The words name the tips in dollars ("A tip of $5 or more"); on an iPhone
    whose App Store storefront is known and is not the United States, each dollar figure that is a tip's price becomes that
    tip's price as Apple shows it there ("£4.99"). Anywhere else, or while a price is not known, the words are unchanged. */
export function localTipWords(text: string, storefront: string | null | undefined, price: (tier: TipTierId) => string | undefined): string {
  if (!storefront || !String(storefront).trim() || webTipStorefront(storefront)) return text;
  return text.replace(/\$(\d+)(?!\d|[.,]\d)/g, (all, n: string) => {
    const tier = TIP_TIER_IDS.find((t) => TIP_USD[t] === Number(n));
    return (tier && price(tier)) || all;
  });
}

/** Accounts made before this moment keep sync with no tip (src 'grandfather'): the end of the day tips opened sync,
    October 23, 2026, in Chicago. Accounts that hold synced data when the server first checks them keep it too, whenever
    they were made (services/api supporter.ts). */
export const GRANDFATHER_BEFORE = Date.parse('2026-10-24T05:00:00Z');

/** what the sync screens say when the account cannot sync yet */
export const SUP_SYNC_WORDS = {
  need: 'Sync and the safe copy open when you support Daybook with a tip of $' + SUPPORT_MIN + ' or more. Until then, your log stays safe on this device.',
  short: 'Signed in · sync opens with a tip',
  check: 'I already tipped',
  checking: 'Looking for your tip…',
  none: 'No tip was found for this account yet. If you tipped on the web, open the page Stripe sent you back to, or write to us.',
  /* the same, on an iPhone outside the United States storefront, where the web tip page is not offered (tipWaysFor) */
  noneNoWeb: 'No tip was found for this account yet. If you tipped on another device, sign in to this account there once, or write to us.',
  /* where no tip can be paid (Android, until Google Play's billing is in): nothing about tips, and nothing to pay elsewhere */
  needNoTip: 'Sync and the safe copy are not open for this account yet. Your log stays safe on this device.',
  shortNoTip: 'Signed in · sync is not open yet',
  /* a monthly Daybook Pattern that has ended: plainly, so nobody thinks the safe copy is still current */
  lapsed:
    'Your Daybook Pattern has ended, so sync has stopped saving new changes. Everything already saved is still yours to read. New changes stay safe on this device.',
};

/** whether the extra flame looks exist yet. Only the twelve forms of the flame exist now, and they are earned, never
    bought, so nothing about looks is offered or locked until there are looks to choose. */
export const LOOKS_READY = false;

/** what a tip opens, as the tip sheet lists it. Only what exists is listed: a tip never promises something not built. */
export interface Perk {
  id: Extra;
  icon: string;
  name: string;
  sub: string;
}
const PERK_SYNC: Perk = {
  id: 'sync',
  icon: 'shield',
  name: 'Sync and a safe copy',
  sub: 'Your log the same on your phone and the web, kept safe if a phone is lost.',
};
const PERK_STATS: Perk = { id: 'stats', icon: 'chart', name: 'Your whole pattern', sub: 'When it happens, what sets it off, and what helps you most.' };
const PERK_LOOKS: Perk = { id: 'looks', icon: 'sparkle', name: 'New flame looks', sub: 'New colors for your flame.' };
/** what a tip opens, as the sheet lists it. withPattern: the deeper pattern is on the list, as it is before Daybook Pattern
    goes on sale, and for a person who has it open. */
export function supPerks(withPattern = PATTERN_FROM == null): Perk[] {
  return [PERK_SYNC, ...(withPattern ? [PERK_STATS] : []), ...(LOOKS_READY ? [PERK_LOOKS] : [])];
}
/** what Daybook Pattern opens, as its sheet lists it: one short line each */
export const PAT_PERKS: string[] = [
  'When it happens, what sets it off, what helps most',
  'A read each month of what is getting better',
  'One log on every device, safe if a phone is lost',
];

/** whether an extra shows as locked on this device. canTip: a tip can be paid here (on Android, until Google Play's rules
    are checked, nothing is locked, because nothing can be paid). Sync shows its lock only while signed out: a signed-in
    account may be grandfathered, and the server decides that, not the device. */
export function extraLocked(
  st: Settings | null | undefined,
  extra: Extra,
  o: { canTip: boolean; signedIn?: boolean; now?: number; from?: number | null },
): boolean {
  if (!o.canTip || !st) return false;
  if (extra === 'looks' && !LOOKS_READY) return false;
  if (extra === 'sync' && o.signedIn) return false;
  return !extraOpen(st, extra, o.now, o.from === undefined ? PATTERN_FROM : o.from);
}

/** the parts of Journal, Pattern. The pattern in one look, how the days felt and what was named, how you are doing
    and the riding out, and My numbers stay free: they show a person changing, and that is what makes the free
    side generous. The rest (when, what sets it off, hard days, what helps) explains why, and is the deeper part a tip opens. */
export type PatPart = 'look' | 'felt' | 'apart' | 'when' | 'what' | 'days' | 'helps' | 'numbers';
export const PAT_FREE: PatPart[] = ['look', 'felt', 'apart', 'numbers'];
export const patPartOpen = (part: PatPart, locked: boolean): boolean => !locked || PAT_FREE.includes(part);
