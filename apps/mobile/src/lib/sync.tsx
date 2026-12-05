/* Sync between devices, the app side. Off until the person signs in. Then the log stays on the device first, and a sync
   round (pull what the account saved since last time, merge it, push what changed here) runs when the app opens or comes
   back, a few seconds after a change, and every few minutes while it is open. Nothing is lost offline: changes wait in the
   dirty list until a round gets through.

   The first time a device signs in, the account and the device may both hold a log. A new device (no days yet) simply takes
   the account's log. An account with nothing in it takes the device's. When both have a log, the person chooses: combine
   them (the newer copy of each day and of the settings wins) or use the account's log on this device.

   Sync needs support (core supporter.ts): an account that is not a supporter, and was not made before tips opened sync,
   is turned down when it sends changes (402). Then the status is 'need': nothing is lost, the changes wait here (still
   marked to send), lessons stay open, and sync starts again by itself once a tip is confirmed (tip.ts calls resume). This
   provider also gives tip.ts what it needs (setTipHost): the signed-in account, the API, and the settings change path. */
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  accountHasLog,
  hasLog,
  isPullPage,
  isPushAnswer,
  joinRecords,
  pendingRecords,
  pullAll,
  pushAll,
  requestTimeout,
  snapshotOf,
  accountHere,
  syncFailure,
  CLOCK_OK,
  type SyncRecord,
  type SyncTransport,
} from '@daybook/core';
import { changeSettings, keepGift, keepPat, keepSup, type Gift, type PatRec, type Supporter } from '@daybook/core';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { router } from 'expo-router';

import { APPLE_WORDS, CognitoError } from '@daybook/core';

import { acctKeyFor, forgetAcctKey, keepAcctKey, track } from '@/lib/events';
import { apple, appleOffered, appleRevoked, askApple } from './apple';
import { accessToken, forgetSession, keepApple, loadSession, saveSignInLater, SignInExpired, signOut, type Session } from './auth';
import { SYNC_URL, syncOffered } from './config';
import { here } from './here';
import { useStore } from './store';
import { keptGift, keptPat, keptSup, loadKept, setTipHost, syncTips, watchAppleTips } from './tip';

const KEY = 'daybook.sync';
const EVERY = 5 * 60_000;
const AFTER_CHANGE = 3000;

interface Kept {
  /** the account this device is joined to */
  sub: string;
  /** its email, so "Sign in again" can fill it in when the sign-in has run out */
  email?: string;
  /** the server time the last pull started */
  since: number;
  /** when the last round got through (this device's clock) */
  at: number;
}
export type SyncStatus =
  | { k: 'off' } // this build has no sync
  | { k: 'out' } // signed out
  | { k: 'busy'; what: string }
  | { k: 'ask'; recs: SyncRecord[]; now: number } // first sign-in: both have a log
  | { k: 'on'; note?: string } // note: what the last round could not save, said plainly
  | { k: 'need' } // signed in, but sync opens with a tip (supporter.ts); the log stays here
  | { k: 'expired' }
  /* short: what is wrong, in a few words, for Today's strip. code: what failed, for help and for fixing it (the answer's
     status, 'net', 'odd', or 'app' with the first words of the error inside Daybook); never a record, never a token */
  | { k: 'error'; msg: string; short?: string; code?: string };

interface SyncValue {
  status: SyncStatus;
  email: string;
  /** when the last round got through */
  at: number | null;
  /** changes here not sent yet */
  waiting: number;
  /** opens the account sheet (create an account or sign in), optionally with why and a lesson to open after */
  signInNow: (o?: { why?: string; then?: string; email?: string }) => void;
  /** after the account sheet signed in: carry on syncing with this session */
  startWith: (s: Session) => Promise<void>;
  syncNow: () => Promise<void>;
  /** a fresh access token for the signed-in person, for calls about their own account (confirming their email) */
  token: () => Promise<string>;
  /** the answer to the first-sign-in question */
  choose: (how: 'combine' | 'account') => Promise<void>;
  /** sign out; with `remove`, the log leaves this device too. What is waiting is sent first; with `remove`, when some of it
      could not be sent, nothing happens unless `anyway`, and the number waiting comes back so the person can decide. */
  signOutNow: (remove: boolean, anyway?: boolean) => Promise<{ waiting: number }>;
  /** erase the log in the account (every device clears it on its next sync): 'ok', 'expired' when the sign-in ran out (or
      there is none here), or 'away' when the account could not be reached */
  eraseAccount: () => Promise<'ok' | 'expired' | 'away'>;
  /** delete the account and everything in it, for good. Gives back what to tell the person. An account that signs in with
      Apple asks Apple once more first, so Apple forgets Daybook too (Apple's rule). */
  deleteAccount: () => Promise<{ ok: boolean; msg: string }>;
  /** Apple's id for the person when the account signs in with Apple too, else null */
  apple: string | null;
  /** joins Sign in with Apple to the signed-in account (Settings). Gives back what to tell the person ('' when they stopped). */
  linkApple: () => Promise<{ ok: boolean; msg: string }>;
  /** what the account kept from the last "Delete everything", for a week: how many records, and when; null when unknown */
  erased: { n: number; at: number } | null;
  /** looks again at what the account kept */
  checkErased: () => Promise<void>;
  /** brings the deleted log back */
  restoreErased: () => Promise<boolean>;
  /** the kept sign-in has been looked at (so a new person's setup can tell whether someone is signed in) */
  loaded: boolean;
  /** a call to the sync API as the signed-in person (Friends, lib/friends.ts): null when signed out or unreachable */
  api: (method: 'GET' | 'POST', query: string, body?: unknown) => Promise<{ status: number; body: Record<string, unknown> } | null>;
}

const Ctx = createContext<SyncValue | null>(null);

/** the kept sign-in, unless it came from an Apple ID the person has since stopped using with Daybook (iPhone Settings): that
    one is signed out, and the log stays on the device */
async function liveSession(): Promise<Session | null> {
  const s = await loadSession();
  if (s?.apple && (await appleRevoked(s.apple))) {
    await signOut(s);
    return null;
  }
  return s;
}

/** "One change was", "3 changes were" */
const changes = (n: number) => (n === 1 ? 'One change was' : n + ' changes were');

/** how long a call to the sync API may take before it counts as no connection, when nothing says otherwise */
const TIMEOUT = 20_000;
/** a pull's answer can be a page of 500 records, so a pull gets longer on a slow signal before it counts as no connection */
const PULL_TIMEOUT = 45_000;

/** the account could not be reached: no connection, or the connection stalled until the app gave up on it */
class NoLink extends Error {}
/** an answer came, but not the sync API's own (another page in its place, or an answer cut off on the way) */
class OddAnswer extends Error {}

/** a call to the sync API and its answer, given up after `ms` (a stalled connection must not hold a round, or the
    "Syncing…" line, for good). Throws NoLink when the connection fails or runs out. `json` says whether the answer was JSON. */
async function callWithin(
  url: string,
  init: RequestInit,
  ms = TIMEOUT,
): Promise<{ status: number; ok: boolean; json: boolean; body: Record<string, unknown> }> {
  const ctl = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, no) => {
    timer = setTimeout(() => {
      ctl.abort();
      no(new NoLink('timeout'));
    }, ms);
  });
  try {
    const r = await Promise.race([
      fetch(url, { ...init, signal: ctl.signal }).catch((e) => Promise.reject(e instanceof NoLink ? e : new NoLink(String(e)))),
      late,
    ]);
    const NOT = Symbol('not json');
    const body = (await Promise.race([r.json().catch(() => NOT), late])) as Record<string, unknown> | typeof NOT;
    const json = body !== NOT && !!body && typeof body === 'object';
    return { status: r.status, ok: r.ok, json, body: json ? (body as Record<string, unknown>) : {} };
  } finally {
    clearTimeout(timer);
  }
}

/** what a person reads when the sync API turns a round down: the API's own words only where they were written for people
    (a day's allowance is used up), and a fixed, calm sentence for everything else, never a raw server message */
function syncWords(e: HttpError): string {
  return here(syncWordsAt(e));
}

function syncWordsAt(e: HttpError): string {
  if (e.status === 429)
    return e.ours ? e.message + ' Your changes are kept on this phone.' : 'Your account is busy right now. Your changes are kept here and will sync later.';
  if (e.status === 413) return 'That change is too large to sync. It is kept on this phone.';
  if (e.status >= 500) return 'Your account did not answer this time. Your changes are kept on this phone and will sync later.';
  return 'Sync did not work this time. Your changes are kept on this phone, and Daybook tries again each time it opens.';
}

/** the few words Today's strip says for an answer that turned a round down */
function syncShort(e: HttpError): string {
  if (e.status === 429) return 'Today’s syncing allowance is used up.';
  if (e.status === 413) return 'A change is too large to send.';
  if (e.status >= 500) return 'Your account did not answer.';
  return 'Your account turned the changes down.';
}

/** the first words of an error inside Daybook, for the code a person can send with "Get help" (never a record: errors in the
    sync round carry their own message only) */
export function errWords(e: unknown): string {
  const m = e instanceof Error ? e.name + ': ' + e.message : String(e);
  return m.replace(/\s+/g, ' ').slice(0, 80);
}

class HttpError extends Error {
  constructor(
    public status: number,
    msg: string,
    /** the sync function answered with its own words (the daily allowance, a size limit); false for the gateway's own
        answers, like its request ceiling */
    public ours = false,
  ) {
    super(msg);
  }
}

export function SyncProvider({ children, onErased }: { children: ReactNode; onErased: () => Promise<void> }) {
  const store = useStore();
  const { ready, dirty, current, replace, mergeFromAccount, ackPushed, markAllDirty, restamp, replaceFromAccount, erase, apply, say, snap } = store;
  const [status, setStatus] = useState<SyncStatus>(syncOffered ? { k: 'out' } : { k: 'off' });
  const statusRef = useRef(status);
  statusRef.current = status;
  const [session, setSession] = useState<Session | null>(null);
  const [kept, setKept] = useState<Kept | null>(null);
  const sessionRef = useRef(session);
  const keptRef = useRef(kept);
  sessionRef.current = session;
  keptRef.current = kept;
  const running = useRef(false);
  const [loaded, setLoaded] = useState(!syncOffered);
  const [erased, setErased] = useState<{ n: number; at: number } | null>(null);
  const again = useRef(false);
  const paused = useRef(false);
  /* the account cannot sync yet (it needs a tip): rounds wait until tip.ts says the server agrees */
  const need = useRef(false);
  /* tip proofs on this device were sent once since the account was turned down */
  const linked = useRef(false);

  const saveKept = useCallback(async (k: Kept | null) => {
    keptRef.current = k;
    setKept(k);
    if (k) await AsyncStorage.setItem(KEY, JSON.stringify(k));
    else await AsyncStorage.removeItem(KEY);
  }, []);

  /* the transport: the sync API, with the access token, renewed once if the API turns it down */
  const transport = useCallback((s: Session): SyncTransport => {
    const call = async (method: string, query: string, body?: unknown): Promise<unknown> => {
      const text = body ? JSON.stringify(body) : undefined;
      /* a slow cellular signal is given time for the bytes it carries (core requestTimeout), so it is never taken for no
         connection and the same request is not given up on at the same point every round */
      const ms = method === 'GET' ? PULL_TIMEOUT : requestTimeout(text ? text.length : 0, TIMEOUT);
      for (let tries = 0; ; tries++) {
        let token: string;
        try {
          token = await accessToken(s, tries > 0);
        } catch (e) {
          /* renewing the sign-in needs the connection too: no connection there is no connection, not a broken sign-in */
          if (e instanceof CognitoError && e.code === 'Network') throw new NoLink(e.message);
          throw e;
        }
        const r = await callWithin(
          SYNC_URL + query,
          {
            method,
            headers: { authorization: 'Bearer ' + token, ...(text ? { 'content-type': 'application/json' } : {}) },
            body: text,
          },
          ms,
        );
        if (r.status === 401 && tries === 0) continue;
        if (r.status === 401) throw new SignInExpired('Sign in again to keep syncing.');
        if (!r.ok)
          throw new HttpError(r.status, typeof r.body.error === 'string' ? r.body.error : 'Sync did not work this time.', typeof r.body.error === 'string');
        if (!r.json) throw new OddAnswer('not json');
        return r.body;
      }
    };
    return {
      pull: async (since, cursor) => {
        const p = await call('GET', `?since=${since}` + (cursor ? `&cursor=${encodeURIComponent(cursor)}` : ''));
        if (!isPullPage(p)) throw new OddAnswer('not a page');
        return p;
      },
      push: async (records) => {
        const a = await call('POST', '', { records });
        if (!isPushAnswer(a)) throw new OddAnswer('not a push answer');
        return a;
      },
    };
  }, []);

  /* the gateway's request ceiling was hit (many people syncing at once): one quiet retry, a few seconds on */
  const retried = useRef(false);
  const checkErasedRef = useRef<() => Promise<void>>(async () => undefined);
  const roundRef = useRef<() => Promise<void>>(async () => undefined);
  const resumeRef = useRef<() => void>(() => undefined);
  const fail = useCallback((e: unknown) => {
    if (e instanceof SignInExpired) setStatus({ k: 'expired' });
    else if (e instanceof HttpError && syncFailure(e.status, e.ours, retried.current) === 'need') {
      /* sync opens with a tip: the changes stay here, marked to send */
      need.current = true;
      setStatus({ k: 'need' });
      /* a tip this device knows of (an Apple purchase, a web tip from before signing in) is sent once, and opens it */
      if (!linked.current) {
        linked.current = true;
        syncTips()
          .then((r) => {
            if (r.open) resumeRef.current();
          })
          .catch(() => undefined);
      }
    } else if (e instanceof HttpError) {
      const what = syncFailure(e.status, e.ours, retried.current);
      /* a retry is a sync round, which needs a device that has joined its account */
      if (what === 'retry' && keptRef.current) {
        retried.current = true;
        setStatus({ k: 'busy', what: 'Your account is busy. Trying again in a moment…' });
        setTimeout(() => roundRef.current(), 3000 + Math.random() * 5000);
        return;
      }
      /* too much today, or too large: stop trying until the app is opened again */
      if (what === 'pause') paused.current = true;
      setStatus({ k: 'error', msg: syncWords(e), short: syncShort(e), code: String(e.status) });
      track('error', { err: 'sync' });
    } else if (e instanceof NoLink) {
      setStatus({
        k: 'error',
        msg: here('Could not reach your account. Check the connection. Your changes are kept on this phone and will sync later.'),
        short: 'Your account could not be reached.',
        code: 'net',
      });
      track('error', { err: 'net' });
    } else if (e instanceof CognitoError) {
      /* the sign-in service turned a renewal down for a reason that is not an ended sign-in (busy, or down for a moment) */
      setStatus({
        k: 'error',
        msg: here('Your account’s sign-in did not answer this time. Your changes are kept on this phone and will sync later.'),
        short: 'Your account’s sign-in did not answer.',
        code: 'auth ' + e.code,
      });
      track('error', { err: 'sync' });
    } else if (e instanceof OddAnswer) {
      setStatus({
        k: 'error',
        msg: here('The answer from your account did not come through whole. Your changes are kept on this phone and will sync later.'),
        short: 'The answer from your account came through broken.',
        code: 'odd',
      });
      track('error', { err: 'sync' });
    } else {
      /* something in Daybook itself stopped the round: said as that, never blamed on the connection */
      setStatus({
        k: 'error',
        msg: here(
          'Sync stopped on a problem inside Daybook, not your connection. Your changes are kept on this phone, and Daybook tries again in a few minutes.',
        ),
        short: 'A problem inside Daybook stopped it, not your connection.',
        code: 'app ' + errWords(e),
      });
      track('error', { err: 'other' });
    }
  }, []);

  /** one round: pull, merge, push */
  const round = useCallback(async () => {
    const s = sessionRef.current;
    if (!s || !keptRef.current || paused.current || need.current) return;
    if (running.current) {
      again.current = true;
      return;
    }
    running.current = true;
    let restamped = false;
    try {
      do {
        again.current = false;
        setStatus({ k: 'busy', what: 'Syncing…' });
        const t = transport(s);
        const p = await pullAll(t, keptRef.current!.since);
        const had = Object.keys(current().snap.days).length;
        await mergeFromAccount(p.records);
        /* what was pulled is merged and saved here, so the next round need not pull it again even if this push does not
           get through (anything the merge joined is still marked to send) */
        await saveKept({ ...keptRef.current!, since: p.now });
        /* another device deleted everything: this phone's log just went with it, so the person is told once, and where to
           bring it back while the account keeps its copy */
        if (had > 0 && Object.keys(current().snap.days).length === 0) {
          say('Your log was deleted from another device. Your account keeps a copy for 7 days: Settings, Sync, Bring my log back.');
          checkErasedRef.current();
        }
        const pend = pendingRecords(current().snap, current().dirty, current().base);
        let note = '';
        if (pend.length) {
          /* each batch is marked as sent the moment the account has it, so a push cut off halfway keeps what got through */
          const r = await pushAll(t, pend, ackPushed);
          await ackPushed(r.acked);
          /* changes stamped while this phone's clock was ahead: once the clock is right, they take the account's time and
             go again; while it is still ahead, they wait, and the person is told why */
          if (r.clock.length && !restamped && Math.abs(Date.now() - r.now) < CLOCK_OK) {
            await restamp(r.clock, r.now);
            restamped = true;
            again.current = true;
          } else if (r.clock.length)
            note = here(changes(r.clock.length) + ' not saved to your account yet, because this phone’s clock is ahead. Check its date and time.');
          else if (r.refused.length)
            note = changes(r.refused.length) + ' too large to save to your account. This device keeps ' + (r.refused.length === 1 ? 'it.' : 'them.');
        }
        await saveKept({ ...keptRef.current!, since: p.now, at: Date.now() });
        retried.current = false;
        setStatus(note ? { k: 'on', note } : { k: 'on' });
      } while (again.current);
    } catch (e) {
      fail(e);
    } finally {
      running.current = false;
    }
  }, [transport, mergeFromAccount, current, ackPushed, restamp, saveKept, fail, say]);
  roundRef.current = round;
  /* the server now says this account is a supporter */
  resumeRef.current = () => {
    if (!need.current) return;
    need.current = false;
    linked.current = false;
    if (keptRef.current) {
      setStatus({ k: 'on' });
      roundRef.current();
    } else if (sessionRef.current) join(sessionRef.current).catch(fail);
  };

  /* at start: the kept sign-in, if any */
  useEffect(() => {
    if (!syncOffered || !ready) return;
    let live = true;
    (async () => {
      const [s, raw] = await Promise.all([liveSession(), AsyncStorage.getItem(KEY)]);
      if (!live) return;
      let k: Kept | null = null;
      try {
        k = raw ? (JSON.parse(raw) as Kept) : null;
      } catch {
        k = null;
      }
      if (s && k && k.sub === s.sub) {
        setSession(s);
        keptRef.current = k;
        setKept(k);
        sessionRef.current = s;
        setStatus({ k: 'on' });
        round();
      } else if (s) {
        /* signed in but never joined (the app closed, or the account could not be reached, during the first sign-in): join
           now. Until it gets through, the person is still signed in: nothing locks, and Settings says what went wrong. */
        setSession(s);
        sessionRef.current = s;
        join(s).catch(fail);
      } else if (k) {
        /* joined before, but the sign-in is gone: in a browser it lasts only while the tab is open. The log is still here. */
        keptRef.current = k;
        setKept(k);
        setStatus({ k: 'expired' });
      }
      setLoaded(true);
    })();
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  /* a sign-in that read as gone (the keychain cannot be read while the phone is locked) is looked for again when the
     app comes back, before the person is asked to sign in */
  useEffect(() => {
    if (status.k !== 'expired') return;
    const sub = AppState.addEventListener('change', async (st) => {
      if (st !== 'active' || sessionRef.current) return;
      const s = await liveSession();
      const k = keptRef.current;
      if (s && k && k.sub === s.sub) {
        setSession(s);
        sessionRef.current = s;
        setStatus({ k: 'on' });
        roundRef.current();
      }
    });
    return () => sub.remove();
  }, [status.k]);

  /* a few seconds after a change */
  const waiting = Object.keys(dirty).length;
  useEffect(() => {
    if (!kept || !waiting) return;
    const id = setTimeout(round, AFTER_CHANGE);
    return () => clearTimeout(id);
  }, [kept, waiting, dirty, round]);

  /** this device's log and the account's, together: the newer copy of each day, and the settings of the log with more
      days (core joinRecords), so a fresh setup on one device never replaces what the other earned */
  const combine = useCallback(
    async (recs: SyncRecord[]) => {
      const j = joinRecords(current().snap, recs);
      if (j.mine) await replace({ ...current().snap, settings: j.mine }, ['settings']);
      await markAllDirty();
      await mergeFromAccount(j.recs);
    },
    [current, replace, markAllDirty, mergeFromAccount],
  );

  /* a join is running (one at a time: a second would pull the whole account again and could ask the question twice) */
  const joining = useRef(false);

  /** joins this device to the account, the first time */
  const join = useCallback(
    async (s: Session) => {
      if (joining.current) return;
      joining.current = true;
      try {
        setStatus({ k: 'busy', what: 'Looking at your account…' });
        const t = transport(s);
        const p = await pullAll(t, 0);
        const here = current().snap;
        const there = p.records.some((r) => r.data != null);
        if (there && hasLog(here) && accountHasLog(p.records)) {
          setStatus({ k: 'ask', recs: p.records, now: p.now });
          return;
        }
        const theirs = snapshotOf(p.records);
        /* a new device takes the account's log, as long as the account has settings to take */
        if (there && !hasLog(here) && theirs.settings) await replaceFromAccount(theirs);
        else await combine(p.records);
        await saveKept({ sub: s.sub, email: s.email, since: p.now, at: Date.now() });
      } finally {
        joining.current = false;
      }
      setStatus({ k: 'on' });
      await round();
    },
    [transport, current, replaceFromAccount, combine, saveKept, round],
  );

  /** sync again now: a round, or for a device signed in that has not joined its account yet, the join. Never while the
      first-sign-in question waits for the person, or while the account waits for a tip. */
  const retry = useCallback(async () => {
    if (keptRef.current) return round();
    const s = sessionRef.current;
    if (!s || need.current || statusRef.current.k === 'ask') return;
    await join(s).catch(fail);
  }, [round, join, fail]);
  const retryRef = useRef(retry);
  retryRef.current = retry;

  /* when the app comes back, and every few minutes while it is open. A device that is signed in but has not joined its
     account yet (the first join could not reach it) tries the join again the same way, so it is never left at "Not
     syncing" until the app is closed and opened. */
  useEffect(() => {
    if (!kept && !session) return;
    const sub = AppState.addEventListener('change', (st) => {
      if (st === 'active') {
        paused.current = false;
        /* a renewed sign-in that could not be saved while the phone locked is saved now (core renew.ts) */
        saveSignInLater();
        retryRef.current();
      }
    });
    const id = setInterval(() => AppState.currentState === 'active' && retryRef.current(), EVERY);
    return () => {
      sub.remove();
      clearInterval(id);
    };
  }, [kept, session]);

  const signInNow = useCallback((o?: { why?: string; then?: string; email?: string }) => {
    router.push({ pathname: '/account', params: { why: o?.why || '', then: o?.then || '', email: o?.email || '' } });
  }, []);

  const startWith = useCallback(
    async (s: Session) => {
      try {
        const k = keptRef.current;
        sessionRef.current = s;
        setSession(s);
        need.current = false;
        linked.current = false;
        /* the tips this device knows of, brought to the account (and the account's record, brought here) */
        syncTips().catch(() => undefined);
        /* signed in again to the same account: carry on where it left off */
        if (k && k.sub === s.sub) {
          paused.current = false;
          setStatus({ k: 'on' });
          await round();
          return;
        }
        /* a different account than before: this device joins it fresh */
        if (k) await saveKept(null);
        await join(s);
      } catch (e) {
        fail(e);
      }
    },
    [round, join, saveKept, fail],
  );

  const choose = useCallback(
    async (how: 'combine' | 'account') => {
      const s = sessionRef.current;
      if (!s || status.k !== 'ask') return;
      const { recs, now } = status;
      try {
        setStatus({ k: 'busy', what: 'Joining your account…' });
        if (how === 'account') {
          /* the account's log, with what this phone earned kept on its settings and sent back (core accountHere) */
          const theirs = snapshotOf(recs);
          const kept = accountHere(theirs.settings, current().snap.settings);
          await replaceFromAccount(theirs);
          if (kept) await replace({ ...current().snap, settings: kept }, ['settings']);
        } else await combine(recs);
        await saveKept({ sub: s.sub, email: s.email, since: now, at: Date.now() });
        setStatus({ k: 'on' });
        await round();
      } catch (e) {
        fail(e);
      }
    },
    [status, current, replace, replaceFromAccount, combine, saveKept, round, fail],
  );

  const signOutNow = useCallback(
    async (remove: boolean, anyway = false) => {
      const s = sessionRef.current;
      /* send what is waiting first, so nothing made here is lost to the other devices */
      if (keptRef.current) {
        paused.current = false;
        await round();
      }
      const waiting = Object.keys(current().dirty).length;
      if (remove && waiting && !anyway) return { waiting };
      await saveKept(null);
      sessionRef.current = null;
      setSession(null);
      need.current = false;
      setStatus({ k: 'out' });
      if (remove) {
        await erase();
        await onErased();
      }
      forgetAcctKey();
      await signOut(s);
      return { waiting: 0 };
    },
    [round, current, saveKept, erase, onErased],
  );

  /** a call to the sync API outside a sync round, with the token renewed once if it was turned down */
  const callApi = useCallback(async (method: string, query: string, body?: unknown): Promise<{ status: number; body: Record<string, unknown> } | null> => {
    const s = sessionRef.current;
    if (!s) return null;
    for (let tries = 0; tries < 2; tries++) {
      try {
        const token = await accessToken(s, tries > 0);
        const r = await callWithin(SYNC_URL + query, {
          method,
          headers: { authorization: 'Bearer ' + token, ...(body === undefined ? {} : { 'content-type': 'application/json' }) },
          body: body === undefined ? undefined : JSON.stringify(body),
        });
        if (r.status === 401 && tries === 0) continue;
        return { status: r.status, body: r.body };
      } catch (e) {
        /* the sign-in ran out: say so (as a 401), so the person is asked to sign in, not told the account is unreachable */
        if (e instanceof SignInExpired) return { status: 401, body: {} };
        return null;
      }
    }
    return null;
  }, []);

  /* the account key for the Stats report (lib/events.ts): asked once per account on this phone, after sign-in */
  useEffect(() => {
    const s = session;
    if (!s?.sub) return;
    let live = true;
    acctKeyFor(s.sub).then(async (have) => {
      if (have || !live) return;
      const r = await callApi('GET', '?ak=1').catch(() => null);
      if (live && r?.status === 200) keepAcctKey(s.sub, r.body.ak);
    });
    return () => {
      live = false;
    };
  }, [session, callApi]);

  const checkErased = useCallback(async () => {
    const r = await callApi('GET', '?erased=1');
    if (r && r.status === 200) {
      const n = Number(r.body.n) || 0;
      setErased(n ? { n, at: Number(r.body.at) || Date.now() } : null);
    }
  }, [callApi]);

  checkErasedRef.current = checkErased;

  const eraseAccount = useCallback(async () => {
    if (!sessionRef.current) return 'expired' as const;
    const r = await callApi('DELETE', '');
    if (r && r.status === 401) {
      setStatus({ k: 'expired' });
      return 'expired' as const;
    }
    if (!r || r.status !== 200) return 'away' as const;
    if (keptRef.current) await saveKept({ ...keptRef.current, at: Date.now() });
    await checkErased();
    return 'ok' as const;
  }, [callApi, saveKept, checkErased]);

  const restoreErased = useCallback(async () => {
    const r = await callApi('POST', '?restore=1');
    if (!r || r.status !== 200) return false;
    setErased(null);
    await round();
    return true;
  }, [callApi, round]);

  const deleteAccount = useCallback(async () => {
    /* Apple's fresh code goes with the delete, and the server revokes it. An account signed in here with Apple asks Apple
       first; one joined to Apple but signed in here with the password is sent back by the server (NeedApple) and asks
       then. Where Apple cannot be asked (Android), the account is still closed; the person can stop Daybook in their Apple
       ID settings. */
    const askForCode = async (): Promise<{ body: unknown } | { msg: string }> => {
      if (!(await appleOffered())) return { body: { apple: { skip: true } } };
      try {
        const a = await askApple();
        return { body: { apple: { code: a.code, client: a.client } } };
      } catch (e) {
        return { msg: e instanceof CognitoError && e.code !== 'AppleCancel' ? e.message : APPLE_WORDS.deleteNeedsApple + ' Nothing was deleted.' };
      }
    };
    let body: unknown;
    if (sessionRef.current?.apple && (await appleOffered())) {
      const c = await askForCode();
      if ('msg' in c) return { ok: false, msg: c.msg };
      body = c.body;
    }
    let r = await callApi('DELETE', '?all=1', body);
    if (r && r.status === 409 && r.body.code === 'NeedApple') {
      const c = await askForCode();
      if ('msg' in c) return { ok: false, msg: c.msg };
      r = await callApi('DELETE', '?all=1', c.body);
    }
    /* no answer (no connection, or it timed out): the delete may have finished on the server, so the words do not promise
       either way, and the account stays here so asking again finishes it */
    if (!r) return { ok: false, msg: here('Could not reach your account, so the delete may not have finished. Nothing on this phone changed. Try again.') };
    if (r.status === 401) {
      setStatus({ k: 'expired' });
      return { ok: false, msg: here('Your sign-in ran out. Sign in again first, then delete. Nothing was deleted, and your log is still on this phone.') };
    }
    /* the log is gone, the sign-in is not yet: the server's own words say so, and asking again finishes it */
    if (r.status !== 200)
      return {
        ok: false,
        msg:
          typeof r.body.error === 'string' && r.status !== 400
            ? r.body.error
            : here('Your account did not answer, so the delete may not have finished. Nothing on this phone changed. Try again.'),
      };
    await saveKept(null);
    forgetAcctKey();
    await forgetSession();
    sessionRef.current = null;
    setSession(null);
    setErased(null);
    setStatus({ k: 'out' });
    return { ok: true, msg: 'Your account was deleted.' };
  }, [callApi, saveKept]);

  const linkApple = useCallback(async () => {
    const s = sessionRef.current;
    if (!s) return { ok: false, msg: 'Sign in first.' };
    try {
      const a = await askApple();
      const sub = await apple.link(await accessToken(s), a);
      await keepApple(s, sub);
      setSession({ ...s });
      return { ok: true, msg: 'Sign in with Apple now opens this account too.' };
    } catch (e) {
      if (e instanceof CognitoError) return { ok: false, msg: e.code === 'AppleCancel' ? '' : e.message };
      return { ok: false, msg: 'Could not reach your account. Try again in a moment.' };
    }
  }, []);

  /* tips (tip.ts): the signed-in account, the API, and the settings change path. A record is put on the settings only
     when it is better than theirs, so this never loops and never takes a record away. */
  const saveSup = useCallback(
    (sup: Supporter) => {
      const st = current().snap.settings;
      if (!st) return;
      const next = keepSup(st, sup);
      if (next !== st) apply({ st: changeSettings(st, (x) => void (x.sup = next.sup)) });
    },
    [current, apply],
  );
  const savePat = useCallback(
    (pat: PatRec) => {
      const st = current().snap.settings;
      if (!st) return;
      const next = keepPat(st, pat);
      if (next !== st) apply({ st: changeSettings(st, (x) => void (x.pat = next.pat)) });
    },
    [current, apply],
  );
  const saveGift = useCallback(
    (gift: Gift) => {
      const st = current().snap.settings;
      if (!st) return;
      const next = keepGift(st, gift);
      if (next !== st) apply({ st: changeSettings(st, (x) => void (x.gift = next.gift)) });
    },
    [current, apply],
  );
  useEffect(() => {
    setTipHost({
      account: () => sessionRef.current?.sub || null,
      api: (method, query, body) => callApi(method, query, body),
      open: async (body) => {
        if (!SYNC_URL) return null;
        try {
          const r = await callWithin(SYNC_URL + '/claim', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });
          return { status: r.status, body: r.body };
        } catch {
          return null;
        }
      },
      save: saveSup,
      savePat,
      saveGift,
      resume: () => resumeRef.current(),
      say,
    });
    return () => setTipHost(null);
  }, [callApi, saveSup, savePat, saveGift, say]);
  /* Apple tips that arrive on their own, and at start every tip this device knows of (a web tip just paid, a restore) */
  useEffect(() => watchAppleTips(), []);
  useEffect(() => {
    if (!ready || !loaded) return;
    syncTips().catch(() => undefined);
  }, [ready, loaded]);
  /* settings that came back without the tip (a new setup, an account's log, an older backup) get it back */
  useEffect(() => {
    if (!ready || !snap.settings) return;
    let live = true;
    loadKept().then(() => {
      const k = keptSup();
      if (live && k) saveSup(k);
      const p = keptPat();
      if (live && p) savePat(p);
      const g = keptGift();
      if (live && g) saveGift(g);
    });
    return () => {
      live = false;
    };
  }, [ready, snap.settings, saveSup, savePat, saveGift]);

  const value = useMemo<SyncValue>(
    () => ({
      status,
      email: session?.email || kept?.email || '',
      at: kept?.at || null,
      waiting,
      signInNow,
      startWith,
      syncNow: async () => {
        paused.current = false;
        await retry();
      },
      token: async () => {
        const s = sessionRef.current;
        if (!s) throw new SignInExpired();
        return accessToken(s);
      },
      choose,
      signOutNow,
      eraseAccount,
      deleteAccount,
      apple: session?.apple || null,
      linkApple,
      erased,
      checkErased,
      restoreErased,
      loaded,
      api: callApi,
    }),
    [
      status,
      session,
      kept,
      waiting,
      signInNow,
      startWith,
      retry,
      choose,
      signOutNow,
      eraseAccount,
      deleteAccount,
      linkApple,
      erased,
      checkErased,
      restoreErased,
      loaded,
      callApi,
    ],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useSync(): SyncValue {
  const v = useContext(Ctx);
  if (!v) throw new Error('useSync needs a SyncProvider');
  return v;
}

/** "Synced just now", "Synced 5 minutes ago", ... */
export function syncedAgo(at: number | null, now = Date.now()): string {
  if (!at) return 'Not synced yet';
  const m = Math.floor((now - at) / 60_000);
  if (m < 1) return 'Synced just now';
  if (m < 60) return 'Synced ' + m + ' minute' + (m === 1 ? '' : 's') + ' ago';
  const h = Math.floor(m / 60);
  if (h < 24) return 'Synced ' + h + ' hour' + (h === 1 ? '' : 's') + ' ago';
  const d = Math.floor(h / 24);
  return 'Synced ' + d + ' day' + (d === 1 ? '' : 's') + ' ago';
}

/** whether the person has an account here: signed in, or this copy of Daybook has no accounts at all (then nothing waits
    behind one). Care never checks this; it only opens lessons and the account card (see accounts.ts). */
export function useAccount(): boolean {
  const { status, loaded } = useSync();
  /* until the kept sign-in is read, nothing is locked, so a signed-in person never sees a lock flash by */
  return !loaded || status.k !== 'out';
}
