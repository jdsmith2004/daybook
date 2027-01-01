/* A new person's first open, as one unbroken motion (live since January 1, 2027: it lies over the setup's own first two pages,
   app/setup.tsx, and is gone once the first question stands still; /celebrations plays it alone). The owner sent a login screen where nothing ever cuts: "Could you
   make me an animation this smooth for the app?" What makes it so is not its look but that everything belongs to one move, the parts
   overlap, and what two screens share travels between them. In Daybook's own night:
   1. the splash, the flame asleep (the same drawing, so there is no seam), comes alive and opens its eyes;
   2. the night flows up from under it, one long wave behind another, while the flame goes to its place on the first page and the
      page's words ride in on the last wave;
   3. "Let us start": the night turns the corner. The waves pass from the right, the flame walks over to the answers, the old words
      leave with the wave and the question comes in behind it. The top line never moves. Back runs it the other way.
   Everything reads one of two clocks in ms, `t` for the opening and `q` for the page turn, so nothing can drift apart, a tap can
   hurry it, and Back is the same motion in reverse. Only transforms and opacity move. Reduce Motion: the page fades in, and the
   pages cross-fade. It keeps nothing: the setup under it turns with it, and every answer and link is the setup's own. */
import { LAUNCH_BG, LAUNCH_LEVEL, LAUNCH_W, launchFlameSvg, OB_HABIT, obPages, obReply, obSay } from '@daybook/core';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import Reanimated, { cancelAnimation, Easing, useAnimatedStyle, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Defs, LinearGradient as SvgGradient, Path, Stop, SvgXml } from 'react-native-svg';

import { BigFlame } from '@/components/big-flame';
import { SHORT } from '@/components/fit';
import { Bubble } from '@/components/lesson-flame';
import { Answer, AnswerText, BESIDE, Prog } from '@/components/lesson-parts';
import { Ghost, Next } from '@/components/lx';
import { Text } from '@/components/text';
import { Icon, T } from '@/components/ui';
import { buzz } from '@/lib/feel';
import { lessonLook, type Look } from '@/lib/lesson-look';
import { useReducedMotion } from '@/lib/motion';
import { font, PaletteOverride, useTheme } from '@/lib/theme';

/* the opening, in ms */
const ALIVE = 240;
const WAKE = 400;
const FLOW = 640;
const WAVE_MS = 1080;
const READY = FLOW + 860;
const END = FLOW + 1660;
/* the page turn, in ms */
const TURN = 1060;

/** away from rest gently, through the middle quickly, and a long settle */
const GO = Easing.bezierFn(0.5, 0, 0.12, 1);
/** arriving: most of the way at once, then settling */
const IN = Easing.bezierFn(0.16, 1, 0.3, 1);
/** 0 to 1 as clock v passes from `at` to `at + ms` */
const part = (v: number, at: number, ms: number) => {
  'worklet';
  return Math.max(0, Math.min(1, (v - at) / ms));
};

const STILL = launchFlameSvg();

const STARS: [number, number, number][] = [
  [6, 7, 2],
  [18, 16, 3],
  [31, 5, 2],
  [44, 12, 2],
  [62, 4, 3],
  [74, 15, 2],
  [91, 8, 3],
  [84, 26, 2],
  [10, 30, 2],
  [52, 24, 2],
  [93, 40, 2],
  [24, 44, 3],
  [70, 38, 2],
  [5, 55, 2],
  [88, 60, 2],
];

type Spot = { x: number; y: number; size: number };

/** page 1's words, here and in the setup's own first page under it */
export const FIRST_H = 'You can be free of this.';
/** how big the flame wants to stand on page 1 */
export const FIRST_FLAME = SHORT ? 320 : 440;

export function FirstOpen({
  onUp,
  onOpened,
  onTurn,
  onLanded,
  onPick,
  onSkip,
  onClose,
  onSos,
  links,
}: {
  /** its first picture, the splash's own, is drawn */
  onUp?: () => void;
  /** page 1 stands still: the setup can be drawn under it */
  onOpened?: () => void;
  /** the page turns: 1 to the question, -1 back */
  onTurn?: (d: 1 | -1) => void;
  /** the question stands still, just as the setup under it draws it */
  onLanded?: () => void;
  /** an answer, by its place, pressed before that */
  onPick: (j: number) => void;
  onSkip: () => void;
  onClose: () => void;
  onSos?: () => void;
  /** the quiet links under "Let us start": sign in, a backup file */
  links?: ReactNode;
}) {
  const { width: w, height: h } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  const base = useTheme();
  const still = useReducedMotion();
  const pages = useMemo(() => obPages({}, { notify: true, account: true, redo: false }).length, []);
  const one = lessonLook('sky', 0, base.scheme);
  const two = lessonLook('sky', 1 / (pages - 1), base.scheme);

  const t = useSharedValue(0);
  const q = useSharedValue(0);
  const [page, setPage] = useState<0 | 1>(0);
  const [asleep, setAsleep] = useState(true);
  const [pulse, setPulse] = useState(0);
  const [ready, setReady] = useState(false);
  /* the splash's own flame is let go once the person's has taken its place */
  const [opened, setOpened] = useState(false);

  /* the column every setup page sits in, and where the area under the top line begins */
  const col = Math.min(w - 32, 520);
  const left = (w - col) / 2;
  const top = inset.top + 8 + 44 + 8 + (SHORT ? 8 : 16);
  const foot = inset.bottom + 12;

  /* where the flame stands on each page: the room the words leave it, measured */
  const [room1, setRoom1] = useState<{ y: number; h: number } | null>(null);
  const [room2, setRoom2] = useState<{ y: number; h: number } | null>(null);
  const [tall, setTall] = useState(0);
  const said = room2 ? Math.max(0, (room2.h - (tall + BESIDE - 12)) / 2) : 0;
  const a: Spot = room1 ? { x: w / 2, y: top + room1.y + room1.h / 2, size: Math.min(FIRST_FLAME, room1.h * 1.9) } : { x: w / 2, y: h / 2, size: 200 };
  const b: Spot = room2
    ? { x: left + col - BESIDE / 2, y: top + room2.y + Math.min(said + tall - 12, Math.max(0, room2.h - BESIDE)) + BESIDE / 2, size: BESIDE * 1.9 }
    : a;
  const placed = !!room1 && !!room2 && tall > 0;

  const settled = () => {
    setOpened(true);
    onOpened?.();
  };
  /* the opening begins once the page knows where its flame goes */
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => {
    if (!placed) return;
    requestAnimationFrame(() => requestAnimationFrame(() => onUp?.()));
    const at = (ms: number, f: () => void) => timers.current.push(setTimeout(f, ms));
    if (still) {
      setAsleep(false);
      t.value = withTiming(END, { duration: 360 });
      at(360, () => {
        setReady(true);
        settled();
      });
    } else {
      t.value = withTiming(END, { duration: END, easing: Easing.linear });
      at(WAKE, () => {
        setAsleep(false);
        setPulse((x) => x + 1);
        buzz('tick');
      });
      at(READY, () => setReady(true));
      at(END, settled);
    }
    return () => {
      timers.current.forEach(clearTimeout);
      timers.current = [];
    };
  }, [placed, still]); // eslint-disable-line react-hooks/exhaustive-deps

  /* a tap brings the first page in at once */
  const hurry = () => {
    if (ready || !placed) return;
    timers.current.forEach(clearTimeout);
    timers.current = [];
    cancelAnimation(t);
    t.value = withTiming(END, { duration: 320, easing: Easing.out(Easing.quad) });
    setAsleep(false);
    setReady(true);
    timers.current.push(setTimeout(settled, 340));
  };
  const landing = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => void (landing.current && clearTimeout(landing.current)), []);
  const turn = (to: 0 | 1) => {
    if (!ready || to === page) return;
    /* pressed before the last words have settled: they finish on their way out */
    if (!opened) {
      timers.current.forEach(clearTimeout);
      t.value = withTiming(END, { duration: 200 });
      settled();
    }
    buzz('tap');
    setPage(to);
    onTurn?.(to ? 1 : -1);
    if (landing.current) clearTimeout(landing.current);
    landing.current = to && onLanded ? setTimeout(onLanded, (still ? 260 : TURN) + 60) : null;
    q.value = withTiming(to ? TURN : 0, { duration: still ? 260 : TURN, easing: Easing.linear });
  };

  const flame = useAnimatedStyle(() => {
    const e = still ? 1 : GO(part(t.value, FLOW - 40, 1060));
    /* it sets off a moment before the words go, and is there before the last answer */
    const f = still ? Math.round(q.value / TURN) : GO(part(q.value, 40, 860));
    const x = w / 2 + (a.x - w / 2) * e + (b.x - a.x) * f;
    const y = h / 2 + (a.y - h / 2) * e + (b.y - a.y) * f;
    const size = LAUNCH_W + (a.size - LAUNCH_W) * e + (b.size - a.size) * f;
    /* one frame at a time under Reduce Motion: it goes out and comes back in its new place */
    const o = still ? Math.min(1, t.value / END) * Math.abs(1 - (2 * q.value) / TURN) : 1;
    return { opacity: o, transform: [{ translateX: x - LAUNCH_W / 2 }, { translateY: y - LAUNCH_W / 2 }, { scale: size / LAUNCH_W }] };
  });
  const stillO = useAnimatedStyle(() => ({ opacity: 1 - part(t.value, ALIVE + 40, 160) }));
  const brandO = useAnimatedStyle(() => ({ opacity: part(t.value, ALIVE, 160) * (1 - part(t.value, FLOW + 300, 150)) }));
  const ownO = useAnimatedStyle(() => ({ opacity: part(t.value, FLOW + 160, 140) }));

  const c = one.c;
  return (
    <PaletteOverride.Provider value={c}>
      <View style={s.page}>
        <StatusBar style="light" />
        {/* the night, wave behind wave. The last one is the first page's own sky */}
        <Wave clock={t} at={FLOW} w={w} h={h} color="#2E2580" still={still} />
        <Wave clock={t} at={FLOW + 90} w={w} h={h} color="#5B3F9C" still={still} />
        <Wave clock={t} at={FLOW + 170} w={w} h={h} color="#3D2F8F" still={still} />
        <Wave clock={t} at={FLOW + 250} w={w} h={h} color={one.colors[0]} look={one} still={still} />
        {/* the page turn: the same waves, from the right */}
        <Wave clock={q} at={0} w={w} h={h} color="#4A3393" side still={still} />
        <Wave clock={q} at={80} w={w} h={h} color="#5B3F9C" side still={still} />
        <Wave clock={q} at={150} w={w} h={h} color={two.colors[0]} look={two} side still={still} />
        <Hills look={one} t={t} q={q} w={w} still={still} />

        <Reanimated.View pointerEvents="none" style={[s.flame, flame]}>
          {/* the person's own flame is whole behind the splash's before that one fades, so the fire is never see-through */}
          <Reanimated.View style={[StyleSheet.absoluteFill, ownO]}>
            <BigFlame level={1} size={LAUNCH_W} noLand label="Your flame" />
          </Reanimated.View>
          {opened ? null : (
            <>
              <Reanimated.View style={[StyleSheet.absoluteFill, stillO]}>
                <SvgXml xml={STILL} width={LAUNCH_W} height={LAUNCH_W} />
              </Reanimated.View>
              <Reanimated.View style={[StyleSheet.absoluteFill, brandO]}>
                <BigFlame level={LAUNCH_LEVEL} size={LAUNCH_W} noLand asleep={asleep} pulse={pulse} smoke="#6B6577" label="Daybook is opening" />
              </Reanimated.View>
            </>
          )}
        </Reanimated.View>

        {/* a tap anywhere while it opens */}
        {ready ? null : <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={hurry} />}

        {/* the first page */}
        <View pointerEvents={ready && page === 0 ? 'box-none' : 'none'} {...hide(page !== 0)} style={[s.col, { left, width: col, top, bottom: foot }]}>
          <Ride t={t} q={q} at={FLOW + 500} gone={0} still={still}>
            <T v="title" style={SHORT ? s.firstShort : s.first} accessibilityRole="header">
              {FIRST_H}
            </T>
          </Ride>
          <Ride t={t} q={q} at={FLOW + 580} gone={50} still={still}>
            <Bubble text={obSay('how') || ''} />
          </Ride>
          <View style={s.room} onLayout={(e) => setRoom1({ y: e.nativeEvent.layout.y, h: e.nativeEvent.layout.height })} />
          <Ride t={t} q={q} at={FLOW + 660} gone={120} still={still}>
            <View style={{ gap: 2 }}>
              <Next label="Let us start" onPress={() => turn(1)} off={false} />
              {links}
            </View>
          </Ride>
        </View>

        {/* the second page */}
        <View pointerEvents={page === 1 ? 'box-none' : 'none'} {...hide(page !== 1)} style={[s.col, { left, width: col, top, bottom: foot }]}>
          <Ride q={q} at={330} still={still}>
            <T v="title" style={SHORT ? s.titleShort : s.title} accessibilityRole="header">
              What are you quitting?
            </T>
          </Ride>
          <View style={s.room} onLayout={(e) => setRoom2({ y: e.nativeEvent.layout.y, h: e.nativeEvent.layout.height })}>
            {/* the room is as tall as the longest thing the flame can say to an answer, as on the page under it (Question), so nothing moves */}
            {OB_HABIT.map((x) => (
              <View
                key={x[0]}
                style={[s.ghost, { width: col - BESIDE + 8 }]}
                onLayout={(e) => {
                  const y = e.nativeEvent.layout.height;
                  setTall((v) => Math.max(v, y));
                }}
                pointerEvents="none"
                {...hide(true)}>
                <Bubble text={obReply('habit', x[0]) || ''} tail="right" />
              </View>
            ))}
            <View style={{ position: 'absolute', left: 0, top: said, width: col - BESIDE + 8 }}>
              <Ride q={q} at={400} still={still}>
                <Bubble text={obSay('habit') || ''} tail="right" />
              </Ride>
            </View>
          </View>
          <View style={{ gap: 8, paddingTop: 10, marginBottom: 4 }}>
            {OB_HABIT.map((x, i) => (
              <Ride key={x[0]} q={q} at={440 + i * 55} still={still}>
                <Answer sel={false} right={false} onPress={() => onPick(i)}>
                  <AnswerText right={false}>{x[1]}</AnswerText>
                </Answer>
              </Ride>
            ))}
          </View>
          <Ride q={q} at={640} still={still}>
            <Ghost label="Skip this question" onPress={onSkip} />
          </Ride>
        </View>

        {/* the top line: shared by both pages, so it stays */}
        <TopLine
          t={t}
          q={q}
          one={one}
          two={two}
          pages={pages}
          page={page}
          left={left}
          col={col}
          y={inset.top + 8}
          still={still}
          onBack={() => turn(0)}
          onClose={onClose}
          onSos={onSos}
          on={ready}
        />
      </View>
    </PaletteOverride.Provider>
  );
}

const hide = (off: boolean) => ({
  'aria-hidden': off,
  accessibilityElementsHidden: off,
  importantForAccessibility: off ? ('no-hide-descendants' as const) : ('auto' as const),
});

/** one long wave of night. It comes from below (or from the right, `side`) and goes on until it covers the screen. The last of a run
    carries the sky of the page it brings (`look`): its gradient and its stars. */
function Wave({
  clock,
  at,
  w,
  h,
  color,
  look,
  side,
  still,
}: {
  clock: SharedValue<number>;
  at: number;
  w: number;
  h: number;
  color: string;
  look?: Look;
  side?: boolean;
  still: boolean;
}) {
  /* how deep the crest is: a long slope across the whole edge, not a ripple */
  const crest = Math.round(side ? w * 0.7 : h * 0.36);
  const ms = side ? TURN - 170 : WAVE_MS;
  const go = useAnimatedStyle(() => {
    if (still) return { opacity: look ? part(clock.value, 0, side ? TURN : END) : 0, transform: [{ translateX: 0 }, { translateY: 0 }] };
    const p = part(clock.value, at, ms);
    const e = 1 - GO(p);
    return {
      opacity: p > 0 ? 1 : 0,
      transform: side ? [{ translateX: (w + crest) * e }, { translateY: 0 }] : [{ translateX: 0 }, { translateY: (h + crest) * e }],
    };
  });
  return (
    <Reanimated.View pointerEvents="none" style={[StyleSheet.absoluteFill, go]}>
      {side ? (
        <Svg width={crest + 1} height={h} viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', left: -crest, top: 0 }}>
          {/* the crest runs the height of the screen, so it carries the sky's own gradient: a flat one showed where the two met */}
          {look ? (
            <Defs>
              <SvgGradient id="firstOpenCrest" x1="0" y1="0" x2="0" y2="100" gradientUnits="userSpaceOnUse">
                {look.colors.map((k, i) => (
                  <Stop key={i} offset={look.at[i]} stopColor={k} />
                ))}
              </SvgGradient>
            </Defs>
          ) : null}
          <Path d="M100 0H72C58 22 78 40 52 60S14 84 0 100H100Z" fill={look ? 'url(#firstOpenCrest)' : color} />
        </Svg>
      ) : (
        <Svg width={w} height={crest + 1} viewBox="0 0 100 100" preserveAspectRatio="none" style={{ position: 'absolute', left: 0, top: -crest }}>
          <Path d="M0 100V6C20 -6 34 22 52 40S82 58 100 92V100Z" fill={color} />
        </Svg>
      )}
      {look ? (
        <>
          <LinearGradient colors={look.colors as [string, string]} locations={look.at as [number, number]} style={StyleSheet.absoluteFill} />
          {STARS.map(([x, y, r], i) => (
            <View key={i} style={[s.star, { left: `${x}%`, top: `${y}%`, width: r, height: r, borderRadius: r / 2, opacity: look.stars * 0.85 }]} />
          ))}
        </>
      ) : (
        <View style={[StyleSheet.absoluteFill, { backgroundColor: color }]} />
      )}
    </Reanimated.View>
  );
}

/** the ground both pages stand on. It rises behind the last wave, the near hill last, and slides by as the page turns, the near hill
    faster than the far one. */
function Hills({ look, t, q, w, still }: { look: Look; t: SharedValue<number>; q: SharedValue<number>; w: number; still: boolean }) {
  const wide = Math.round(w * 1.5);
  const back = useAnimatedStyle(() => {
    const e = still ? 1 : GO(part(t.value, FLOW + 280, 1080));
    const f = still ? 0 : GO(part(q.value, 0, 1000));
    return { opacity: still ? t.value / END : 1, transform: [{ translateX: -w * 0.16 * f }, { translateY: 220 * (1 - e) }] };
  });
  const front = useAnimatedStyle(() => {
    const e = still ? 1 : GO(part(t.value, FLOW + 360, 1120));
    const f = still ? 0 : GO(part(q.value, 0, 1000));
    return { opacity: still ? t.value / END : 1, transform: [{ translateX: -w * 0.34 * f }, { translateY: 300 * (1 - e) }] };
  });
  const hill = (d: string, fill: string) => (
    <Svg width={wide} height={look.hillH} viewBox="0 0 390 130" preserveAspectRatio="none">
      <Path d={d} fill={fill} />
    </Svg>
  );
  if (!look.hills) return null;
  return (
    <>
      <Reanimated.View pointerEvents="none" style={[s.hill, back]}>
        {hill('M0 62 C70 34 150 26 230 52 S350 74 390 44 L390 130 L0 130 Z', look.hills[0])}
      </Reanimated.View>
      <Reanimated.View pointerEvents="none" style={[s.hill, front]}>
        {hill('M0 92 C80 76 170 64 250 72 S350 62 390 88 L390 130 L0 130 Z', look.hills[1])}
      </Reanimated.View>
    </>
  );
}

/** words riding in on the wave and out with the next. With `t` it belongs to the first page: in on the opening, out on the turn (from
    `gone`). Without, it is the second page's: in on the turn. */
function Ride({
  t,
  q,
  at,
  gone = 0,
  still,
  style,
  children,
}: {
  t?: SharedValue<number>;
  q: SharedValue<number>;
  at: number;
  gone?: number;
  still: boolean;
  style?: ViewStyle;
  children: ReactNode;
}) {
  const go = useAnimatedStyle(() => {
    if (still) return { opacity: t ? (t.value / END) * (1 - q.value / TURN) : q.value / TURN, transform: [{ translateX: 0 }, { translateY: 0 }] };
    if (t) {
      const p = part(t.value, at, 800);
      const e = IN(p);
      const out = GO(part(q.value, gone, 420));
      return { opacity: Math.min(1, p * 3) * (1 - out), transform: [{ translateX: -w0 * out }, { translateY: 72 * (1 - e) }] };
    }
    const p = part(q.value, at, TURN - 640);
    return { opacity: Math.min(1, p * 2.4), transform: [{ translateX: w0 * (1 - IN(p)) }, { translateY: 0 }] };
  });
  return <Reanimated.View style={[style, go]}>{children}</Reanimated.View>;
}
/** how far words slide as the page turns */
const w0 = 84;

function TopLine({
  t,
  q,
  one,
  two,
  pages,
  page,
  left,
  col,
  y,
  still,
  onBack,
  onClose,
  onSos,
  on,
}: {
  t: SharedValue<number>;
  q: SharedValue<number>;
  one: Look;
  two: Look;
  pages: number;
  page: number;
  left: number;
  col: number;
  y: number;
  still: boolean;
  onBack: () => void;
  onClose: () => void;
  onSos?: () => void;
  on: boolean;
}) {
  const c = one.c;
  const come = useAnimatedStyle(() => {
    if (still) return { opacity: t.value / END, transform: [{ translateY: 0 }] };
    const p = part(t.value, FLOW + 440, 700);
    return { opacity: Math.min(1, p * 2), transform: [{ translateY: 24 * (1 - IN(p)) }] };
  });
  /* the line makes room for Back, and gives it up again */
  const room = useAnimatedStyle(() => ({ paddingLeft: 52 * (still ? Math.round(q.value / TURN) : GO(part(q.value, 60, 700))) }));
  const back = useAnimatedStyle(() => ({ opacity: part(q.value, 360, 300) }));
  const nextDash = useAnimatedStyle(() => ({ opacity: part(q.value, 260, 360) }));
  return (
    <Reanimated.View pointerEvents={on ? 'box-none' : 'none'} style={[s.top, { left, width: col, top: y }, come]}>
      <Reanimated.View style={[{ flex: 1 }, room]}>
        <Prog total={pages} i={0} look={one} label={`Set up Daybook: page ${page + 1} of ${pages}`} />
        <Reanimated.View style={[StyleSheet.absoluteFill, room, nextDash]} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <Prog total={pages} i={1} look={two} />
        </Reanimated.View>
      </Reanimated.View>
      <Reanimated.View pointerEvents={page ? 'auto' : 'none'} {...hide(!page)} style={[s.back, back]}>
        <Pressable accessibilityRole="button" accessibilityLabel="Back" onPress={onBack} style={[s.x, { backgroundColor: c.scBtn }]}>
          <Icon name="back" color={c.ink} />
        </Pressable>
      </Reanimated.View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="SOS. Help with an urge right now. No setup needed. Setup waits for you."
        onPress={onSos}
        style={({ pressed }) => [s.sos, { backgroundColor: c.sos, opacity: pressed ? 0.85 : 1 }]}>
        <Icon name="life" size={17} color={c.sosInk} />
        <Text style={[s.sosT, { color: c.sosInk }]}>SOS</Text>
      </Pressable>
      <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={[s.x, { backgroundColor: c.scBtn }]}>
        <Icon name="x" color={c.ink} />
      </Pressable>
    </Reanimated.View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: LAUNCH_BG, overflow: 'hidden' },
  star: { position: 'absolute', backgroundColor: '#FFF6D8' },
  hill: { position: 'absolute', left: 0, bottom: 0 },
  flame: { position: 'absolute', left: 0, top: 0, width: LAUNCH_W, height: LAUNCH_W },
  col: { position: 'absolute', gap: 12 },
  room: { flexGrow: 1, flexShrink: 1, flexBasis: 0, minHeight: 60 },
  ghost: { position: 'absolute', left: 0, top: 0, opacity: 0 },
  first: { fontSize: 34, lineHeight: 40 },
  firstShort: { fontSize: 28, lineHeight: 34 },
  title: { fontSize: 28, lineHeight: 34 },
  titleShort: { fontSize: 22, lineHeight: 28 },
  top: { position: 'absolute', flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  back: { position: 'absolute', left: 0, top: 0 },
  x: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center' },
  sos: { height: 44, paddingHorizontal: 16, borderRadius: 22, flexDirection: 'row', alignItems: 'center', gap: 6 },
  sosT: { fontFamily: font.bodySemi, fontSize: 15, lineHeight: 20 },
});
