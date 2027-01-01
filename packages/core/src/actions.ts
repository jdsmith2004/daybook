/* Changes to settings, as pure functions: each takes the settings and returns new ones, with what to tell the person.
   They follow the legacy action handlers exactly (see legacy/index.html, the 'clean-mode', 'step-on' ... cases). */
import { addDays, diffDays, fmtDate, isKey, isTime, normRoutine, normSettings, phaseOf, ROUTINE_KEYS, TOOLS } from './legacy/core.js';
import type { CountMode, DayKey, Days, Settings } from './types';
import { urLikeOf, urOffOf } from './sos';
import { firstLog } from './log-start';

/** the next change time for a record: now, and always later than the last change (legacy nextU) */
export function nextU(prev: { u?: number } | null | undefined, now = Date.now()): number {
  return Math.max(now, ((prev && prev.u) || 0) + 1);
}

/** a change to settings, saved the way the legacy saveSettings does: cleaned up, with a new change time */
export function changeSettings(prev: Settings, fn: (s: Settings) => void, now = Date.now()): Settings {
  const cur = JSON.parse(JSON.stringify(prev)) as Settings;
  fn(cur);
  const u = nextU(prev, now);
  const out = normSettings(cur);
  out.u = u;
  return out;
}

export interface Change {
  st: Settings;
  toast?: string;
}

export const COUNT_TOAST: Record<CountMode, string> = {
  strict: 'Counting strictly. A slip puts the count to 0, and your days stay on your record.',
  gentle: 'Counting gently. A slip takes one day off, never all of them.',
  step: 'Step down is on: longer stretches between slips, fewer slips each week.',
};

/** Settings: how days are counted */
export function setCountMode(st: Settings, mode: string, tk: DayKey): Change {
  const m: CountMode = mode === 'gentle' || mode === 'step' ? mode : 'strict';
  return {
    st: changeSettings(st, (s) => {
      if (s.cleanMode !== 'step' && m === 'step') {
        s.stepAt = tk;
        s.cleanWas = s.cleanMode;
      }
      s.cleanMode = m;
      s.cleanNote = null;
      s.cleanHold = m === 'step' ? null : tk;
    }),
    toast: COUNT_TOAST[m],
  };
}

/** Settings: switching, both ways. On ("Switch for me"), Daybook moves to step down in a rough week and back to counting days
    once the stretches get long, and tells the person each time. Off ("Leave it"), the mode stays as the person picked it. */
export function setCleanAuto(st: Settings, on: boolean): Change {
  return { st: changeSettings(st, (s) => void (s.cleanAuto = on)) };
}

/** Today: "Try step down" on the offer */
export function stepOn(st: Settings, tk: DayKey): Change {
  return {
    st: changeSettings(st, (s) => {
      if (s.cleanMode !== 'step') s.cleanWas = s.cleanMode;
      s.cleanMode = 'step';
      s.stepAt = tk;
      s.cleanNote = null;
      s.cleanHold = null;
    }),
    toast: COUNT_TOAST.step,
  };
}

/** Today: "Not now" on the offer. It waits two weeks. */
export function stepNo(st: Settings, tk: DayKey): Change {
  return { st: changeSettings(st, (s) => void (s.stepNo = tk)), toast: 'Okay. You can turn it on any time in Settings.' };
}

/** the counting a person goes back to from step down: the one they had before it (cleanWas), and gentle when they came straight
    from setup. Daybook never moves anyone onto strict who was not on it. */
const countBack = (s: Settings): CountMode => (s.cleanWas === 'strict' ? 'strict' : 'gentle');

/** Today: "Start counting days" once step down is done */
export function stepGrad(st: Settings, tk: DayKey): Change {
  return {
    st: changeSettings(st, (s) => {
      s.cleanMode = countBack(s);
      s.cleanHold = tk;
      s.stepGrad = tk;
      s.cleanNote = null;
    }),
    toast: 'Counting days now.',
  };
}

/** Today: "Okay" on the note after counting changed by itself */
export function cleanOk(st: Settings): Change {
  return { st: changeSettings(st, (s) => void (s.cleanNote = null)) };
}

/** Today: "Keep counting days" on that note. It holds for two weeks. */
export function cleanKeep(st: Settings, tk: DayKey): Change {
  return {
    st: changeSettings(st, (s) => {
      s.cleanMode = countBack(s);
      s.cleanNote = null;
      s.cleanHold = tk;
    }),
    toast: 'Okay. Counting days.',
  };
}

/** the switch to step down that shouldAutoStep asks for (legacy cleanAutoCheck), with the note Today shows once. It holds
    for two weeks (cleanHold), so Daybook does not switch back by itself straight away. */
export function autoStep(st: Settings, tk: DayKey): Change {
  return {
    st: changeSettings(st, (s) => {
      if (s.cleanMode !== 'step') s.cleanWas = s.cleanMode;
      s.cleanMode = 'step';
      s.stepAt = tk;
      s.cleanNote = { on: tk, m: 'step' };
      s.cleanHold = tk;
    }),
  };
}

/** the switch to counting days that shouldAutoCount asks for: the same as "Start counting days" (stepGrad is stamped, so the
    Stepped up badge is earned and kept), with the note Today shows once in place of the button */
export function autoCount(st: Settings, tk: DayKey): Change {
  return {
    st: changeSettings(st, (s) => {
      s.cleanMode = countBack(s);
      s.cleanHold = tk;
      s.stepGrad = tk;
      s.cleanNote = { on: tk, m: 'count' };
    }),
  };
}

/* ---------- where I am: tracking week, just tracking, quitting, or stepping down ---------- */
export interface ModeInfo {
  k: 'before' | 'step' | 'quit' | 'week' | 'track';
  title: string;
  line: string;
}
/** the "Where I am" sheet's first line (legacy modeInfo) */
export function modeInfo(st: Settings, tk: DayKey): ModeInfo {
  const ph = phaseOf(tk, st);
  const d1 = st.day1;
  const long = (d: DayKey) => fmtDate(d, { weekday: 'long', month: 'short', day: 'numeric' });
  if (ph.p === 'before') return { k: 'before', title: 'Not started yet', line: 'Tracking starts ' + long(st.start) + '.' };
  if (ph.p === 'quitting')
    return st.cleanMode === 'step'
      ? { k: 'step', title: 'Stepping down', line: 'Day ' + ph.n + '. Day 1 was ' + long(d1!) + '.' }
      : { k: 'quit', title: 'Quitting', line: 'Day ' + ph.n + '. Day 1 was ' + long(d1!) + '.' };
  if (d1) {
    const len = diffDays(d1, st.start);
    return { k: 'week', title: len === 7 ? 'Tracking week' : 'Tracking', line: 'Day ' + ph.n + ' of ' + len + '. Day 1 is ' + long(d1) + '.' };
  }
  return { k: 'track', title: 'Just tracking', line: 'Day ' + ph.n + '. No Day 1 is set, so no days are being counted.' };
}
/** the buttons the sheet offers, for where you are */
export function modeActs(st: Settings, tk: DayKey, k: ModeInfo['k']): [string, 'none' | 'later' | 'today' | 'tomorrow' | 'week'][] {
  const d1 = st.day1;
  const tom = addDays(tk, 1);
  if (k === 'before') return [];
  if (k === 'quit' || k === 'step') return [['Just track', 'none']];
  if (k === 'week')
    return [
      ...(d1 && d1 > tom ? ([['Start Day 1 tomorrow', 'tomorrow']] as [string, 'tomorrow'][]) : []),
      ['A week later', 'later'],
      ['Just track, no Day 1', 'none'],
    ];
  return [...(tk > st.start ? ([['Start Day 1 today', 'today']] as [string, 'today'][]) : []), ['Start Day 1 tomorrow', 'tomorrow'], ['In a week', 'week']];
}
/** a Day 1 button (legacy 'day1' action) */
export function setDay1(st: Settings, v: 'none' | 'later' | 'today' | 'tomorrow' | 'week', tk: DayKey): Change {
  const next = changeSettings(st, (s) => {
    if (v === 'none') s.day1 = null;
    else if (v === 'later') s.day1 = addDays(s.day1 || addDays(s.start, 7), 7);
    else if (v === 'today') {
      if (tk > s.start) s.day1 = tk;
    } else if (v === 'tomorrow') s.day1 = addDays(tk, 1);
    else if (v === 'week') s.day1 = addDays(tk, 7);
  });
  const d1 = next.day1;
  return {
    st: next,
    toast: !d1
      ? 'Just tracking. Nothing is counted, and you can start a Day 1 any time.'
      : d1 <= tk
        ? 'Day 1 is today. Every night you tell me was free will count.'
        : 'Day 1 is ' + fmtDate(d1, { weekday: 'long', month: 'short', day: 'numeric' }) + '.',
  };
}
/** a date picked for Day 1 (on or after the tracking start), or for the tracking start. Both are kept as picked by hand,
    so the log's start (startFromLog) never moves them. */
export function setDate(st: Settings, k: 'start' | 'day1', v: string | null): Change {
  if (k === 'start') {
    if (!v || !isKey(v)) return { st };
    return {
      st: changeSettings(st, (s) => {
        s.start = v;
        s.startHand = v;
        if (s.day1 && s.day1 < v) s.day1 = addDays(v, 7);
      }),
    };
  }
  if (!v) return { st: changeSettings(st, (s) => void (s.day1 = null)) };
  if (isKey(v) && v >= st.start)
    return {
      st: changeSettings(st, (s) => {
        s.day1 = v;
        s.d1Hand = v;
      }),
    };
  return { st, toast: 'Day 1 cannot come before the tracking start.' };
}
/* ---------- counting starts with the first log ---------- */
export { firstLog, loggedDay, logStart } from './log-start';
/** The log starts with the first log (log-start.ts). Days with nothing logged count from Day 1 on (a slip that is not
    logged is not a slip), but only once the person is logging: blank days before the first log were never tracked, so they
    must not show as clean days, a first stretch, or a pattern. The tracking start moves to the first log, and so do a
    Day 1 and a step-down start that came before it, once, with a note. Dates picked by hand stay where they were put.
    Null when there is nothing to move. Setup lights the flame on "tonight is night one", so someone back the very next day keeps
    that first night: the log starts where they started (it moved to the next morning, with a note that the night before "does not
    count", said to a person who had just come back to tell it). */
export function startFromLog(days: Days, st: Settings, tk: DayKey): Change | null {
  const k0 = firstLog(days);
  if (!k0 || k0 > tk || st.start >= k0 || st.startHand === st.start) return null;
  if (st.fw === st.start && k0 === addDays(st.start, 1)) return null;
  /* a Day 1 picked by hand before the first entry: the person says those days were clean */
  if (st.day1 && st.day1 < k0 && st.d1Hand === st.day1) return null;
  const counting = !!st.day1 && st.day1 < k0;
  const when = fmtDate(k0, { weekday: 'long', month: 'short', day: 'numeric' });
  return {
    st: changeSettings(st, (s) => {
      s.start = k0;
      if (s.day1 && s.day1 < k0) s.day1 = k0;
      if (s.stepAt && s.stepAt < k0) s.stepAt = k0;
    }),
    toast: (counting ? 'Counting now starts ' : 'Your log now starts ') + when + ', your first entry. Days before it had nothing logged, so they do not count.',
  };
}

export const MODE_LEGEND = (st: Settings): [ModeInfo['k'], string, string][] => [
  [
    'week',
    st.day1 && diffDays(st.day1, st.start) !== 7 ? 'Tracking' : 'Tracking week',
    'You only log and look, so there is nothing to fail. Every free day in it still counts once Day 1 comes.',
  ],
  [
    'quit',
    'Quitting',
    'Starts on Day 1. A night counts as free when you say so, and your count grows. A night you have not told me about waits until you do; your count waits with it. Your points, badges and longest run always stay.',
  ],
  [
    'step',
    'Stepping down',
    'For when slips happen most days. Instead of a run you lose every day or two, you aim for longer stretches between slips and fewer slips each week. When your stretches get long, Daybook moves you to counting days.',
  ],
  [
    'track',
    'Just tracking',
    'For when you are not ready to quit. Urges, check-ins, lessons and tools all work the same. No Day 1 and no count. Start one whenever you like, or never.',
  ],
];

/* ---------- Settings (the legacy rt-set, data-set, data-urpin and celebrate handlers) ---------- */
/** the usual routine: one part of the day on or off */
export const setRoutine = (st: Settings, k: string, on: boolean): Settings =>
  ROUTINE_KEYS.indexOf(k) < 0
    ? st
    : changeSettings(st, (s) => {
        s.routine = normRoutine(s.routine) as Settings['routine'];
        (s.routine as Record<string, boolean>)[k] = on;
      });
/** screens off by, as HH:MM. Anything that is not a time is ignored. */
export const setScreensOffTime = (st: Settings, v: string): Settings => (isTime(v) ? changeSettings(st, (s) => void (s.screensOff = v)) : st);
/** the hour a new day starts, 0 (midnight) to 6 */
export const setRollover = (st: Settings, h: number): Settings => changeSettings(st, (s) => void (s.rollover = h));
/** the tool SOS suggests first, or null for the best fit */
export const setUrPin = (st: Settings, id: string | null): Settings =>
  changeSettings(st, (s) => void (s.urPin = id && (TOOLS as { id: string }[]).some((t) => t.id === id) ? id : null));
/** "Not for me": SOS stops suggesting a tool (on), or suggests it again (off). It stays in the list either way. */
export const setUrOff = (st: Settings, id: string, on: boolean): Settings =>
  changeSettings(st, (s) => {
    const cur = urOffOf(s).filter((x) => x !== id);
    s.urOff = on && (TOOLS as { id: string }[]).some((t) => t.id === id) ? cur.concat([id]) : cur;
  });
/** "Would you use this again?": d is +1 for Yes and -1 for Not really (or the change, when the answer is changed) */
export const rateUrTool = (st: Settings, id: string, d: number): Settings =>
  changeSettings(st, (s) => {
    /* It is written and Self Talk are ride moves, not tools, and can be hearted too */
    if (id !== 'written' && id !== 'selftalk' && !(TOOLS as { id: string }[]).some((t) => t.id === id)) return;
    s.urLike = { ...(s.urLike && typeof s.urLike === 'object' ? s.urLike : {}), [id]: Math.max(-3, Math.min(3, urLikeOf(s, id) + d)) };
  });
/** haptics on (the setting is left out) or off */
export const setHaptics = (st: Settings, on: boolean): Settings =>
  changeSettings(st, (s) => {
    if (on) delete s.haptics;
    else s.haptics = false;
  });
export const setCelebrate = (st: Settings, on: boolean): Settings => changeSettings(st, (s) => void (s.celebrate = on));
/** a clock time moved by some minutes, around the clock (for the screens-off stepper) */
export function stepClock(t: string, d: number): string {
  const [h, m] = t.split(':').map(Number);
  const x = (((h * 60 + m + d) % 1440) + 1440) % 1440;
  return String(Math.floor(x / 60)).padStart(2, '0') + ':' + String(x % 60).padStart(2, '0');
}
