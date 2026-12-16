/* The free gift's window (core supporter.ts, Promo), from the function's own setting: PROMO_UNTIL, set by Terraform the first
   time (infra/app, promo_until) and after that by the Free gift workflow (.github/workflows/promo.yml), so the owner can move or
   end it with no code change and no app build (the owner, December 16, 2026: "so i can change it when i want"). The app asks
   GET /sync/promo, an open door with no sign-in, and the claim (supporter.ts claimGift) is judged by the same value. */
import { PROMO_FROM, type DayKey } from '@daybook/core';

/** the end of the window, ms, from the setting (an ISO time, or ms); null when it is unset or not a time: no gift is offered */
export function promoUntil(v: string | undefined = process.env.PROMO_UNTIL): number | null {
  const s = (v || '').trim();
  if (!s) return null;
  const n = /^\d+$/.test(s) ? Number(s) : Date.parse(s);
  return Number.isFinite(n) && n > 0 ? n : null;
}

const chicago = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Chicago', year: 'numeric', month: '2-digit', day: '2-digit' });
/** the last day a claim is taken, in Chicago: the day of the last moment before the end */
export const promoLast = (until: number): DayKey => chicago.format(new Date(until - 1));

/** what GET /sync/promo answers: whether claims are taken now, and until when. With no setting, off and nothing else. */
export function promoAnswer(until: number | null, now: number): { on: boolean; until: number | null; last: DayKey | null } {
  if (until == null) return { on: false, until: null, last: null };
  return { on: now >= PROMO_FROM && now < until, until, last: promoLast(until) };
}
