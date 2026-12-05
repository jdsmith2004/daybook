/* Reviews, backups, and the records that sync moves. */
import { isKey, mergeOpts, normDay } from './legacy/core.js';
import { normSettingsLoaded as normSettings } from './settings-norm';
import { isJnId, normJEntry, type JEntry, type Journal } from './journal-entries';
import { keepGift, keepPat, keepSup } from './supporter';
import { normSun } from './sunday';
import { joinOwn } from './saved-answers';
import type { Day, DayKey, Days, Review, Reviews, Settings, Snapshot } from './types';

/** a weekly review, cleaned up (legacy normReview, from its STORE section) */
export function normReview(r: unknown, k: string): Review {
  const o = (r && typeof r === 'object' ? r : {}) as { a?: Record<string, unknown>; u?: unknown };
  const a = o.a || {};
  const t = (v: unknown) => String(v || '').slice(0, 1500);
  const out: Review = {
    k,
    a: { hard: t(a.hard), helped: t(a.helped), change: t(a.change), proud: t(a.proud) },
    u: typeof o.u === 'number' ? o.u : 0,
  };
  /* a Sunday review keeps its answers as they were picked, too */
  const sun = /^s/.test(k) ? normSun((r as { sun?: unknown } | null)?.sun) : null;
  if (sun) out.sun = sun;
  return out;
}

/** a weekly review by the person's own weeks ("w3"), or a Sunday review by its Sunday ("s2026-10-18") */
/** a real Sunday, as a log day key */
const isSundayKey = (k: string) => {
  if (!isKey(k)) return false;
  const [y, m, d] = k.split('-').map(Number);
  const t = new Date(y, m - 1, d);
  return t.getFullYear() === y && t.getMonth() === m - 1 && t.getDate() === d && t.getDay() === 0;
};
export const isReviewKey = (k: string) => /^w\d{1,4}$/.test(k) || (/^s\d{4}-\d{2}-\d{2}$/.test(k) && isSundayKey(k.slice(1)));

/* ---------- backups: the same JSON file the legacy app saves and restores ---------- */

export interface BackupFile {
  app: 'daybook';
  v: 1;
  exportedAt: string;
  settings: Settings | null;
  days: Days;
  reviews: Reviews;
  /** the journal's entries; a backup from before the journal has none */
  journal?: Journal;
}

export function makeBackup(s: Snapshot, now = new Date()): BackupFile {
  return { app: 'daybook', v: 1, exportedAt: now.toISOString(), settings: s.settings, days: s.days, reviews: s.reviews, journal: s.journal || {} };
}

/** reads a backup file. Throws when it is not a Daybook backup. */
export function readBackup(text: string): Snapshot {
  const o = JSON.parse(text);
  if (!o || o.app !== 'daybook' || typeof o.days !== 'object') throw new Error('That file is not a Daybook backup.');
  const days: Days = {};
  Object.keys(o.days || {}).forEach((k) => {
    if (!isKey(k)) return;
    const d = normDay(o.days[k], k);
    if (!d.events.length && !d.checkin && !d.p) return;
    days[k] = d;
  });
  const reviews: Reviews = {};
  Object.keys(o.reviews || {}).forEach((k) => {
    if (isReviewKey(k)) reviews[k] = normReview(o.reviews[k], k);
  });
  const journal: Journal = {};
  Object.keys(o.journal && typeof o.journal === 'object' ? o.journal : {}).forEach((k) => {
    const e = normJEntry(o.journal[k], k);
    if (e) journal[k] = e;
  });
  return { settings: o.settings ? normSettings(o.settings) : null, days, reviews, journal };
}

/** what the losing settings had earned, kept on the winning ones: graduation (the earlier date), the badges and level
    already seen, lessons practiced, lesson notes and checkpoint writing the winner does not have, and the better supporter
    record, the welcome backs passed on the lesson path, and the steps' deeds */
export function keepEarned(win: Settings, lose: Settings): Settings {
  const out = JSON.parse(JSON.stringify(win)) as Settings;
  const g = [win.gradAt, lose.gradAt].filter((x): x is string => isKey(x)).sort()[0];
  if (g) out.gradAt = g;
  /* the true record's first day (truth.ts) is set once: the earlier of the two copies, so it is never moved later */
  const tf = [win.truthFrom, lose.truthFrom].filter((x): x is string => isKey(x)).sort()[0];
  if (tf) out.truthFrom = tf;
  /* the Mithras welcome (mithras.ts) came once and stays: the copy with points keeps them, and the later run */
  if (lose.mith && (!out.mith || lose.mith.pts > out.mith.pts)) out.mith = { ...lose.mith, at: Math.max(lose.mith.at, out.mith?.at || 0) };
  if (lose.seen) {
    const s = out.seen || { badges: [], quests: [], level: 1, full: null, lad: lose.seen.lad };
    s.badges = [...new Set([...s.badges, ...lose.seen.badges])];
    s.level = Math.max(s.level, lose.seen.level);
    const pts = Math.max(s.pts || 0, lose.seen.pts || 0);
    if (pts) s.pts = pts;
    out.seen = s;
  }
  out.learn.prac = { ...lose.learn.prac, ...out.learn.prac };
  out.learn.notes = { ...lose.learn.notes, ...out.learn.notes };
  out.learn.wr = { ...lose.learn.wr, ...out.learn.wr };
  const back = { ...(lose.learn.back || {}), ...(out.learn.back || {}) };
  if (Object.keys(back).length) out.learn.back = back;
  /* a deed done on either side stays done, on its earlier day; a step asked about on either side is not asked again */
  const did = { ...(out.learn.did || {}) };
  Object.entries(lose.learn.did || {}).forEach(([k, v]) => {
    if (!did[k] || v < did[k]) did[k] = v;
  });
  if (Object.keys(did).length) out.learn.did = did;
  const later = { ...(lose.learn.later || {}), ...(out.learn.later || {}) };
  if (Object.keys(later).length) out.learn.later = later;
  const asked = { ...(lose.learn.asked || {}), ...(out.learn.asked || {}) };
  if (Object.keys(asked).length) out.learn.asked = asked;
  /* "I already do this" said on either side stays said */
  const have = { ...(lose.learn.have || {}), ...(out.learn.have || {}) };
  if (Object.keys(have).length) out.learn.have = have;
  /* a written answer (saved-answers.ts) is never lost to the other copy: both sides' are kept */
  const own = joinOwn(out.own, lose.own);
  if (own) out.own = own;
  return keepGift(keepPat(keepSup(out, lose.sup), lose.pat), lose.gift);
}

/** restores a backup on top of what is here, the way the legacy app does: the backup's days and reviews replace the same days
    and reviews here, its settings replace these settings, and the answers added to the lists are combined so none are lost.
    What was earned here stays earned (keepEarned). */
export function restoreBackup(here: Snapshot, b: Snapshot, now = Date.now()): { snap: Snapshot; restored: number } {
  const days: Days = { ...here.days };
  let restored = 0;
  Object.keys(b.days).forEach((k) => {
    const d = b.days[k];
    days[k] = { ...(days[k] || normDay(null, k)), events: d.events, checkin: d.checkin, p: d.p, u: now };
    restored++;
  });
  const reviews: Reviews = { ...here.reviews };
  Object.keys(b.reviews).forEach((k) => {
    /* a Sunday review keeps its picked answers too */
    reviews[k] = { ...b.reviews[k], k, u: now };
  });
  /* the backup's entries come back beside the ones written since: an entry is only ever replaced by the same entry */
  const journal: Journal = { ...(here.journal || {}) };
  Object.keys(b.journal || {}).forEach((k) => {
    journal[k] = { ...b.journal![k], u: now };
  });
  let settings = here.settings;
  if (b.settings) {
    const mine = here.settings ? here.settings.opts : b.settings.opts;
    settings = { ...normSettings(b.settings), u: now };
    settings.opts = mergeOpts(mine, settings.opts);
    /* an older backup never takes away a tip, or anything else earned here (a level, a badge, points, lessons marked) */
    settings = here.settings ? keepEarned(settings, here.settings) : settings;
  }
  return { snap: { settings, days, reviews, journal }, restored };
}

/* ---------- sync records ----------
   Everything is one of four kinds of record, each with its own id and a last-changed time (u, in ms):
     settings             the one settings record
     days/YYYY-MM-DD      one day
     reviews/wN           one weekly review, by the person's own weeks (the older kind)
     reviews/sYYYY-MM-DD  one Sunday review, by its Sunday
     journal/<id>         one journal entry (journal-entries.ts)
   Sync is last change wins, per record. That is the same rule the legacy app uses with its account database. */

export type RecordId = 'settings' | `days/${string}` | `reviews/${string}` | `journal/${string}`;
export interface SyncRecord {
  id: RecordId;
  u: number;
  data: Settings | Day | Review | JEntry | null; // null: deleted
  /** on a deleted day: the marks of the entries it held when it was emptied (mutate.ts goneMark), so a copy of that day
      changed on another device keeps the entries it added and loses only these (sync.ts mergeRemote, the server's
      joinStored). A deletion without them (everything erased, or an older app) removes the day as it is. */
  gone?: string[];
  /** the change time of the account's copy this one was made from, when the device knows it (sync.ts baseAfter). When the
      account still holds that very copy, nothing else was saved meanwhile, and this one stands as sent; otherwise the
      account joins the two, so neither side's entries or earned things are lost. */
  b?: number;
}

/** the marks a deleted day carries, cleaned: strings only, the newest 100 (as Day.gone) */
export function cleanGone(g: unknown): string[] | undefined {
  if (!Array.isArray(g)) return undefined;
  const out = g.filter((x): x is string => typeof x === 'string' && /^g[0-9a-z]{1,8}$/.test(x)).slice(-100);
  return out.length ? out : undefined;
}

export function parseId(id: string): { kind: 'settings' } | { kind: 'days' | 'reviews' | 'journal'; key: string } | null {
  if (id === 'settings') return { kind: 'settings' };
  const i = id.indexOf('/');
  if (i < 0) return null;
  const kind = id.slice(0, i);
  const key = id.slice(i + 1);
  if (kind === 'days' && isKey(key)) return { kind, key };
  if (kind === 'reviews' && isReviewKey(key)) return { kind, key };
  if (kind === 'journal' && isJnId(key)) return { kind, key };
  return null;
}

/** cleans a record that came from somewhere else (the server, another device). Returns null when it is not a valid record. */
export function normRecord(r: unknown): SyncRecord | null {
  if (!r || typeof r !== 'object') return null;
  const o = r as { id?: unknown; u?: unknown; data?: unknown };
  if (typeof o.id !== 'string' || typeof o.u !== 'number' || !Number.isFinite(o.u)) return null;
  const p = parseId(o.id);
  if (!p) return null;
  const rb = (o as { b?: unknown }).b;
  const b = typeof rb === 'number' && Number.isFinite(rb) && rb >= 0 && (p.kind === 'settings' || p.kind === 'days') ? { b: rb } : {};
  if (o.data == null) {
    const gone = p.kind === 'days' ? cleanGone((o as { gone?: unknown }).gone) : undefined;
    return gone ? { id: o.id as RecordId, u: o.u, data: null, gone, ...b } : { id: o.id as RecordId, u: o.u, data: null, ...b };
  }
  if (p.kind === 'settings') return { id: 'settings', u: o.u, data: { ...normSettings(o.data), u: o.u }, ...b };
  if (p.kind === 'days') return { id: o.id as RecordId, u: o.u, data: { ...normDay(o.data, p.key), u: o.u }, ...b };
  if (p.kind === 'journal') {
    const e = normJEntry(o.data, p.key);
    return e ? { id: o.id as RecordId, u: o.u, data: { ...e, u: o.u } } : null;
  }
  return { id: o.id as RecordId, u: o.u, data: { ...normReview(o.data, p.key), u: o.u } };
}

export function toRecords(s: Snapshot): SyncRecord[] {
  const out: SyncRecord[] = [];
  if (s.settings) out.push({ id: 'settings', u: s.settings.u || 0, data: s.settings });
  Object.keys(s.days).forEach((k) => out.push({ id: `days/${k}`, u: s.days[k].u || 0, data: s.days[k] }));
  Object.keys(s.reviews).forEach((k) => out.push({ id: `reviews/${k}`, u: s.reviews[k].u || 0, data: s.reviews[k] }));
  const jn = s.journal || {};
  Object.keys(jn).forEach((k) => out.push({ id: `journal/${k}`, u: jn[k].u || 0, data: jn[k] }));
  return out;
}

/** applies records to a snapshot. A record only replaces what is here when it changed later. */
export function applyRecords(s: Snapshot, recs: SyncRecord[]): { snap: Snapshot; changed: RecordId[] } {
  const snap: Snapshot = { settings: s.settings, days: { ...s.days }, reviews: { ...s.reviews }, journal: { ...(s.journal || {}) } };
  const jn = snap.journal!;
  const changed: RecordId[] = [];
  for (const raw of recs) {
    const r = normRecord(raw);
    if (!r) continue;
    const p = parseId(r.id)!;
    if (p.kind === 'settings') {
      if (snap.settings && (snap.settings.u || 0) >= r.u) continue;
      if (r.data) {
        snap.settings = r.data as Settings;
        changed.push(r.id);
      }
    } else if (p.kind === 'days') {
      const cur = snap.days[p.key as DayKey];
      if (cur ? (cur.u || 0) >= r.u : !r.data) continue;
      if (r.data) snap.days[p.key] = r.data as Day;
      else delete snap.days[p.key];
      changed.push(r.id);
    } else if (p.kind === 'journal') {
      const cur = jn[p.key];
      if (cur ? (cur.u || 0) >= r.u : !r.data) continue;
      if (r.data) jn[p.key] = r.data as JEntry;
      else delete jn[p.key];
      changed.push(r.id);
    } else {
      const cur = snap.reviews[p.key];
      if (cur ? (cur.u || 0) >= r.u : !r.data) continue;
      if (r.data) snap.reviews[p.key] = r.data as Review;
      else delete snap.reviews[p.key];
      changed.push(r.id);
    }
  }
  return { snap, changed };
}
