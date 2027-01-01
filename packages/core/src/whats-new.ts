/* What's new (the owner, November 2, 2026): after an update, one page says briefly what was added. It opens once, on the
   first open of the new version where nothing else should come first, and it is kept as the last version seen on this
   device (never synced). Never for someone who just installed (they meet it all in setup), never before or during setup,
   never in the hours after an SOS or on the day of a slip, never on the day the person came back, and never on top of
   another full-screen moment. Several versions skipped: only what is new since the last one seen, newest first, three at
   most. A store build with no entry here is recorded quietly. Before each store build, the entry for its version is
   written here (docs/launch.md). Checked by test/whats-new.test.ts. */
import { eventsOf, logicalKey } from './legacy/core.js';
import { tipQuiet } from './support';
import type { Days, Settings } from './types';

/** the picture beside an item: the flame by default, or a small drawing of the part it is about */
export type NewArt = 'flame' | 'chart' | 'tabs' | 'week' | 'plan' | 'when';

export interface NewItem {
  t: string;
  line: string;
  art?: NewArt;
  /** only on an iPhone (the glass tab bar is Apple's own; Android and the web draw their own bar) */
  ios?: boolean;
  /** only for someone who can claim the free gift right now: it ends, and a later build still carries the words */
  gift?: boolean;
}

/** newest version first. Each version names what people would notice most, in the order the page shows them: the first three show,
    and the rest stand in when one is not for this phone. The first entry speaks to people coming from 1.2.1, the version
    live before it, so it leads with what 1.3.0 changed (the owner, November 2, 2026). */
export const WHATS_NEW: { v: string; items: NewItem[] }[] = [
  {
    /* 1.3.7 (December 5, 2026): the free lifetime gift, for a limited time (core supporter.ts Gift). No date: the window is the
       server's setting and can move, and these words ship in the build (the owner, December 16, 2026) */
    v: '1.3.7',
    items: [
      {
        t: 'A gift, for a limited time',
        line: 'Become a lifetime supporter for free: sync, a safe copy of your log and your whole pattern, yours for good. Claim it on Today.',
        art: 'flame',
        gift: true,
      },
    ],
  },
  {
    /* 1.3.6 (December 4, 2026): a calmer Today with its lower half redrawn, a lesson's deed written into the journal, and Listen
       playing on from card to card. Also in it: Welcome back as a light card, the length ask on every lesson, "I already do this" */
    v: '1.3.6',
    items: [
      {
        t: 'A calmer Today',
        line: 'Fewer pop-ups and the same order every day. Who you are becoming now sits in the light of your flame.',
        art: 'flame',
      },
      {
        t: 'Write your deed',
        line: 'When a lesson asks for words, write them under the deed. They are saved straight into your journal.',
        art: 'plan',
      },
      {
        t: 'Listen to a whole lesson',
        line: 'Listen now plays on from card to card in the same calm voice, so you can put the phone down and hear it all.',
        art: 'flame',
      },
    ],
  },
  {
    /* 1.3.5 (November 15, 2026): the new breathing in SOS, Friends (beta), and the flame waking up */
    v: '1.3.5',
    items: [
      {
        t: 'A new way to breathe',
        line: 'SOS breathes with you through a living figure, with four patterns to pick from, and puts the tools that help most first.',
        art: 'plan',
      },
      {
        t: 'Friends, in beta',
        line: 'Add a friend with a code and keep each other going: a streak of days you both show up, and a spark for their next lesson.',
        art: 'flame',
      },
      {
        t: 'Your flame wakes up',
        line: 'Opening Daybook, your flame wakes and flies to Today. Tap it there and it blinks and hops.',
        art: 'flame',
      },
    ],
  },
  {
    /* 1.3.4 (November 13, 2026): the journal's Insights. The Mithras import stays out of it by the owner's choice: it is for people
       coming from Mithras, who reach it by Mithras's link, not news for everyone. 1.3.3 never went live (Apple turned it down for the
       listing), so people updating from 1.3.1 see this first and then 1.3.3's news. */
    v: '1.3.4',
    items: [
      {
        t: 'Insights for your journal',
        line: 'Tap the chart at the top of your journal: your entries, the days you wrote, and the feelings you name most.',
        art: 'chart',
      },
    ],
  },
  {
    /* the quiet notice for people who had Daybook before what it learns (the owner, November 9, 2026: "as unobtrusively as
       possible"); the next build's other news goes above it */
    v: '1.3.3',
    items: [
      /* the true record (truth.ts, the owner's D1, November 12, 2026): said once, plainly */
      {
        t: 'A night counts when you say so',
        line: 'From today a night counts as free when you say so. Everything you earned stays.',
        art: 'week',
      },
      {
        t: 'Your flame on your Home Screen',
        line: 'Add the Daybook widget and your flame burns there as it does in the app, even while Daybook stays closed.',
        art: 'flame',
        ios: true,
      },
      {
        t: 'Walk it through',
        line: 'Thinking about a slip? A short walk takes you through the pull, step by step, until it is quieter.',
        art: 'plan',
      },
      {
        t: 'Helping Daybook get better',
        line: 'Daybook now learns how the app is used, anonymously. Never your journal, notes or words. Settings, Anonymous data, turns it off.',
        art: 'chart',
      },
      {
        t: 'Your sleep beside your days',
        line: 'Let Daybook read your sleep from Apple Health, and Pattern shows how your nights and your hard days line up.',
        art: 'when',
        ios: true,
      },
    ],
  },
  {
    v: '1.3.2',
    items: [
      {
        t: 'Breathe with your eyes closed',
        line: 'The phone taps softly as you breathe in, stays still on a hold, and fades as you breathe out.',
        art: 'flame',
      },
      { t: 'Your weeks, as one line', line: 'Each week is a dot for its no-slip days, and every week opens to show its days.', art: 'week' },
      { t: 'How your days felt, clearer', line: 'The feelings chart starts at your first answer and holds steady when answers are few.', art: 'chart' },
    ],
  },
  {
    v: '1.3.1',
    items: [
      { t: 'Today, built around your flame', line: 'Your flame is bigger, in a clear sky, with your next step right under it.', art: 'flame' },
      { t: 'New charts on Pattern', line: 'One big card at a time: how you are doing, how your days felt, and what helps you.', art: 'chart' },
      {
        t: 'A glass bar at the bottom',
        line: 'The tabs sit on glass now, the way the iPhone draws its own, with SOS in its own circle.',
        art: 'tabs',
        ios: true,
      },
      {
        t: 'A Sunday review that reads your week',
        line: 'It says how your week really went, in plain numbers, and gives one step for next week.',
        art: 'week',
      },
      { t: 'Your plan for next time, in your words', line: 'After a slip, Rekindle ends on your own sentence, and the flame reminds you of it.', art: 'plan' },
    ],
  },
];

/** the version before this page existed: a person with a log and no version kept has updated from it */
export const NEW_BASE = '1.3.0';
/** the most a page says, however many versions were skipped */
export const NEW_MAX = 3;

/** compares two versions like 1.3.0 and 1.10.2, part by part */
export function verCmp(a: string, b: string): number {
  const pa = a.split('.').map((x) => parseInt(x, 10) || 0);
  const pb = b.split('.').map((x) => parseInt(x, 10) || 0);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d) return d < 0 ? -1 : 1;
  }
  return 0;
}

/** what was added after `seen`, up to and including `now`: the newest version first, NEW_MAX items at most */
export function newSince(seen: string, now: string, list = WHATS_NEW, ios = true, gift = false): NewItem[] {
  return [...list]
    .filter((e) => verCmp(e.v, seen) > 0 && verCmp(e.v, now) <= 0)
    .sort((a, b) => verCmp(b.v, a.v))
    .flatMap((e) => e.items)
    .filter((x) => (ios || !x.ios) && (gift || !x.gift))
    .slice(0, NEW_MAX);
}

export interface NewNear {
  /** the settings, or null before setup is finished */
  st: Settings | null;
  days: Days;
  now: number;
  /** when SOS was last opened (core urLastAt), or null */
  sos: number | null;
  /** the person came back today after days away */
  back: boolean;
  /** something else is on the screen or about to open: a page, a sheet, a celebration, Welcome back, graduation */
  busy: boolean;
  /** an iPhone (or iPad), where the items marked ios belong */
  ios?: boolean;
  /** the free gift is on and this person can claim it (core giftClaimable) */
  gift?: boolean;
}

/** what to do on this open: `keep` records the version with nothing shown, `show` opens the page (and records the version
    once it is open), `wait` leaves it for a later open, and `none` has nothing to do */
export type NewStep = { k: 'none' } | { k: 'keep' } | { k: 'wait' } | { k: 'show'; items: NewItem[] };

export function whatsNew(seen: string | null, now: string, near: NewNear, list = WHATS_NEW): NewStep {
  if (!now) return { k: 'none' };
  /* a new install, or setup not finished yet: everything is new, and setup shows it, so this version counts as seen */
  if (!near.st) return seen === now ? { k: 'none' } : { k: 'keep' };
  const from = seen ?? NEW_BASE;
  if (verCmp(from, now) >= 0) return seen === now ? { k: 'none' } : { k: 'keep' };
  const items = newSince(from, now, list, near.ios ?? true, near.gift ?? false);
  if (!items.length) return { k: 'keep' };
  if (near.busy || near.back || newQuiet(near.days, near.st, near.now, near.sos)) return { k: 'wait' };
  return { k: 'show', items };
}

/** the hours after an SOS or a slip (core tipQuiet), and the rest of a day with a slip in it */
function newQuiet(days: Days, st: Settings, now: number, sos: number | null): boolean {
  if (tipQuiet(days, st, { now, sos })) return true;
  return eventsOf(days, logicalKey(now, st.rollover)).some((e) => e.outcome === 'slipped');
}
