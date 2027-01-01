/* What Daybook learns, on this phone (core events.ts): the install id and the events waiting to go, kept in AsyncStorage
   under their own key (not "daybook:", so they are never part of the log, never synced and never in a backup), and sent
   every few hours and as the app leaves.

   track('lesson_done', { lesson: 'l14', secs: 300 }) anywhere in the app adds an event; anything not on core's list is
   dropped. It does nothing while the person has turned it off in More (lib/pulse.ts tells this file, with setEventsOff),
   and nothing at all in a build with no EVENTS_URL. Turning it off, or Delete everything, drops what waits and the id. */
import {
  abArm,
  EV_KEEP,
  EV_ROUTES,
  evAdd,
  evBatch,
  evNew,
  evNorm,
  evSent,
  logicalKey,
  type AbArm,
  type AbTest,
  type EvName,
  type EvState,
} from '@daybook/core';
import AsyncStorage from '@react-native-async-storage/async-storage';
import Constants from 'expo-constants';
import * as Crypto from 'expo-crypto';
import { useEffect } from 'react';
import { AppState, Linking, Platform } from 'react-native';

import { EVENTS_URL, PULSE_URL } from '@/lib/config';

const KEY = 'events:v1';
/* only with the pulse too: its switch in More is the one that turns this off */
export const eventsOffered = !!EVENTS_URL && !!PULSE_URL;
const today = () => logicalKey(Date.now(), 4);
const hour = () => new Date().getHours();
const platform = (): 'ios' | 'android' | 'web' => (Platform.OS === 'ios' ? 'ios' : Platform.OS === 'android' ? 'android' : 'web');
const version = () => String(Constants.expoConfig?.version || '0');
const hex = () => {
  const b = Crypto.getRandomBytes(16);
  return Array.from(b, (x) => x.toString(16).padStart(2, '0')).join('');
};
/** sent at most this often while the app is open (and always as it leaves) */
const EVERY = 3 * 3600_000;

let state: EvState | null = null;
/* null until lib/pulse.ts has read the switch: events wait in memory, nothing is saved or sent */
let off: boolean | null = null;
let pending: ((s: EvState) => EvState)[] = [];
let loading: Promise<void> | null = null;
/* a load that started before forgetEvents is let go */
let gen = 0;
let lastSend = 0;

/* ---------- who: the account key and the tester mark (core events.ts, EvWho) ----------
   Kept under their own keys, apart from the log: never synced, never in a backup. The account key is asked of the sync API
   after sign-in (lib/sync.tsx) and forgotten on sign-out or Delete my account. The tester mark is set by a long press on
   the version in More, and leaves this phone (and its account) out of the Stats report. */
const AK_KEY = 'events:ak';
const TESTER_KEY = 'events:tester';
let ak: { s: string; a: string } | null = null;
let tester = false;
let whoRead: Promise<void> | null = null;
const readWho = () =>
  (whoRead ||= Promise.all([AsyncStorage.getItem(AK_KEY), AsyncStorage.getItem(TESTER_KEY)])
    .then(([a, t]) => {
      try {
        const x = a ? (JSON.parse(a) as { s?: unknown; a?: unknown }) : null;
        if (x && typeof x.s === 'string' && typeof x.a === 'string' && /^[0-9a-f]{32}$/.test(x.a)) ak = { s: x.s, a: x.a };
      } catch {
        ak = null;
      }
      tester = t === '1';
    })
    .catch(() => undefined));
/** the account key this phone holds for the account signed in as sub, if any */
export async function acctKeyFor(sub: string): Promise<string | null> {
  await readWho();
  return ak && ak.s === sub ? ak.a : null;
}
/** keep the account key for the account signed in as sub (the sync API's answer to GET ?ak=1) */
export function keepAcctKey(sub: string, a: unknown) {
  if (typeof a !== 'string' || !/^[0-9a-f]{32}$/.test(a)) return;
  ak = { s: sub, a };
  AsyncStorage.setItem(AK_KEY, JSON.stringify(ak)).catch(() => undefined);
}
/** signed out, or the account closed: events go without a key from now on */
export function forgetAcctKey() {
  ak = null;
  AsyncStorage.removeItem(AK_KEY).catch(() => undefined);
}
/** whether this phone is marked as a tester's */
export async function isTester(): Promise<boolean> {
  await readWho();
  return tester;
}
/** mark this phone as a tester's (or not): from now on its batches say so, and the report leaves it out */
export function setTester(v: boolean) {
  tester = v;
  AsyncStorage.setItem(TESTER_KEY, v ? '1' : '0').catch(() => undefined);
}

function load(): Promise<void> {
  const g = gen;
  if (!loading)
    loading = AsyncStorage.getItem(KEY)
      .then((raw) => {
        if (g !== gen) return;
        let parsed: unknown = null;
        try {
          parsed = raw ? JSON.parse(raw) : null;
        } catch {
          parsed = null;
        }
        state = evNorm(parsed, today(), hex());
      })
      .catch(() => {
        if (g === gen) state = evNew(today(), hex());
      })
      .then(() => {
        if (g !== gen || !state) return;
        const q = pending;
        pending = [];
        if (q.length) apply((s) => q.reduce((x, f) => f(x), s));
        else save();
      });
  return loading;
}

const save = () => {
  if (state) AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => undefined);
};

function apply(f: (s: EvState) => EvState) {
  if (!eventsOffered || off === true) return;
  if (off === null) {
    /* held in memory until the switch is read; never more than a queue's worth */
    if (pending.length < EV_KEEP) pending.push(f);
    return;
  }
  if (!state) {
    pending.push(f);
    load();
    return;
  }
  const next = f(state);
  if (next === state) return;
  state = next;
  save();
}

/** add an event now (core EV_NAMES only, props checked against EV_PROPS) */
export const track = (n: EvName, p?: Record<string, unknown>) => {
  const d = today();
  const h = hour();
  apply((s) => evAdd(s, n, d, h, p));
};

/** the person turned it off (or on again) in More: off drops what waits and the install id, so a later "on" starts a new one */
export function setEventsOff(v: boolean) {
  const was = off;
  off = v;
  if (v) forgetEvents();
  else if (was === null && pending.length) load();
}

/** Delete everything, or off: nothing waits, and the next event gets a new install id */
export function forgetEvents() {
  gen++;
  state = null;
  pending = [];
  notes = [];
  loading = null;
  AsyncStorage.removeItem(KEY).catch(() => undefined);
}

let sending = false;
/** send what waits, one batch at a time; a failure keeps it for the next try */
export async function sendEvents() {
  if (!eventsOffered || off !== false || sending) return;
  sending = true;
  try {
    await load();
    await readWho();
    for (let i = 0; i < 5 && state && off === false; i++) {
      const g = gen;
      const out = evBatch(state, platform(), version(), { a: ak?.a, t: tester });
      if (!out) break;
      const r = await fetch(EVENTS_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(out.b) });
      /* only the events API answers with ok: a page that is not it (it is off) is not a send */
      const j = (await r.json().catch(() => null)) as { ok?: boolean } | null;
      if (!(r.ok && j && j.ok === true)) break;
      /* turned off or Delete everything while it was on its way: what waits now is a new start, and nothing comes off it */
      if (g !== gen || !state) break;
      apply((s) => evSent(s, out.upTo));
      lastSend = Date.now();
    }
  } catch {
    /* offline: try again next time */
  } finally {
    sending = false;
  }
}

let soon: ReturnType<typeof setTimeout> | null = null;
/** during setup what waits goes out a few seconds after each page, several pages together: someone who deletes the app in the middle of
    setup never leaves it in a way that sends, and the report then said they stopped on a page they had long passed */
export function sendEventsSoon() {
  if (!eventsOffered || soon) return;
  soon = setTimeout(() => {
    soon = null;
    sendEvents();
  }, 5000);
}

/** in the root layout: the app opened (cold the first time), and left with how long it was open; what waits goes out as the
    app leaves, and while it is open at most every few hours */
export function useKeepEvents(ready: boolean) {
  useEffect(() => {
    if (!eventsOffered || !ready) return;
    let since = Date.now();
    /* opened by the link from Mithras (lib/mithras.ts): said as where it came from, never the link itself */
    Linking.getInitialURL()
      .then((u) => track('open', { cold: true, ...(/import\/mithras/.test(u || '') ? { from: 'mithras' } : {}) }))
      .catch(() => track('open', { cold: true }));
    if (Date.now() - lastSend > EVERY) sendEvents();
    const sub = AppState.addEventListener('change', (a) => {
      if (a === 'active') {
        since = Date.now();
        track('open', { cold: false });
        if (Date.now() - lastSend > EVERY) sendEvents();
      } else if (a === 'background') {
        track('leave', { secs: Math.round((Date.now() - since) / 1000), route: route || undefined });
        sendEvents();
      }
    });
    return () => sub.remove();
  }, [ready]);
}

/* ---------- screens ---------- */
/* null until the first screen, so nothing is said to be left before it */
let route: string | null = null;
let routeSince = Date.now();
/** the route name for a path: its first part ("/lesson/l14" is "lesson", "/" is Today), "other" when it is not on the list */
export function routeOf(path: string): string {
  const first =
    (path || '/')
      .split('?')[0]
      .split('/')
      .filter((x) => x && !x.startsWith('('))[0] || 'today';
  const name = first === 'sos-door' ? 'sos' : first === 'lwrite' ? 'lesson' : first.startsWith('friend-') ? 'friend' : first;
  return (EV_ROUTES as readonly string[]).includes(name) ? name : 'other';
}
/** in the root layout: each screen opened, and the one before it left with how long it was on */
export function useTrackScreens(path: string) {
  useEffect(() => {
    const r = routeOf(path);
    if (r === route && Date.now() - routeSince < 1000) return;
    if (route) track('screen_left', { route, secs: Math.round((Date.now() - routeSince) / 1000) });
    route = r;
    routeSince = Date.now();
    track('screen', { route: r });
  }, [path]);
}

/** a reminder count (core nudgeCounts: nt_lesson, nt_lesson_did) as its event. Deliveries go through notesCame instead, with
    the hour each came; a tap gives the hour its note came when the log still knows it (at). */
export function trackNudge(k: string, at?: number | null) {
  const m = /^nt_([a-z]+)(?:_(tap|did))?$/.exec(k);
  if (!m || !m[2]) return;
  track(m[2] === 'tap' ? 'nudge_tap' : 'nudge_did', { kind: m[1], nh: m[2] === 'tap' && at ? new Date(at).getHours() : undefined });
}

/* ---------- a slip in the hour after a reminder (#20: does a note at night come before a slip?) ----------
   The notes delivered lately, kept in memory only (never saved, never sent as a list): when a slip is logged, the latest one
   that came in the hour before it goes with the slip as its kind and the hour it came, never a time. */
const NOTE_HOUR = 3600_000;
let notes: { k: string; at: number }[] = [];
/** the notes delivered since the last open (core nudgeDue): an event for each, with the hour it came */
export function notesCame(list: { k: string; at: number }[]) {
  for (const n of list) track('nudge', { kind: n.k, nh: new Date(n.at).getHours() });
  const since = Date.now() - 24 * NOTE_HOUR;
  notes = [...notes, ...list.map(({ k, at }) => ({ k, at }))].filter((n) => n.at > since).slice(-30);
}
/** the latest note that came in the hour before ms, as the slip's props */
function noteBefore(ms: number): { after?: string; nh?: number } {
  const n = notes.filter((x) => x.at <= ms && x.at > ms - NOTE_HOUR).sort((a, b) => b.at - a.at)[0];
  return n ? { after: n.k, nh: new Date(n.at).getHours() } : {};
}
/** a slip logged: its props, and a note that came in the hour before it. at: when the slip happened (now by default) */
export function trackSlip(p: Record<string, unknown> = {}, at = Date.now()) {
  track('slip', { ...p, ...noteBefore(at) });
}

/* ---------- word tests (core ab.ts) ---------- */
/** the arm this phone is in for a test, from its install id; null when What Daybook learns is off or not loaded yet (then
    the app shows arm a and sends nothing) */
export function armFor(test: AbTest): AbArm | null {
  if (!eventsOffered || off !== false || !state) return null;
  return abArm(state.id, test);
}
/** the line being tested was shown with this arm */
export const trackAb = (test: AbTest, arm: AbArm) => track('ab', { test, arm });

/** SOS ended: how, how long, how strong it was, the trigger picked, and each tool tried with what came after it (core urEntry) */
export function trackSos(v: 'rode' | 'slipped', f: { trigger?: string | null; st?: 'low' | 'mid' | 'high'; m?: number; tr?: [string, 'p' | 's' | 'x'][] }) {
  const str = f.st === 'low' ? 3 : f.st === 'mid' ? 6 : f.st === 'high' ? 9 : undefined;
  for (const [tool, r] of f.tr || []) track('sos_tool', { tool, outcome: r === 'p' ? 'rode' : r === 'x' ? 'slipped' : 'strong' });
  track('sos_end', { outcome: v, secs: (f.m || 0) * 60, str });
  if (v === 'rode') track('urge', { str, trigger: f.trigger || undefined, outcome: 'rode' });
  else trackSlip({ str, trigger: f.trigger || undefined });
}
