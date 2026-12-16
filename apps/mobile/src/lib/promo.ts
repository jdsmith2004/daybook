/* The free gift's window (core supporter.ts, Promo), as the sync server says it (GET /sync/promo, services/api promo.ts). The date
   is never in the app build, so the owner can move or end the gift with no new build (the owner, December 16, 2026). The last
   answer is kept on the phone, so the card shows offline once the app has heard it; with no answer ever, there is no card. A gift
   already claimed is the person's for good, whatever the server says later (core giftHeld never reads the window). */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { normPromo, promoHeld, setPromo } from '@daybook/core';
import { useSyncExternalStore } from 'react';

import { SYNC_URL } from './config';

const KEPT = 'daybook.promo';
const subs = new Set<() => void>();
let seq = 0;
const told = () => {
  seq++;
  subs.forEach((f) => f());
};
const take = (p: unknown) => {
  const before = JSON.stringify(promoHeld());
  setPromo(p);
  if (JSON.stringify(promoHeld()) !== before) told();
};

let loaded: Promise<void> | null = null;
/** the kept answer, read once when the app starts */
export function loadPromo(): Promise<void> {
  loaded ??= AsyncStorage.getItem(KEPT)
    .then((v) => take(v ? JSON.parse(v) : null))
    .catch(() => undefined);
  return loaded;
}

/** asks the server, each time the app opens; a failed ask keeps what was kept */
export async function fetchPromo(): Promise<void> {
  await loadPromo();
  if (!SYNC_URL) return;
  try {
    const r = await fetch(SYNC_URL + '/promo', { headers: { accept: 'application/json' } });
    if (!r.ok) return;
    const a = (await r.json()) as { until?: unknown; last?: unknown };
    /* no setting at all on the server: no gift, and none kept */
    const p = normPromo(a);
    take(p);
    if (p) await AsyncStorage.setItem(KEPT, JSON.stringify(p));
    else await AsyncStorage.removeItem(KEPT);
  } catch {
    /* offline: the kept answer stands */
  }
}

/** a number that changes when the answer does, for screens that show the gift */
export const usePromo = (): number =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => void subs.delete(f);
    },
    () => seq,
    () => seq,
  );
