/* A new person's very first open plays as one motion (components/first-open.tsx), and three places take part: the opening scene over
   everything (components/launch.tsx) holds the splash's picture, the setup (app/setup.tsx) comes up under it with no slide of its own and
   draws the same picture, and only then does the scene let go. This is what they tell each other.
   'due': the scene holds, and the setup is to open on the motion. 'up': the setup has drawn it. 'off': the usual (a place already kept in
   setup, someone signed in, the lock, a link to another page), where the scene fades and the setup slides up. */
import { useSyncExternalStore } from 'react';

export type FirstPhase = 'off' | 'due' | 'up';
let phase: FirstPhase = 'off';
const subs = new Set<() => void>();
export const firstPhase = () => phase;
export function setFirstPhase(p: FirstPhase) {
  if (p === phase) return;
  phase = p;
  subs.forEach((f) => f());
}
const sub = (f: () => void) => {
  subs.add(f);
  return () => void subs.delete(f);
};
export const useFirstPhase = () => useSyncExternalStore(sub, firstPhase, firstPhase);
