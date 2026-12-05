/* The free lifetime gift (supporter.ts, Gift): claimed only while the window is open, kept for good after it, through every
   path that replaces settings, and kept apart from paid tips. */
import { describe, expect, it } from 'vitest';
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
  PROMO_UNTIL,
  promoOpen,
  supBest,
  type Supporter,
  tipAsk,
  tipButton,
  tipLifetime,
} from '../src/index';
import type { Settings } from '../src/types';

const IN = Date.parse('2026-12-10T18:00:00Z');
const AFTER = PROMO_UNTIL + 3600_000;
const st = (u = 1, more: Partial<Settings> = {}): Settings => ({ ...core.normSettings({ start: '2026-10-01', u }), u, ...more }) as Settings;
const tip: Supporter = { since: IN + 5000, kind: 'tip', until: null, src: 'apple', cents: 500, ref: 'T1' };

describe('the free lifetime gift', () => {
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
    /* a record that says it was claimed after the window is not one */
    expect(normGift({ at: AFTER })).toBeNull();
    expect(giftHeld(st(1, { gift: { at: AFTER } }))).toBe(false);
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
});
