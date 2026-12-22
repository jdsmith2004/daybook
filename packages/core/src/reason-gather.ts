/* The person's reasons gather into their flame (the app's components/reasons-gather.tsx): which of them come in, and when. A
   few at most, always whole and in the person's own words: a long reason takes the place of others, it is never cut or shrunk. */

/** how many come in at most */
export const GATHER_MAX = 3;
/** a reason longer than this only comes in as the first one: two long ones cannot both be read */
export const GATHER_SHORT = 70;
/** how many letters can be on the sky at once, together */
export const GATHER_ROOM = 190;
/** and on a very small phone, where more would lie over the flame */
export const GATHER_ROOM_SMALL = 110;

/** the reasons that come in: the first on the list (the one that shows first everywhere), then the next short ones that fit */
export function gatherPick(reasons: readonly string[], room = GATHER_ROOM): string[] {
  const all = [...new Set(reasons.map((r) => r.replace(/\s+/g, ' ').trim()).filter(Boolean))];
  const out = all.slice(0, 1);
  for (const r of all.slice(1)) {
    if (out.length >= GATHER_MAX) break;
    if (r.length <= GATHER_SHORT && [...out, r].join('').length <= room) out.push(r);
  }
  return out;
}

const clamp = (x: number, lo: number, hi: number) => Math.round(Math.max(lo, Math.min(hi, x)));

/** when each reason comes in, and when they are all drawn into the flame, in ms from the start. Each stays up until the pull, so
    the time before the next is for a first read, and the last one gets a little longer: that is the beat they hold together. */
export function gatherTimes(picked: readonly string[], start = 350): { at: number[]; pull: number } {
  const at: number[] = [];
  let t = start;
  picked.forEach((r, i) => {
    at.push(t);
    t += i < picked.length - 1 ? clamp(420 + 17 * r.length, 850, 2200) : clamp(800 + 18 * r.length, 1250, 3000);
  });
  return { at, pull: t };
}
