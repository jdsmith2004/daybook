/* Setup in two minutes (WP10; the owner's decisions D4 and D14, November 12, 2026), with Duolingo as the model (the owner,
   November 12, 2026: "heavily use this for inspiration everywhere in the app for celebrations streaks onboarding lessons").

   A new person: what they are quitting (the flame says hello on it), how often, when it pulls hardest,
   thirty seconds of breathing (the first win, the way SOS starts), the promise ("You are here. This time is different."),
   who it is for, faith, tonight (the phone-down time, and on a phone the note an hour before), then they light their flame
   for the first time, with a swipe up, and pick a small first goal. Then the free account ask, with "Keep it on this phone".
   Counting starts tonight (core obBegin). Everything else arrives one part a day in the first week (core unlock.ts).

   As in a lesson (components/lesson-parts.tsx): one sky, one flame that glides from page to page and answers each pick in its
   bubble, one question a page with big answers low, a bar of dashes across the top. Every question can be skipped; setup
   itself cannot (closing it brings it back). Opened again from More ("Redo setup"), it asks the same questions and ends
   on the changes to keep; nothing changes until then. */
import {
  accountLater,
  fmtClock,
  fmtDate,
  FOR_MAX,
  gameCompute,
  igniteStartRow,
  isTime,
  keyOfDate,
  LEARN_FREE,
  NUDGE_WORDS,
  OB_REMIND,
  obFirstGoals,
  OB_PAGES,
  obBegin,
  obChanges,
  obGoal,
  obHabit,
  obForReasons,
  obPages,
  obPrefill,
  mithrasProfile,
  obPromise,
  OB_SLIP_AFTER,
  obReply,
  obSave,
  obSay,
  obTonightAt,
  obGrow,
  obYear,
  readBackup,
  restoreBackup,
  setFirstGoal,
  toRecords,
  type ObOpt,
  type RecordId,
  type SetupAnswers,
  addDays,
  type DayKey,
} from '@daybook/core';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Animated, Easing, PanResponder, Pressable, StyleSheet, Text, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';

import { Appear } from '@/components/appear';
import { SHORT, useFitRoom } from '@/components/fit';
import { FIRST_FLAME, FIRST_H, FirstOpen } from '@/components/first-open';
import { Ignition } from '@/components/ignite';
import { Bubble, FlameSlot } from '@/components/lesson-flame';
import { Answer, AnswerText, BESIDE, Prog, Question, Shell } from '@/components/lesson-parts';
import { Ghost, Next } from '@/components/lx';
import { Packed } from '@/components/packed';
import { Middle } from '@/components/scene';
import { useClock } from '@/components/shapes';
import { GrowHow, GrowPath, GrowStops, SlipDemo, useGrowWalk, YearMarks } from '@/components/setup-value';
import { TIP_ON } from '@/components/support';
import { UnlockSheet } from '@/components/unlocked';
import { useSos } from '@/lib/sos';
import { markTourDue } from '@/lib/tour';
import { mithrasHeld } from '@/lib/mithras';
import { GatherOver } from '@/components/reasons-gather';
import { BEAT_BREATH, ToolTimer, type BeatOf } from '@/components/tools/timer';
import { Icon, T } from '@/components/ui';
import { ClockWheels } from '@/components/when';
import { pickBackupText } from '@/lib/backup';
import { BACKUP_FILES } from '@/lib/backup-files';
import { sendEventsSoon, track } from '@/lib/events';
import { buzz } from '@/lib/feel';
import { firstPhase, setFirstPhase } from '@/lib/first-open';
import { lessonLook, PAPER_INK, type LookKind } from '@/lib/lesson-look';
import { NATIVE, useReducedMotion } from '@/lib/motion';
import { close } from '@/lib/nav';
import { setNotifyMem, setReminderPrefs, useReminderPrefs } from '@/lib/prefs';
import { countSetup } from '@/lib/pulse';
import { allowReminders, remindersOffered } from '@/lib/reminders';
import { setupKeep, setupStored, storeSetup, type SetupFlow } from '@/lib/setup-keep';
import { SAVE_FAILED, useStore } from '@/lib/store';
import { useSync } from '@/lib/sync';
import { font, MAX_WIDTH, nightInk, skies, useTheme } from '@/lib/theme';
import { restoredWords, WORDS } from '@/lib/words';

type Flow = SetupFlow;

export default function Setup() {
  const base = useTheme();
  const inset = useSafeAreaInsets();
  const scroll = useRef<ScrollViewInstance>(null);
  const fit = useFitRoom();
  /* the flame leaps when it answers a pick, and when it is lit */
  const [pulse, setPulse] = useState(0);
  /* the why page: the sample slip was tapped */
  const [slipTried, setSlipTried] = useState(false);
  const { snap, tk, replace, say, current, apply } = useStore();
  const sync = useSync();
  const st = snap.settings;
  const [f, setF] = useState<Flow>(() => {
    const redo = !!st;
    const k = setupKeep.flow;
    setupKeep.shut = false;
    /* a yes to the Mithras import before setup (app/import/mithras.tsx): the habit and how often come from Mithras, to change or keep.
       A setup already begun keeps its place and its own answers; Mithras fills only what it has not answered yet. */
    const mi = !redo && mithrasHeld.rows ? mithrasProfile(mithrasHeld.rows.profile) : {};
    if (k && k.redo === redo && !k.saved) return { ...k, a: { ...mi, ...k.a } };
    return { redo, i: 0, a: { ...mi, ...obPrefill(st) }, hg: null, keep: null, saved: false, changed: 0 };
  });
  /* opened straight onto this page (a Home Screen icon on the web): someone whose setup is done goes to Today instead */
  const [cold] = useState(() => !router.canGoBack());
  useEffect(() => {
    if (cold && st && !f.saved) router.replace('/');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const rem = useReminderPrefs();
  /* setup asked about reminders: Today's banner (components/notify-banner.tsx) waits until tomorrow, so nobody is asked twice in one day */
  const askedToday = () => setNotifyMem((m) => ({ ...m, quiet: tk }));
  const env = { notify: remindersOffered, account: !f.redo && sync.status.k === 'out', redo: f.redo };
  const until = useRef(0);
  /* when the setup page on screen appeared (for setup_page secs) */
  const pageSince = useRef(0);
  /** which way the last move went, so the next page comes in from that side */
  const dir = useRef<1 | -1 | 0>(0);
  const asking = useRef(false);
  const P = obPages(f.a, env);
  const i = Math.max(0, Math.min(P.length - 1, f.i));
  const pg = P[i];
  const a = f.a;
  const habit = obHabit(a, st);
  const voice = obSay(pg.id, f.redo, habit);
  /* the sky goes from night to dawn across setup; the lighting is on the violet night until the flame is lit */
  const [lit, setLit] = useState(false);
  const kind: LookKind = pg.k === 'account' ? 'sun' : 'sky';
  const p = P.length > 1 ? i / (P.length - 1) : 1;
  /* the goal stays under the night the flame was just lit in, as Duolingo's streak goal stays on its streak's screen */
  const look = pg.k === 'light' ? lessonLook('sky', 0.1, 'dark') : lessonLook(kind, p, base.scheme);
  const c = look.c;
  /* the flame grows a little as setup goes on */
  const want = (SHORT ? 190 : 230) + (SHORT ? 40 : 70) * p;
  const flameLevel = useMemo(() => (st ? Math.max(1, gameCompute(snap.days, st, snap.reviews, tk).level.n) : 1), [st, snap.days, snap.reviews, tk]);

  /* a log arrived some other way (a restored backup, a sign-in) while a new person was in setup: setup steps aside */
  useEffect(() => {
    if (!f.redo && !f.saved && st) {
      setupKeep.flow = null;
      storeSetup(null);
      close();
    }
  }, [f.redo, f.saved, st]);
  /* a new person's place is kept on the device as they go, and let go once the flame is lit */
  useEffect(() => {
    if (f.redo) return;
    let live = true;
    setupStored.then((v) => {
      if (live && v) setF((x) => (x.i === 0 && !Object.keys(x.a).length && !x.saved ? { ...v } : x));
    });
    return () => {
      live = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    setupKeep.flow = !f.saved ? { ...f, i } : null;
    if (!f.redo) storeSetup(f.saved ? null : f);
  }, [f, i]);
  /* the anonymous counts: how far a new person got (core pulse.ts) */
  useEffect(() => {
    if (f.redo) return;
    countSetup(
      OB_PAGES.findIndex((x) => x.id === pg.id),
      false,
    );
    /* how long the page before was open, so the report can say where people linger */
    const now = Date.now();
    track('setup_page', { page: pg.id, secs: pageSince.current ? Math.round((now - pageSince.current) / 1000) : undefined });
    pageSince.current = now;
    sendEventsSoon();
  }, [f.redo, pg.id]);

  /* a new person's first open: the splash, page 1 and the turn to the first question as one motion, over this page, which keeps everything
     and turns under it. It is gone once the question stands still (components/first-open.tsx) */
  const [first, setFirst] = useState(() => !f.redo && f.i === 0 && firstPhase() === 'due');
  const [under, setUnder] = useState(false);
  useEffect(() => () => setFirstPhase('off'), []);

  /* who it is for, drawn into the flame right after it is picked (components/reasons-gather.tsx): once for the same picks, so going Back
     and on again does not play it twice */
  const [gather, setGather] = useState<string[] | null>(null);
  const gathered = useRef('');

  const busy = () => Date.now() < until.current;
  const set = (patch: Partial<Flow>) => setF((x) => ({ ...x, ...patch }));
  const setA = (patch: SetupAnswers) => setF((x) => ({ ...x, a: { ...x.a, ...patch } }));
  const go = (d: number) => {
    setF((x) => {
      const PP = obPages(x.a, env);
      const to = Math.max(0, Math.min(PP.length - 1, x.i + d));
      if (to === x.i) return x;
      until.current = Date.now() + 260;
      dir.current = d > 0 ? 1 : -1;
      return { ...x, i: to };
    });
  };
  /* the end of a new person's setup: straight to Today, where the flame's first tour shows the page and ends on lesson 1, glowing
     (lib/tour.ts, components/tour.tsx). No sheet and no lesson first (the owner, November 13, 2026: "after onboarding take them
     home pls it shouldn't have them go into the lesson just take them home and it has the welcome walkthrough and then pushes
     them to do a lesson") */
  const { setMem } = useSos();
  const done = () => {
    if (busy()) return;
    setMem(markTourDue);
    finish();
  };
  /* SOS, unlocked: the person came back from the practice ride with Next (app/sos.tsx sets setupKeep.sos) */
  const [sosOpen, setSosOpen] = useState(false);
  useFocusEffect(
    useCallback(() => {
      if (!setupKeep.sos) return;
      setupKeep.sos = false;
      setF((x) => ({ ...x, a: { ...x.a, sosTried: true } }));
      setSosOpen(true);
    }, []),
  );
  /* the free account was made from the last page: when its sheet closes, setup is done and Today's tour follows, rather than landing
     back on the page before (the account page steps aside once signed in, so the person had to press Next a second time) */
  const askedAccount = useRef(false);
  if (pg.k === 'account') askedAccount.current = true;
  const signedIn = sync.status.k === 'on';
  useFocusEffect(
    useCallback(() => {
      if (askedAccount.current && signedIn && !f.redo && f.saved) done();
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [signedIn]),
  );
  const finish = () => {
    setupKeep.flow = null;
    storeSetup(null);
    close();
  };
  const exit = () => {
    setupKeep.flow = !f.saved ? { ...f, i } : null;
    if (!st) setupKeep.shut = true;
    close();
  };
  /* the flame is lit: the plan is saved (counting starts tonight), and setup is finished */
  const light = async () => {
    if (f.saved) return;
    setLit(true);
    setPulse((x) => x + 1);
    buzz('lit');
    set({ saved: true });
    setupKeep.flow = null;
    storeSetup(null);
    countSetup(
      OB_PAGES.findIndex((x) => x.id === 'light'),
      true,
    );
    track('setup_done', { page: 'light', secs: pageSince.current ? Math.round((Date.now() - pageSince.current) / 1000) : undefined });
    sendEventsSoon();
    await replace({ ...snap, settings: obBegin(a, tk) }, ['settings']);
  };
  const saveRedo = async () => {
    if (f.saved) return;
    const r = obSave(a, st, f.keep ?? obChanges(a, st, tk).map((x) => x.k), tk);
    buzz('lit');
    until.current = Date.now() + 500;
    setF((x) => ({ ...x, saved: true, changed: r.changed, i: Math.min(obPages(x.a, env).length - 1, x.i + 1) }));
    await replace({ ...snap, settings: r.st }, ['settings']);
  };
  const restore = async () => {
    try {
      const text = await pickBackupText();
      if (text == null) return;
      let b;
      try {
        b = readBackup(text);
      } catch {
        say(WORDS.notBackup);
        return;
      }
      const { snap: next, restored } = restoreBackup(current().snap, b);
      await replace(
        next,
        toRecords(next).map((r) => r.id as RecordId),
      );
      say(restoredWords(restored));
    } catch {
      say(SAVE_FAILED);
    }
  };

  const ans = (v: unknown) => (Array.isArray(v) ? v.length > 0 : v != null && v !== '');
  const nextBtn = (label: string, skip?: boolean) =>
    skip ? (
      /* the same big button on every page: Skip until there is an answer, then Next, in the same place (nothing jumps) */
      <View key="s" style={s.footOne}>
        <Next
          label={label}
          onPress={() => {
            if (busy()) return;
            if (!f.redo) track('setup_skip', { page: pg.id });
            go(1);
          }}
        />
      </View>
    ) : (
      <View key="n" style={s.footOne}>
        <Next label={label} onPress={() => !busy() && go(1)} off={false} />
      </View>
    );
  /* a one-tap answer moves on by itself (the owner, November 14, 2026: "when they press an option to just move forward instead of
     making them press next"): the pick shows, the flame leaps, and after a short beat the next page comes in. One move per tap: the
     beat holds every other tap, Back and Next, and a page still sliding in takes no tap (busy). Back returns with the pick shown,
     and tapping it again moves on again. */
  const leave = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (leave.current && clearTimeout(leave.current)), []);
  const answer = (key: string, v: string, ix: number) => {
    if (busy() || leave.current) return;
    if (a[key] !== v) setPulse((x) => x + 1);
    setA({ [key]: v });
    if (!f.redo) track('setup_pick', { page: pg.id, ix });
    buzz('tap');
    until.current = Date.now() + PICK_BEAT + 100;
    leave.current = setTimeout(() => {
      leave.current = null;
      go(1);
    }, PICK_BEAT);
  };

  /* each page starts at its top: a long page before it (the goal) can leave the card scrolled, and the next page's heading under the bar */
  useEffect(() => {
    scroll.current?.scrollTo({ y: 0, animated: false });
  }, [pg.id]);
  /* the grow page walks the flame through its stops, and the page's own flame takes each form */
  const grow = obGrow(a);
  const walk = useGrowWalk(grow.length, pg.k === 'grow');
  const growAt = pg.k === 'grow' ? walk.at : -1;
  useEffect(() => {
    if (growAt > 0) setPulse((x) => x + 1);
  }, [growAt]);

  /* someone who had Daybook before: the quiet links under the first page's button */
  const returning = (
    <>
      {sync.status.k !== 'off' && sync.status.k !== 'on' ? (
        <TextLink label={sync.status.k === 'busy' ? sync.status.what : 'I already have an account'} onPress={() => sync.signInNow({ why: 'in' })} />
      ) : null}
      {BACKUP_FILES ? <TextLink label="I have a backup file" onPress={restore} /> : null}
    </>
  );
  let body: ReactNode = null;
  let foot: ReactNode = null;
  switch (pg.k) {
    case 'hello': {
      if (f.redo) {
        const prev = st && st.onb;
        body = (
          <>
            {/* the owner, November 14, 2026: redoing setup is fine, "it should just like be more obvious what they're doing" */}
            <Head
              h="Change your setup answers."
              sub="These are your real answers: your goal, reasons and lessons follow them. How your days count stays as it is. You choose what to keep at the end."
            />
            <Talk text={voice} want={want} />
            {prev && prev.at ? (
              <T v="small" tone="muted" style={s.c}>
                Last time: {fmtDate(keyOfDate(new Date(prev.at)), { month: 'long', day: 'numeric', year: 'numeric' })}.
              </T>
            ) : null}
          </>
        );
        foot = nextBtn('Start');
      }
      break;
    }
    case 'how': {
      /* the first thing a new person sees: that it can end, the flame, big and alive, saying hello, and one button. It used to list the
         three ways Daybook helps, and most people who left Daybook left it there (stats, January 1, 2027): SOS is shown by using it
         three pages on, and the lessons and the mornings on the promise page and Today's tour */
      body = (
        <>
          <View style={s.head}>
            <T v="title" style={SHORT ? s.firstShort : s.first} accessibilityRole="header">
              {FIRST_H}
            </T>
          </View>
          <Talk text={voice} want={FIRST_FLAME} />
        </>
      );
      foot = (
        <View key="h" style={[s.footOne, { gap: 2 }]}>
          <Next label="Let us start" onPress={() => !busy() && go(1)} off={false} />
          {returning}
        </View>
      );
      break;
    }
    case 'sos': {
      /* the real SOS, a short practice ride: its swipes and moves, then Next brings the person back here, and SOS is unlocked */
      const tried = !!a.sosTried;
      body = (
        <>
          <Head h={tried ? 'SOS is yours now.' : 'This is SOS.'} />
          <Talk text={tried ? 'Next time an urge comes, you already know the way through.' : voice} want={want * 0.8} />
        </>
      );
      /* no Skip and no second button: the person presses SOS itself, low where it sits on Today, the way they will when an urge
         comes (the owner, November 13, 2026: "remove the skip button ... have them press the button like they would on the home screen") */
      const sos = (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="SOS. Try it now."
          onPress={() => {
            if (busy()) return;
            buzz('tap');
            router.push({ pathname: '/sos', params: { practice: '1', setup: '1' } });
          }}
          style={({ pressed }) => ({ alignItems: 'center', transform: [{ scale: pressed ? 0.95 : 1 }] })}>
          <SosButton />
        </Pressable>
      );
      foot = tried ? (
        nextBtn('Next')
      ) : (
        <View key="so" style={s.footOne}>
          {sos}
        </View>
      );
      break;
    }
    case 'tiles': {
      /* a question the flame answers, as in a lesson: the question at the top, the flame and what it says in the middle, the answers low */
      const key = pg.key!;
      const list = pg.list!;
      const at = list.findIndex((x) => x[0] === a[key]);
      body = (
        <Question
          h={pg.h!}
          head={<Head h={pg.h!} />}
          list={list.map((x) => x[1])}
          best={null}
          retry={false}
          pk={at >= 0 ? at : null}
          tried={[]}
          comments={list.map((x) => obReply(key, x[0]) || '')}
          first={voice || pg.sub}
          want={want}
          onPick={(j) => answer(key, list[j][0], j)}
        />
      );
      /* no Next: a tap moves on. Skip stays while nothing is picked, as a quiet link, since skipping a question is not what Back or the X do */
      foot = ans(a[key]) ? null : (
        <View key="s" style={s.footOne}>
          <Ghost
            label="Skip this question"
            onPress={() => {
              if (busy() || leave.current) return;
              if (!f.redo) track('setup_skip', { page: pg.id });
              go(1);
            }}
          />
        </View>
      );
      break;
    }
    case 'multi': {
      const key = pg.key!;
      const arr = (a[key] as string[]) || [];
      const max = pg.max || pg.list!.length;
      body = (
        <>
          <Head h={pg.h!} sub={pg.sub} />
          <Middle>{null}</Middle>
          <Say text={voice} />
          <Tiles
            list={pg.list!}
            cols={pg.cols || 2}
            cur={arr}
            onPick={(v) => {
              const k = arr.indexOf(v);
              if (k < 0 && arr.length >= max) return buzz('tick');
              setA({ [key]: k >= 0 ? arr.filter((x) => x !== v) : arr.concat(v) });
              if (k < 0) setPulse((x) => x + 1);
              buzz('tap');
            }}
          />
        </>
      );
      const mine = pg.id === 'for' && !f.redo ? obForReasons(a) : [];
      foot =
        mine.length && mine.join('\n') !== gathered.current ? (
          <View key="n" style={s.footOne}>
            <Next
              label="Next"
              onPress={() => {
                if (busy() || gather) return;
                gathered.current = mine.join('\n');
                setGather(mine);
              }}
            />
          </View>
        ) : (
          nextBtn(arr.length ? 'Next' : 'Skip', !arr.length)
        );
      break;
    }
    case 'need': {
      /* what it takes now: a year of marks at the person's own pace, then each one turning to flame, as the ones to take back */
      const yr = obYear(a)!;
      body = (
        <>
          <Head h={yr.h} />
          <Middle>
            <YearMarks n={yr.n} onBack={() => setPulse((x) => x + 1)} />
          </Middle>
          <Say text={voice} />
        </>
      );
      foot = nextBtn('Next');
      break;
    }
    case 'grow': {
      /* how the habit is unlearned (the owner, November 15, 2026: "this app rewires your brain ... we need to hype that up"): the
         flame takes the form a steady pace reaches at each stop and says what has changed by then, the path picture shows the old
         way fading and the new one wearing in, and one quiet line names the part of Daybook that does it */
      const at = Math.max(0, growAt);
      const g = grow[at];
      body = (
        <>
          <Head h="Your brain can unlearn this." />
          <Talk text={g.line} want={want * 0.78} />
          <View style={s.growPic}>
            <GrowPath at={at} n={grow.length} height={SHORT ? 104 : 150} />
            <GrowHow icon={g.how[0]} words={g.how[1]} />
          </View>
          <GrowStops a={a} at={at} onAt={walk.pick} />
        </>
      );
      /* Next walks the stops first, and leaves the page only from the last one */
      foot = walk.last ? (
        nextBtn('Next')
      ) : (
        <View key="n" style={s.footOne}>
          <Next
            label="Next"
            onPress={() => {
              buzz('tap');
              walk.step();
            }}
            off={false}
          />
        </View>
      );
      break;
    }
    case 'why': {
      /* why it holds: the person taps a slip and sees what stays (the owner, November 14, 2026: the chart was "mid"). A streak
         counter falls to zero; here the free days, the best run, the points and the level stay. Keeping track works (Harkin et al.,
         2016: 138 studies), said once, small. */
      body = (
        <>
          <Head h="A hard night will not take it from you." />
          <Talk text={slipTried ? OB_SLIP_AFTER : voice} want={want * 0.7} />
          <View style={s.rows}>
            <SlipDemo slipped={slipTried} />
            {slipTried ? (
              <Appear by={10} delay={900}>
                <T tone="muted" style={[s.p, s.c]}>
                  Your longest run, points and level stay too. In 138 studies, people who kept track reached their goals more often.
                </T>
              </Appear>
            ) : (
              <Answer
                sel={false}
                right={false}
                onPress={() => {
                  buzz('tap');
                  setSlipTried(true);
                }}
                label="Try a slip">
                <AnswerText right={false} center>
                  Try a slip
                </AnswerText>
              </Answer>
            )}
          </View>
        </>
      );
      /* the last page when there is no account to ask for (signed in already, or a build without accounts): Next goes home */
      foot = (
        <View key="w" style={s.footOne}>
          <Next label="Next" onPress={() => (i < P.length - 1 ? !busy() && go(1) : done())} off={false} />
        </View>
      );
      break;
    }
    case 'promise': {
      const pr = obPromise(a);
      body = (
        <>
          <Head h={pr.h} />
          <Talk text={pr.say} want={want * 0.8} />
          <View style={s.rows}>
            {pr.rows.map(([ic, t], j) => (
              <Appear key={ic} delay={350 + j * 450} by={12}>
                <View style={s.row}>
                  <View style={[s.rowIc, { backgroundColor: c.surface }]}>
                    <Icon name={ic} size={22} color={c.accentText} />
                  </View>
                  <T style={{ flex: 1 }}>{t}</T>
                </View>
              </Appear>
            ))}
          </View>
        </>
      );
      foot = nextBtn('This is my night');
      break;
    }
    case 'tonight': {
      /* the phone-down time on wheels like the phone's own clock, and the note an hour before it, pictured on a locked screen */
      const so = obTonightAt(a);
      const note = NUDGE_WORDS.wind(fmtClock(so));
      const keep = () => setA({ so });
      const yes = async () => {
        if (busy() || asking.current) return;
        keep();
        if (!remindersOffered) {
          buzz('save');
          return go(1);
        }
        asking.current = true;
        until.current = Date.now() + 1500;
        const ok = await allowReminders().catch(() => false);
        asking.current = false;
        until.current = 0;
        if (ok) {
          setReminderPrefs({ ...rem, wind: true });
          buzz('save');
        } else say(WORDS.notifyOff);
        askedToday();
        go(1);
      };
      body = (
        <>
          <Head h="Tonight is the first night." />
          <Middle>
            <View style={{ alignSelf: 'stretch', gap: 12 }}>
              <View style={[s.card, { backgroundColor: c.surface }]}>
                <T tone="muted">{habit === 'porn' ? 'Phone down at' : 'Wind down at'}</T>
                <Text style={[s.time, { color: c.ink }]}>{fmtClock(so)}</Text>
              </View>
              {remindersOffered ? (
                <View
                  style={[s.lock, { backgroundColor: skies.light.night[0] }]}
                  accessible
                  accessibilityLabel={'An hour before, a note will look like this: Daybook. ' + note.t + '. ' + note.b}>
                  <View style={[s.lockIc, { backgroundColor: c.accent }]}>
                    <Icon name="flame" size={16} color={c.accentInk} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.lockT, { color: nightInk.ink }]}>{note.t}</Text>
                    <Text style={[s.lockB, { color: nightInk.ink }]}>{note.b}</Text>
                  </View>
                </View>
              ) : null}
            </View>
          </Middle>
          <Say text={voice} />
          <ClockWheels {...hm(so)} step={5} onChange={(h, m) => setA({ so: clockOf(h, m) })} />
        </>
      );
      foot = (
        <View key="t" style={[s.footOne, { gap: 2 }]}>
          <Next label="Set tonight" onPress={yes} off={false} noIcon />
          {remindersOffered ? (
            <Ghost
              label="Set it without the note"
              onPress={() => {
                if (busy() || asking.current) return;
                keep();
                if (!f.redo) track('setup_skip', { page: pg.id });
                askedToday();
                go(1);
              }}
            />
          ) : null}
        </View>
      );
      break;
    }
    case 'remind': {
      /* every other habit's reminders ask (core OB_REMIND): the two notes that will come, pictured on a locked screen in the middle,
         the flame's word (in the habit's own words) above the button, Turn on reminders at the bottom */
      const lesson = NUDGE_WORDS.preview.am;
      const risk = NUDGE_WORDS.risk;
      const yes = async () => {
        if (busy() || asking.current) return;
        asking.current = true;
        until.current = Date.now() + 1500;
        const ok = await allowReminders().catch(() => false);
        asking.current = false;
        until.current = 0;
        if (ok) {
          /* the lesson note and the heads-up are on unless turned off (core NUDGE_DEFAULTS); turned on fresh, they start every day */
          setReminderPrefs({ ...rem, lesson: true, risk: true });
          buzz('save');
        } else say(WORDS.notifyOff);
        askedToday();
        go(1);
      };
      body = (
        <>
          <Head h={OB_REMIND.h} />
          <Middle>
            <View style={{ alignSelf: 'stretch', gap: 12 }}>
              {[lesson, risk].map((n) => (
                <View
                  key={n.t}
                  style={[s.lock, { backgroundColor: skies.light.night[0] }]}
                  accessible
                  accessibilityLabel={'A note will look like this: Daybook. ' + n.t + '. ' + n.b}>
                  <View style={[s.lockIc, { backgroundColor: c.accent }]}>
                    <Icon name="flame" size={16} color={c.accentInk} />
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={[s.lockT, { color: nightInk.ink }]}>{n.t}</Text>
                    <Text style={[s.lockB, { color: nightInk.ink }]}>{n.b}</Text>
                  </View>
                </View>
              ))}
            </View>
          </Middle>
          <Say text={voice} />
        </>
      );
      foot = (
        <View key="r" style={[s.footOne, { gap: 2 }]}>
          <Next label={OB_REMIND.yes} onPress={yes} off={false} noIcon />
          <Ghost
            label={OB_REMIND.skip}
            onPress={() => {
              if (busy() || asking.current) return;
              track('setup_skip', { page: pg.id });
              askedToday();
              go(1);
            }}
          />
        </View>
      );
      break;
    }
    case 'light': {
      body = (
        <FirstGoal
          tk={tk}
          opts={obFirstGoals(a)}
          goal={st?.fwGoal ?? null}
          onGoal={(n) => {
            if (st) apply({ st: setFirstGoal(st, n) });
            setPulse((x) => x + 1);
            buzz('tap');
          }}
        />
      );
      foot = st?.fwGoal ? (
        <Appear key="n" delay={200} style={s.footOne}>
          <Next label="Commit to my goal" noIcon onPress={() => (i < P.length - 1 ? go(1) : done())} />
        </Appear>
      ) : (
        <View key="n0" style={s.footOne}>
          <Next label="Commit to my goal" noIcon off onPress={() => {}} />
        </View>
      );
      break;
    }
    case 'account': {
      /* the flame was just lit: a free account keeps it. Staying on this phone is a quiet link that records the choice. */
      body = (
        <>
          <Head h="Keep what you build." />
          <Talk text={obSay('account')} want={want} />
          <View style={{ gap: 8 }}>
            {[
              'Every lesson open, not just the first ' + LEARN_FREE,
              'Your days kept safe if this phone is lost',
              'Free, and private to you. Nothing is shared or sold.',
              ...(TIP_ON ? ['With a tip, the same on every device'] : []),
            ].map((x) => (
              <View key={x} style={{ flexDirection: 'row', gap: 10, alignItems: 'flex-start' }}>
                <Icon name="check" size={18} color={c.mintText} />
                <T style={{ flex: 1 }}>{x}</T>
              </View>
            ))}
          </View>
        </>
      );
      foot = (
        <View key="f" style={[s.footOne, { gap: 2 }]}>
          <Next label="Make my free account" noIcon onPress={() => !busy() && sync.signInNow({ why: 'setup' })} off={false} />
          <TextLink
            label="Keep it on this phone"
            onPress={() => {
              if (busy()) return;
              /* a choice, kept: Today does not ask again for a week (accounts.ts) */
              if (st) apply(accountLater(st, tk));
              done();
            }}
          />
        </View>
      );
      break;
    }
    case 'review': {
      const ch = obChanges(a, st, tk);
      const keep = f.keep ?? ch.map((x) => x.k);
      body = !ch.length ? (
        <>
          <Head h="Your plan already matches." />
          <Talk text="Nothing in your answers changes your plan." want={want} />
        </>
      ) : (
        <>
          <Head h="Which changes do you want to keep?" />
          <Middle>{null}</Middle>
          <Say text={voice} />
          <View style={{ gap: 10, alignSelf: 'stretch' }}>
            {ch.map((x) => {
              const on = keep.indexOf(x.k) >= 0;
              return (
                <Answer key={x.k} sel={on} right={on} onPress={() => set({ keep: on ? keep.filter((k) => k !== x.k) : keep.concat(x.k) })}>
                  <View style={{ gap: 2 }}>
                    <AnswerText right={on}>{x.l}</AnswerText>
                    <Text style={[s.optSub, { color: on ? '#FFFFFF' : PAPER_INK }]}>
                      {x.from} → {x.k === 'goal' ? obGoal(a, st, tk).goal : x.to}
                    </Text>
                  </View>
                </Answer>
              );
            })}
          </View>
        </>
      );
      foot = (
        <View key="r" style={s.footOne}>
          <Next label={ch.length ? 'Save what is ticked' : 'Finish'} noIcon onPress={saveRedo} />
        </View>
      );
      break;
    }
    case 'done': {
      body = (
        <>
          <Head h={f.changed ? 'Saved. Your plan is up to date.' : 'All set.'} />
          <Talk text={f.changed ? 'Your changes are in My plan.' : 'Nothing in your plan changed.'} want={want} />
        </>
      );
      foot = (
        <View key="d" style={s.footOne}>
          <Next label="Done" noIcon onPress={() => !busy() && close()} />
        </View>
      );
      break;
    }
  }

  /* the first lighting is WP8's Ignition, the whole screen: from 0 to Day 1, with the coming week as its row. The plan is saved as
     the person goes on from it (counting starts tonight), and the goal step follows on this same page. */
  if (pg.k === 'light' && !f.saved)
    return (
      <Ignition
        level={1}
        from="0"
        to="1"
        unit="Tonight is night one"
        line="You lit me. Tonight is the first night, and I am with you for it."
        row={igniteStartRow(tk)}
        pop={0}
        button="Keep going"
        onDone={() => void light()}
        onClose={exit}
      />
    );
  const fin = f.saved && !f.redo;
  const opening = first ? (
    <View style={StyleSheet.absoluteFill}>
      <FirstOpen
        onUp={() => setFirstPhase('up')}
        onOpened={() => setUnder(true)}
        onTurn={go}
        onLanded={() => setFirst(false)}
        onPick={(j) => {
          const list = P.find((x) => x.id === 'habit')?.list;
          if (pg.id !== 'habit' || !list) return;
          setFirst(false);
          answer('habit', list[j][0], j);
        }}
        onSkip={() => {
          if (pg.id !== 'habit') return;
          setFirst(false);
          track('setup_skip', { page: 'habit' });
          go(1);
        }}
        onClose={exit}
        onSos={() => router.push('/sos')}
        links={returning}
      />
    </View>
  ) : null;
  const noBack = i === 0 || f.saved;
  const barLabel = fin ? 'Setup complete' : (f.redo ? 'Redo setup: ' : 'Set up Daybook: ') + 'page ' + (i + 1) + ' of ' + P.length;
  /* under the opening, the page is drawn once its motion is done (drawing it costs frames), and a screen reader hears only the opening */
  const veil = !!opening || !!gather;
  return (
    <View style={{ flex: 1 }}>
      {opening && !under ? null : (
        <View style={{ flex: 1 }} aria-hidden={veil} accessibilityElementsHidden={veil} importantForAccessibility={veil ? 'no-hide-descendants' : 'auto'}>
          <Shell
            look={look}
            level={pg.k === 'grow' ? grow[Math.max(0, growAt)].level : flameLevel}
            /* before it is lit, the flame is the ember on the lighting page, not the gliding flame */
            flameOn
            pulse={pulse}
            inset={inset}
            scroll={scroll}
            fit={fit}
            bodyKey={pg.id}
            dir={dir.current}
            prog={<Prog total={P.length} i={i} all={fin} look={look} label={barLabel} />}
            onBack={noBack ? undefined : () => !busy() && go(-1)}
            onClose={fin ? finish : exit}
            foot={foot}
            topRight={
              /* help is one tap away on every page; setup waits underneath, where it was left */
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="SOS. Help with an urge right now. No setup needed. Setup waits for you."
                onPress={() => router.push('/sos')}
                style={({ pressed }) => [s.sosPill, { backgroundColor: c.sos, opacity: pressed ? 0.85 : 1 }]}>
                <Icon name="life" size={17} color={c.sosInk} />
                <Text style={[s.sosPillT, { color: c.sosInk }]}>SOS</Text>
              </Pressable>
            }>
            {body}
          </Shell>
        </View>
      )}
      {opening}
      {gather ? <GatherOver reasons={gather} onNext={() => go(1)} onGone={() => setGather(null)} /> : null}
      {sosOpen ? (
        <UnlockSheet
          name="SOS"
          art={<SosButton small />}
          line="Always one tap away, at the bottom of Today. It works day or night, with no account."
          go={{
            label: 'Next',
            onPress: () => {
              setSosOpen(false);
              go(1);
            },
          }}
        />
      ) : null}
    </View>
  );
}

/* ---------- the SOS button as it sits on Today, for the SOS page and its unlock ---------- */
function SosButton({ small }: { small?: boolean }) {
  const c = useTheme();
  const d = small ? 64 : 112;
  return (
    <View
      accessible
      accessibilityLabel="The SOS button"
      style={[s.sosBtn, { width: d, height: d, borderRadius: d / 2, backgroundColor: '#FFFFFF', shadowColor: c.sos }]}>
      <Text style={[s.sosBtnT, { color: c.sos, fontSize: small ? 22 : 38, lineHeight: small ? 28 : 46 }]}>SOS</Text>
    </View>
  );
}

/* ---------- the first small goal, after the flame is lit (core setup.ts obFirstGoals: a close goal and a stretch, from how often it happens) ----------
   The lighting itself is WP8's Ignition (components/ignite.tsx), shown as the whole screen before this. Then the flame, big, asks
   for a first goal, and the person picks it: a close one or a stretch, never past a week before a clean week (CLAUDE.md). Picking is the
   commitment (Duolingo found an active choice, with nothing picked for you, holds better), so the button waits for it. */
const NIGHTS = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six'];
const goalName = (n: number) => (n >= 7 ? 'A free week' : NIGHTS[n] + ' free nights');
function FirstGoal({ goal, opts, onGoal, tk }: { goal: number | null; opts: [number, number]; onGoal: (n: number) => void; tk: DayKey }) {
  /* the morning the goal is kept: the person tells the last night of it that morning */
  const by = (n: number) => new Date(addDays(tk, n) + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'long' }) + ' morning';
  const [near, far] = opts;
  return (
    <>
      <Bubble
        text={
          goal
            ? goal >= 7
              ? 'A whole week. I will light up every morning you tell me.'
              : goal === near
                ? `${NIGHTS[goal]} nights. Then we go for a week.`
                : `${NIGHTS[goal]} nights is a stretch. I will light up every morning you tell me.`
            : 'Let us set your first goal. Small is how it starts.'
        }
      />
      <FlameSlot size={SHORT ? 240 : 330} min={SHORT ? 160 : 220} />
      <View style={{ gap: 10, alignSelf: 'stretch' }} accessibilityRole="radiogroup">
        {opts.map((n) => (
          <Answer key={n} sel={goal === n} right={goal === n} onPress={() => onGoal(n)} style={s.goalRow} label={n + ' free nights, kept by ' + by(n)}>
            <Text style={[s.goalN, { color: goal === n ? '#FFFFFF' : PAPER_INK }]}>{n}</Text>
            <View style={{ flex: 1 }}>
              <AnswerText right={goal === n}>{goalName(n)}</AnswerText>
              <Text style={[s.optSub, { color: goal === n ? '#FFFFFF' : PAPER_INK }]}>Kept by {by(n)}</Text>
            </View>
          </Answer>
        ))}
      </View>
    </>
  );
}

/* ---------- small pieces ---------- */
function Head({ h, sub }: { h: string; sub?: string }) {
  return (
    <View style={s.head}>
      <T v="title" style={SHORT ? s.titleShort : s.title26} accessibilityRole="header">
        {h}
      </T>
      {sub ? (
        <T tone="muted" style={s.p}>
          {sub}
        </T>
      ) : null}
    </View>
  );
}
/** the flame big in the open middle, saying something above it (or nothing) */
function Talk({ text, want }: { text: string | null; want: number }) {
  return (
    <>
      {text ? <Bubble text={text} /> : null}
      <FlameSlot size={want} min={SHORT ? 110 : 140} />
    </>
  );
}
/** the flame beside what it says, low on the page above the answers */
function Say({ text }: { text: string | null }) {
  return (
    <View style={[s.say, !text && { minHeight: BESIDE * 0.8 }]}>
      {text ? (
        <View style={{ marginRight: BESIDE - 8 }}>
          <Bubble text={text} tail="right" />
        </View>
      ) : null}
      <FlameSlot size={BESIDE * 1.9} min={0} side style={StyleSheet.absoluteFill} />
    </View>
  );
}
/** the answers of a question with more than one: paper. Two across (cols 2), the icon over the words, as an even grid; one across,
    pills the size of their words, packed into the fewest rows (Packed, as every chip list in the app), never one to a row
    (the owner, November 14, 2026: "the options should be grouped") */
function Tiles({ list, cols, cur, onPick }: { list: ObOpt[]; cols: number; cur: string[]; onPick: (v: string) => void }) {
  const two = cols === 2;
  const items = list.map((it) => {
    const sel = cur.indexOf(it[0]) >= 0;
    return (
      <Answer key={it[0]} sel={sel} right={sel} onPress={() => onPick(it[0])} style={two ? s.tall : s.pill} corner={two} label={String(it[1])}>
        {typeof it[2] === 'string' ? <Icon name={it[2]} size={two ? 24 : 20} color={sel ? '#FFFFFF' : PAPER_INK} /> : null}
        <AnswerText right={sel} center={two}>
          {it[1]}
        </AnswerText>
      </Answer>
    );
  });
  return two ? <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{items}</View> : <Packed gap={8}>{items}</Packed>;
}
function TextLink({ label, onPress }: { label: string; onPress: () => void }) {
  const c = useTheme();
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={{ minHeight: 44, justifyContent: 'center', alignSelf: 'center' }}>
      <Text style={{ fontFamily: font.bodySemi, fontSize: 15, color: c.accentText }}>{label}</Text>
    </Pressable>
  );
}

/** how long a one-tap answer shows picked before the next page comes in */
const PICK_BEAT = 320;
const hm = (x: string) => ({ h: Number(x.slice(0, 2)), m: Number(x.slice(3, 5)) });
const clockOf = (h: number, m: number) => String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
/** the widest a page gets, for the week row */
export const SETUP_W = MAX_WIDTH;

const s = StyleSheet.create({
  c: { textAlign: 'center' },
  footOne: { flex: 1 },
  growPic: { alignSelf: 'stretch', gap: 10, marginBottom: 14 },
  say: { alignSelf: 'stretch', justifyContent: 'center', minHeight: BESIDE },
  head: { gap: 8, alignSelf: 'stretch' },
  first: { fontSize: 34, lineHeight: 40 },
  firstShort: { fontSize: 28, lineHeight: 34 },
  title26: { fontSize: 28, lineHeight: 34 },
  titleShort: { fontSize: 22, lineHeight: 28 },
  p: { fontSize: SHORT ? 15 : 17, lineHeight: SHORT ? 21 : 24 },
  optSub: { fontFamily: font.body, fontSize: 13, lineHeight: 18 },
  pill: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingLeft: 14 },
  tall: { flexBasis: '46%', flexGrow: 1, alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: SHORT ? 72 : 84, paddingLeft: 8, paddingRight: 8 },
  rows: { alignSelf: 'stretch', gap: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  rowIc: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  card: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderRadius: 20, paddingVertical: 16, paddingHorizontal: 20 },
  time: { fontFamily: font.displayBold, fontSize: 28, lineHeight: 34, fontVariant: ['tabular-nums'] },
  lock: { flexDirection: 'row', alignItems: 'center', gap: 12, alignSelf: 'stretch', borderRadius: 20, paddingVertical: 12, paddingHorizontal: 16 },
  lockIc: { width: 32, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  lockT: { fontFamily: font.bodySemi, fontSize: 15, lineHeight: 20 },
  lockB: { fontFamily: font.body, fontSize: 15, lineHeight: 20 },
  sosPill: { height: 44, paddingHorizontal: 16, borderRadius: 22, flexDirection: 'row', alignItems: 'center', gap: 6 },
  sosPillT: { fontFamily: font.bodySemi, fontSize: 15, lineHeight: 20 },
  emberWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 24, minHeight: 320 },
  ember: { alignItems: 'center', justifyContent: 'center', padding: 24 },
  coal: { position: 'absolute', left: 62, top: 120 },
  hint: { fontFamily: font.bodySemi, fontSize: 17, lineHeight: 22 },
  big: { fontFamily: font.displayBold, fontSize: SHORT ? 64 : 84, lineHeight: SHORT ? 70 : 92, fontVariant: ['tabular-nums'] },
  week: { flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', paddingHorizontal: 8 },
  dot: { width: 28, height: 28, borderRadius: 14, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  goalRow: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 12 },
  sosBtn: { alignItems: 'center', justifyContent: 'center', shadowOpacity: 0.45, shadowRadius: 18, shadowOffset: { width: 0, height: 4 } },
  sosBtnT: { fontFamily: font.displayBold },
  goalN: { fontFamily: font.displayBold, fontSize: 34, lineHeight: 40 },
});
