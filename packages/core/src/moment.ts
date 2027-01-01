/* Today, one moment at a time (docs/plan.md, the Fable review, October 22, 2026). Today shows one card, picked here from
   the log and the clock, so three systems never each ask for "what next". First match wins:

    1. a pause in progress (the slim banner)
    2. the hard hours are never the card (the owner, October 30, 2026): the next step in them is still the lesson or SOS, and Today
       says the hours in the Tonight card under Your day (tonight-card.tsx)
    3. there is no "morning after" card (the owner, October 24, 2026): coming back is the sunrise check, and Today marks it
       by itself (sunriseDue, srDone). The count asks nothing after a slip (the owner, October 30, 2026).
    4. the day of a slip: no card (the owner, November 18, 2026). The spine stays as it is every day.
    5. a talk-through due: decide now, it passed, look back
    7. days away not known: no card; Welcome back rises once over Today, and the calendar fills them in
    8. the Sunday review, Sunday and Monday, is a step on the line (next-step.ts), so it is the calm day's card
    9. one-time moments: first week done, Day 1 tell the safe person, a counting note, a paused reminder, the first pattern
   10. a calm day: the day's next stop; everything done: "All done. Rest well."
   11. the five questions again, every 30 days (recheck.ts), with the north star after them (north.ts; alone, as "One question", when
       the five are not due or not for this habit): low on purpose, so they wait behind the day's next stop as "and one
       more", and are the card once the day's stops are done. They never push the lesson off the flame.
   12. a part unlocked (unlock.ts: the journal, the apps that pull you in), just after them and as low.

   When two moments overlap, the second waits as a one-line "and one more" under the card, and becomes the card as soon as
   the first is done. The asks (account, tip, counts) are never the card. What lives only on this device (a pause, the
   days-away row, the reminders) comes in as `dev`. Checked by test/moment.test.ts. */
import { diffDays, runLedger } from './legacy/core.js';
import { GRAD_DAYS, GRAD_WINDOW, todayMeasure } from './graduate';
import { fireLow, LOW_LEAD } from './flame-low';
import { heroNumber } from './hero';
import { formWord } from './levels';
import { type StopGo } from './day';
import { todayLine } from './next-step';
import { safeName, tellStartDue } from './rekindle';
import { firstPattern } from './risk';
import { isSunday, SUN_GOALS, sunGoalNow } from './sunday';
import { talkDueNow } from './talk-log';
import { stepOffer } from './view';
import { UNLOCK_WORDS, type UnlockId } from './unlock';
import { firstWeekDue } from './week';
import type { Nights } from './health';
import type { DayKey, Days, Reviews, Settings } from './types';

export type MomentKind =
  | 'pause'
  | 'talk'
  | 'sunday'
  | 'first-week'
  | 'tell-start'
  | 'count-note'
  | 'step-offer'
  | 'nudge'
  | 'first-pattern'
  | 'recheck'
  | 'unlock'
  | 'calm'
  | 'done';

/** what the card's main button does: a stop of the day, or one of the moments' own doors */
export type MomentGo = StopGo | 'pause' | 'talk' | 'review' | 'week' | 'pattern' | 'recheck' | 'unlock';

export interface Moment {
  k: MomentKind;
  /** the small words above the title */
  eb: string;
  h: string;
  p: string;
  /** the main button, or null when the card has none (or draws its own) */
  btn: string | null;
  go: MomentGo | null;
  /** what the button opens: the lesson id, the Sunday, the talk-through id */
  v?: string;
  /** the name used in "and one more", when this moment waits behind another */
  one: string;
}

export interface MomentPick {
  card: Moment;
  /** the next moment, waiting behind the card (never the calm day: Your day names the rest of the day) */
  more: Moment | null;
  /** one quiet line under the day (LINE_KINDS): a word that matters but never takes the card from the day's next stop */
  line: Moment | null;
}

/** the moments that are a quiet line on Today, never the card (the owner, November 18, 2026: "There are so many pop-ups ... they don't
    add value"; the pop-ups audit, Line): a counting note, a word about reminders, a first pattern, the month's questions, a new part */
export const LINE_KINDS: readonly MomentKind[] = ['count-note', 'step-offer', 'nudge', 'first-pattern', 'recheck', 'unlock'];
const isLine = (m: Moment) => LINE_KINDS.includes(m.k);

/** what only this device knows */
export interface MomentDev {
  /** a pause (the 10-minute tool) running or just finished */
  pause?: boolean;
  /** the reminders' one word (core nudgeCard), on a phone that can remind */
  nudge?: { k: 'paused' | 'backup' | 'time' | 'off'; h: string; p: string } | null;
  /** the first day the first pattern was shown as the card: it is the card on that day only */
  patternDay?: DayKey | null;
  /** signed in: lessons after the first LEARN_FREE are open (nextUp) */
  account?: boolean;
  /** the five questions are due again (core bpsDue, kept on this device) */
  recheck?: boolean;
  /** the north star is due (core freeDue): with the five when they are due, or on its own card when they are not */
  free?: boolean;
  /** a part unlocked now (core unlock.ts unlockNow, kept on this device) */
  unlock?: UnlockId | null;
}

/** every moment that applies now, in order. The calm day (or done) comes last, but for the five questions. */
export function moments(days: Days, st: Settings, reviews: Reviews, tk: DayKey, now: number, dev: MomentDev = {}): Moment[] {
  const out: Moment[] = [];
  const m = (k: MomentKind, eb: string, h: string, p: string, btn: string | null, go: MomentGo | null, one: string, v?: string) =>
    out.push({ k, eb, h, p, btn, go, one, ...(v ? { v } : {}) });

  /* 1. a pause in progress */
  if (dev.pause) m('pause', 'A pause', 'Your pause', 'One tap back to it.', 'Resume', 'pause', 'your pause');

  /* 4. the day of a slip has no card of its own (the owner, November 18, 2026: "I do not like it switching up the order at all"):
     the day's spine is the same slip or not, and the line under the care row says it was logged and that it took honesty
     (hero.ts heroSlipLine) */

  /* 5. a talk-through due; and a comeback that still has steps */
  const t = talkDueNow(days, st, tk, now);
  /* "Did your plan hold?" (a changed plan's look back) is never a card: the morning's "How was last night?" answers it (talk-log.ts
     settleByMorning; the owner, November 18, 2026, the pop-ups audit, E2). A choice the person put off still comes, since they set it */
  if (t && (t.due === 'decide' || t.due === 'passed' || (t.due === 'look' && t.talk.p !== 'change'))) {
    const w =
      t.due === 'decide'
        ? ['Time to decide.', 'You chose to wait. Now choose, with your eyes open.', 'Decide now']
        : t.due === 'passed'
          ? ['You waited.', 'No slip since. If it faded, that is a win.', 'It passed']
          : ['Look back.', 'One minute. Honest is what counts.', 'Look back'];
    m('talk', 'Talk it through', w[0], w[1], w[2], 'talk', t.due === 'look' ? 'a look back' : 'a choice to make', t.talk.id);
  }
  /* 7. days away not known: no card (the owner, November 18, 2026: "no like permanent pop-ups"). Welcome back rises once, and the
     calendar's Fill in asks about the days */

  /* 8. the Sunday review is a step on the line now, not a card of its own (next-step.ts): it is the calm day's next step below */

  /* 9. one-time moments */
  if (firstWeekDue(st, tk))
    m('first-week', 'One week', 'Your first week is done', 'A one-minute look back at what you did with it.', 'See my first week', 'week', 'your first week');
  if (tellStartDue(st, tk))
    m(
      'tell-start',
      'Day 1',
      'Day 1. Tell ' + safeName(st) + ' you started?',
      'One short message. A start someone else knows about is easier to keep.',
      null,
      null,
      'a text to ' + safeName(st),
    );
  if (st.cleanNote) m('count-note', 'How days count', 'A note about counting', '', null, null, 'a note about counting');
  else if (stepOffer(days, st, tk)) m('step-offer', 'How days count', 'Slips on most days lately?', '', null, null, 'a gentler plan');
  if (dev.nudge && dev.nudge.k === 'paused') m('nudge', 'Reminders', dev.nudge.h, dev.nudge.p, null, null, 'a word about reminders');
  const pat = firstPattern(days, st, tk);
  if (pat && (!dev.patternDay || dev.patternDay === tk))
    m('first-pattern', 'Your pattern', 'A first pattern', pat, 'See my pattern', 'pattern', 'your first pattern');

  /* 10. a calm day */
  /* the one next step on the line (next-step.ts): the morning while it is open, the Sunday review while it is due, then the
     day's open stop. Without an account, a lesson that waits behind one is never the card: a re-read instead (day.ts openTile,
     which Your day uses for its open stop too, so both open the same thing) */
  const d = todayLine(days, st, reviews, tk, now, undefined, dev.account !== false);
  const cur = d.next;
  /* the first Sunday review opens its own page first (unlock.ts) */
  if (cur) m('calm', cur.eyebrow, cur.head, cur.body, cur.btn, cur.intro ? 'unlock' : cur.go, cur.k === 'sunday' ? 'your Sunday review' : 'the day', cur.id);
  if (dev.recheck)
    m('recheck', 'One month on', 'Five questions, one minute', 'The same five from your setup. See where you are now.', 'Start', 'recheck', 'five questions');
  else if (dev.free)
    /* the north star alone (north.ts): one question; v says so, so the sheet skips the five */
    m('recheck', 'One month on', 'One question', 'How much do you see yourself as someone free of this?', 'Answer', 'recheck', 'one question', 'free');
  /* a part unlocked (unlock.ts): as low as the five questions, so it never pushes the lesson off the flame */
  if (dev.unlock) {
    const w = UNLOCK_WORDS[dev.unlock];
    m('unlock', w.eb, w.h, '', 'See it', 'unlock', 'one new thing', dev.unlock);
  }
  if (cur) return out;
  /* a word about reminders is a line (LINE_KINDS), so the day still says it is done */
  if (dev.nudge && dev.nudge.k !== 'paused') m('nudge', 'Reminders', dev.nudge.h, dev.nudge.p, null, null, 'a word about reminders');
  m(
    'done',
    d.tiles.length ? 'All done' : 'Today',
    d.tiles.length ? 'All done. Rest well.' : 'A day of your own.',
    d.tiles.length ? 'Every part of today is done. That is who you are now: someone who shows up.' : 'Nothing is planned for today. SOS is one tap.',
    null,
    null,
    'the day',
  );
  return out;
}

/** the one card, the one waiting behind it, and the rest of the day */
export function pickMoment(days: Days, st: Settings, reviews: Reviews, tk: DayKey, now: number, dev: MomentDev = {}): MomentPick {
  const every = moments(days, st, reviews, tk, now, dev);
  const all = every.filter((m) => !isLine(m));
  const line = every.find(isLine) ?? null;
  /* while the fire burns low, the next thing to do says what it does (flame-low.ts) */
  const first = all[0] ?? line!;
  const card = first && first.btn && first.k !== 'pause' && fireLow(days, st, tk, now).step ? { ...first, eb: LOW_LEAD } : first;
  const second = all[1];
  const more = second && second.k !== 'calm' && second.k !== 'done' ? second : null;
  /* no "Then: …" line under the card: Your day already lists the rest (the owner, October 23, 2026) */
  return { card, more, line: card === line ? null : line };
}

/* ---------- the standing row: one number, one line, and a quieter note ----------
   Today shows the number on the flame's sky (heroNumber), so it uses only the note, under the next step. */
export interface StandRow {
  /** the one number, with its few words: "6 of your first 7 days", "23 hours" */
  big: string;
  /** one line under it: "with no slip · a Torch" */
  line: string;
  /** a quieter line, when there is something: "2 of 5 nights this week" (the Sunday goal, Monday to Saturday). Today's entries
      are in Today so far, under it. Empty when there is nothing. */
  note: string;
  /** all of it, for a screen reader */
  say: string;
}
/** the mode's one count (heroNumber), with the flame's form */
export function standRow(days: Days, st: Settings, reviews: Reviews, tk: DayKey, now: number, form: string, nights?: Nights | null): StandRow | null {
  const h = heroNumber(days, st, tk, now);
  if (!h) return null;
  const f = formWord(form);
  /* the week's goal, set on Sunday, while it can still be counted */
  const g = isSunday(tk) ? null : sunGoalNow(days, reviews, tk, nights);
  const goal =
    g && g.g.k && g.g.n && g.done != null
      ? (g.done > g.g.n ? 'Goal kept: ' + g.done + ' ' + SUN_GOALS[g.g.k].unit : g.done + ' of ' + g.g.n + ' ' + SUN_GOALS[g.g.k].unit) + ' this week'
      : /* a goal in the person's own words, which the log cannot count, is shown as it is (the Sunday review says it waits here) */
        g && !g.g.k
        ? 'This week: ' + g.g.t
        : '';
  const note = goal;
  const row = (big: string, ...line: (string | null | undefined)[]): StandRow => {
    const l = [...line.filter(Boolean), f].join(' · ');
    return { big, line: l, note, say: big + ', ' + l + '.' + (note ? ' ' + note + '.' : '') };
  };
  if (st.cleanMode === 'step') return row(h.n + ' ' + h.unit, 'this stretch', h.chip ? h.chip.charAt(0).toLowerCase() + h.chip.slice(1) : null);
  if (st.cleanMode !== 'gentle' && st.day1 && tk >= st.day1 && st.day1 !== tk) {
    const cur = runLedger(days, st, tk).cur;
    return row(
      cur + (cur === 1 ? ' day' : ' days'),
      cur > 1 ? 'in a row with no slip' : 'with no slip',
      h.chip ? h.chip.charAt(0).toLowerCase() + h.chip.slice(1) : null,
    );
  }
  const t = todayMeasure(days, st, tk);
  if (t && t.k === 'week') {
    if (t.of === 'Day 1 is today') return row('Day 1', 'is today');
    if (t.of === 'day with no slip') return row('1 day', 'with no slip');
    if (t.of === 'Today counts') return row('Today counts', 'a fresh day');
    const m = /^of the last (\d+) days? with no slip$/.exec(t.of);
    const first = st.day1 && m && diffDays(tk, st.day1) <= +m[1];
    return row(t.n + (m ? (first ? ' of your first ' : ' of the last ') + m[1] + (m[1] === '1' ? ' day' : ' days') : ' ' + t.of), 'with no slip');
  }
  if (t && t.k === 'way') return row(t.n + ' of ' + GRAD_DAYS, 'toward graduation');
  if (t && t.k === 'grad') return row(t.n + ' of the last ' + GRAD_WINDOW + ' days', 'graduated, still going');
  return row(h.n + (h.unit ? ' ' + h.unit : ''), h.eb.toLowerCase(), h.chip ? h.chip.charAt(0).toLowerCase() + h.chip.slice(1) : null);
}
