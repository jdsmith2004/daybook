/* The person's own reasons gather into their flame: in a new person's setup, right after "Who are you doing this for?" (app/setup.tsx,
   GatherOver), since January 1, 2027, and on /celebrations in the demo build.
   Their reasons are what the fire burns on, so that is what is seen, and nothing has to say it first:
   1. night, the flame burning low on its hill. The reasons come in over it one at a time, in the person's own words;
   2. they hold together for a beat, all lit;
   3. they are drawn into the flame in one pull, the nearest words first. Each word falls toward the heart and turns into an ember
      on the way, and as they arrive the fire climbs, its light spreads over the hill and the sky warms;
   4. it rests, bright and bigger, with one line and one button.
   About five and a half seconds (core reason-gather.ts has which reasons and when). A tap brings it to the end at once. Every move
   is a timing curve that ends at rest: nothing bounces. Reduce Motion: the reasons, the bright flame, the line and the button are
   simply there. With no reasons written it does not play: it draws nothing and calls onDone. */
import { formOfLevel, gameCompute, GATHER_ROOM, GATHER_ROOM_SMALL, gatherPick, gatherTimes, LOOKS, type Look } from '@daybook/core';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useRef, useState } from 'react';
import { AccessibilityInfo, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Reanimated, {
  cancelAnimation,
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';

import { BigFlame } from '@/components/big-flame';
import { btnStyle, NIGHT } from '@/components/reward-kit';
import { BIG_MAX, Text } from '@/components/text';
import { buzz } from '@/lib/feel';
import { useReducedMotion } from '@/lib/motion';
import { useStore } from '@/lib/store';
import { font, nightInk } from '@/lib/theme';

const OUT = Easing.out(Easing.cubic);
const BOTH = Easing.inOut(Easing.cubic);
const WARM = '#FF9A2E';
const HILL = '#0E0A2A';

/** the whole pull, first word to last */
const PULL_MS = 1350;
/** how much of the pull the words are spread over: the rest is each word's own fall */
const SPREAD = 0.42;
/** the fire starts to climb as the first words reach it, and climbs for as long as they keep coming */
const FED = 520;
const FED_MS = 1000;
/** how low it burns before it is fed: smaller and dimmer, never a fire going out */
const LOW = 0.4;
/** how big it stands before it is fed, against how big it ends */
const SMALL = 0.62;

/** a few stars, placed by hand: [left %, top %, size]. Above the words, at the edges and below them, never beside a line, where a
    star reads as a full stop */
const STARS: [number, number, number][] = [
  [12, 3, 2],
  [38, 5, 3],
  [63, 2, 2],
  [88, 4, 3],
  [2, 14, 2],
  [97, 22, 2],
  [2, 33, 3],
  [90, 41, 2],
  [12, 47, 2],
  [79, 50, 2],
];

type XY = { x: number; y: number };

export function ReasonsGather({ reasons, onDone, button = 'Continue' }: { reasons: readonly string[]; onDone: () => void; button?: string }) {
  const { height } = useWindowDimensions();
  const [picked] = useState(() => gatherPick(reasons, height < 640 ? GATHER_ROOM_SMALL : GATHER_ROOM));
  const none = !picked.length;
  useEffect(() => {
    if (none) onDone();
  }, [none]); // eslint-disable-line react-hooks/exhaustive-deps
  return none ? null : <Gather picked={picked} onDone={onDone} button={button} />;
}

/** the same over the page they were picked on: night comes down over it, and as it lifts the next page is already there. onNext is the
    press of the button (the page under it moves on then); onGone is when nothing of it is left on screen. */
export function GatherOver({ reasons, onNext, onGone }: { reasons: readonly string[]; onNext: () => void; onGone: () => void }) {
  const still = useReducedMotion();
  /* the night, and what stands in it: the night comes first and goes last, so two flames or two buttons never show through each other */
  const on = useSharedValue(still ? 1 : 0);
  const inside = useSharedValue(still ? 1 : 0);
  const left = useRef(false);
  const [going, setGoing] = useState(false);
  const gone = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!still) {
      on.value = withTiming(1, { duration: 260, easing: OUT });
      inside.value = withDelay(200, withTiming(1, { duration: 300, easing: OUT }));
    }
    return () => void (gone.current && clearTimeout(gone.current));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const veil = useAnimatedStyle(() => ({ opacity: on.value }));
  const held = useAnimatedStyle(() => ({ opacity: inside.value }));
  const done = () => {
    if (left.current) return;
    left.current = true;
    onNext();
    if (still) return onGone();
    setGoing(true);
    inside.value = withTiming(0, { duration: 200, easing: OUT });
    on.value = withDelay(170, withTiming(0, { duration: 360, easing: BOTH }));
    gone.current = setTimeout(onGone, 560);
  };
  return (
    <Reanimated.View
      style={[StyleSheet.absoluteFill, { backgroundColor: NIGHT }, veil]}
      pointerEvents={going ? 'none' : 'auto'}
      accessibilityViewIsModal={!going}>
      <Reanimated.View style={[{ flex: 1 }, held]}>
        <ReasonsGather reasons={reasons} onDone={done} />
      </Reanimated.View>
    </Reanimated.View>
  );
}

function Gather({ picked, onDone, button }: { picked: string[]; onDone: () => void; button: string }) {
  const { snap, tk } = useStore();
  const st = snap.settings;
  const [level] = useState(() => (st ? gameCompute(snap.days, st, snap.reviews, tk).level.n : 1));
  const { width: w, height: h } = useWindowDimensions();
  const inset = useSafeAreaInsets();
  const still = useReducedMotion();
  const times = useMemo(() => gatherTimes(picked), [picked]);
  const line = picked.length === 1 ? 'Your reason feeds your fire.' : 'Your reasons feed your fire.';

  /* the flame, drawn once at the size it ends at and scaled down before it is fed (scaling up would make it soft on iOS) */
  /* the suns and the star are wide, with a ring or clouds round them: a little closer in, so they stay whole on a phone */
  const size = Math.round(Math.min(w * (formOfLevel(level) >= 6 ? 1.2 : 1.55), h * 0.74, 700));
  const ground = Math.round(h - Math.max(inset.bottom, 12) - 160);
  const foot = 0.76;
  const flameTop = ground - size * foot;
  /* where the words go: the heart of the flame as it stands when they reach it */
  const heart: XY = { x: w / 2, y: ground - size * (foot - 0.52) * 0.86 };

  const [fed, setFed] = useState(still);
  const [end, setEnd] = useState(still);
  /* a tap: the fire catches at once, not when the first words would have reached it */
  const [rush, setRush] = useState(false);
  const seen = useSharedValue(still ? picked.length : 0);
  const pull = useSharedValue(0);
  const wordsV = useSharedValue(1);
  const fire = useSharedValue(still ? 1 : 0);
  const say = useSharedValue(still ? 1 : 0);
  const btn = useSharedValue(still ? 1 : 0);
  const look = useSharedValue(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const stop = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  /* everything in its last place: by a tap, quickly; under Reduce Motion, at once and with the reasons still there to read */
  const settle = (ms: number, keep: boolean) => {
    stop();
    for (const v of [seen, pull, wordsV, fire, say, btn]) cancelAnimation(v);
    const to = (v: SharedValue<number>, x: number) => (v.value = ms ? withTiming(x, { duration: ms, easing: OUT }) : x);
    if (keep) {
      seen.value = picked.length;
      pull.value = 0;
      wordsV.value = 1;
    } else to(wordsV, 0);
    to(fire, 1);
    to(say, 1);
    to(btn, 1);
    look.value = 0;
    setRush(true);
    setFed(true);
    setEnd(true);
  };

  useEffect(() => {
    AccessibilityInfo.announceForAccessibility([...picked, line].join('. '));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (still) {
      settle(0, true);
      return;
    }
    const at = (ms: number, f: () => void) => timers.current.push(setTimeout(f, ms));
    const pose = (ms: number, poses: Look[]) => poses.forEach((k, i) => at(ms + i * 36, () => (look.value = LOOKS.indexOf(k))));
    /* 1. one at a time */
    times.at.forEach((t, i) => {
      at(t, () => {
        seen.value = withTiming(i + 1, { duration: 760, easing: OUT });
        buzz('tick');
      });
    });
    /* 3. the pull, and the fire climbing as they arrive */
    pull.value = withDelay(times.pull, withTiming(1, { duration: PULL_MS, easing: Easing.linear }));
    at(times.pull, () => setFed(true));
    fire.value = withDelay(times.pull + FED, withTiming(1, { duration: FED_MS, easing: BOTH }));
    at(times.pull + FED + 380, () => {
      buzz('lit');
    });
    pose(times.pull + FED + 720, ['b1', 'happy']);
    pose(times.pull + FED + 1900, ['b1', 'ahead']);
    /* 4. at rest */
    const rest = times.pull + PULL_MS + 40;
    say.value = withDelay(rest, withTiming(1, { duration: 480, easing: OUT }));
    btn.value = withDelay(rest + 200, withTiming(1, { duration: 420, easing: OUT }));
    at(rest + 200, () => setEnd(true));
    return stop;
  }, [still]); // eslint-disable-line react-hooks/exhaustive-deps

  /* under Reduce Motion the reasons stay up, so the flame is as big as leaves them room */
  const full = still ? (h < 640 || picked.join('').length > 110 ? SMALL : 0.8) : 1;
  const flameIn = useAnimatedStyle(() => ({ transform: [{ scale: SMALL + (full - SMALL) * fire.value }] }));
  const lightIn = useAnimatedStyle(() => ({ opacity: 0.3 + 0.7 * fire.value, transform: [{ scale: 0.62 + 0.38 * fire.value }] }));
  const warmIn = useAnimatedStyle(() => ({ opacity: fire.value }));
  const wordsIn = useAnimatedStyle(() => ({ opacity: wordsV.value }));
  const sayIn = useAnimatedStyle(() => ({ opacity: say.value, transform: [{ translateY: 8 * (1 - say.value) }] }));
  const btnIn = useAnimatedStyle(() => ({ opacity: btn.value, transform: [{ translateY: 12 * (1 - btn.value) }] }));

  const glowR = size * 0.62;
  let from = picked.reduce((n, r) => n + r.split(' ').length, 0);
  const count = from;
  return (
    <View style={s.page}>
      <StatusBar style="light" />
      {STARS.map(([x, y, r], i) => (
        <View key={i} pointerEvents="none" style={[s.star, { left: `${x}%`, top: `${y}%`, width: r, height: r, borderRadius: r / 2 }]} />
      ))}
      {/* the sky warming behind the fire */}
      <Reanimated.View pointerEvents="none" style={[StyleSheet.absoluteFill, warmIn]}>
        <Svg width={w} height={h}>
          <Defs>
            <RadialGradient id="gatherSky" cx={w / 2} cy={ground} r={h * 0.72} gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor="#C2417A" stopOpacity="0.5" />
              <Stop offset="0.5" stopColor="#7A2F86" stopOpacity="0.24" />
              <Stop offset="1" stopColor={NIGHT} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={w / 2} cy={ground} r={h * 0.72} fill="url(#gatherSky)" />
        </Svg>
      </Reanimated.View>
      {/* its light on the air */}
      <Reanimated.View
        pointerEvents="none"
        style={[{ position: 'absolute', left: w / 2 - glowR, top: ground - size * 0.24 - glowR, width: glowR * 2, height: glowR * 2 }, lightIn]}>
        <Svg width={glowR * 2} height={glowR * 2} viewBox="0 0 100 100">
          <Defs>
            <RadialGradient id="gatherAir" cx="50" cy="50" r="50" gradientUnits="userSpaceOnUse">
              <Stop offset="0" stopColor={WARM} stopOpacity="0.5" />
              <Stop offset="0.45" stopColor={WARM} stopOpacity="0.16" />
              <Stop offset="1" stopColor={WARM} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={50} cy={50} r={50} fill="url(#gatherAir)" />
        </Svg>
      </Reanimated.View>
      <Reanimated.View
        pointerEvents="none"
        style={[{ position: 'absolute', left: (w - size) / 2, top: flameTop, width: size, height: size, transformOrigin: `50% ${foot * 100}%` }, flameIn]}>
        <BigFlame
          level={level}
          size={size}
          noLand
          calm
          low={fed ? 0 : LOW}
          relight={rush ? [0, 260] : [FED, FED_MS]}
          look={still ? undefined : look}
          smoke="#4A4468"
        />
      </Reanimated.View>

      {/* the hill it stands on, in front of the torch's handle, and its light on the ground */}
      <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: ground - 26, width: w, height: h - ground + 26 }}>
        <Svg width={w} height={h - ground + 26}>
          <Path d={`M0 44Q${w / 2} -8 ${w} 44V${h}H0Z`} fill={HILL} />
        </Svg>
        <Reanimated.View style={[{ position: 'absolute', left: 0, top: 0 }, lightIn]}>
          <Svg width={w} height={90}>
            <Defs>
              <RadialGradient id="gatherLand" cx="50%" cy="50%" r="50%">
                <Stop offset="0" stopColor={WARM} stopOpacity="0.6" />
                <Stop offset="1" stopColor={WARM} stopOpacity="0" />
              </RadialGradient>
            </Defs>
            <Ellipse cx={w / 2} cy={38} rx={Math.min(w * 0.42, 220)} ry={20} fill="url(#gatherLand)" />
          </Svg>
        </Reanimated.View>
      </View>
      {/* the reasons: plain words on the sky, laid loosely, first at the top */}
      <Reanimated.View
        pointerEvents="none"
        style={[s.reasons, { top: inset.top + Math.min(72, h * 0.07), left: (w - Math.min(w, 460)) / 2, width: Math.min(w, 460) }, wordsIn]}>
        {picked.map((r, i) => {
          const words = r.split(' ');
          from -= words.length;
          return (
            <Reason
              key={i}
              text={r}
              words={words}
              side={sideOf(i, picked.length)}
              i={i}
              before={from}
              count={count}
              seen={seen}
              pull={pull}
              n={picked.length}
              heart={{ x: heart.x - (w - Math.min(w, 460)) / 2, y: heart.y - inset.top - Math.min(72, h * 0.07) }}
            />
          );
        })}
      </Reanimated.View>

      <Pressable style={StyleSheet.absoluteFill} accessible={false} onPress={() => !end && settle(260, false)} />
      <View style={[s.dock, { paddingBottom: Math.max(inset.bottom, 12) + 8 }]} pointerEvents="box-none">
        <Reanimated.View style={sayIn} pointerEvents="none">
          <Text style={s.line} accessibilityRole="header" maxFontSizeMultiplier={BIG_MAX}>
            {line}
          </Text>
        </Reanimated.View>
        <Reanimated.View style={btnIn} pointerEvents={end ? 'auto' : 'none'}>
          <Pressable accessibilityRole="button" onPress={onDone}>
            {({ pressed }) => (
              <View style={[btnStyle.btn, pressed && btnStyle.down]}>
                <Text style={btnStyle.text}>{button}</Text>
              </View>
            )}
          </Pressable>
        </Reanimated.View>
      </View>
    </View>
  );
}

type Side = 'left' | 'right' | 'mid';
/** where a reason sits: one alone in the middle, more of them to one side and the other, like things drifting in */
const sideOf = (i: number, n: number): Side => (n === 1 ? 'mid' : i % 2 ? 'right' : 'left');

function Reason({
  text,
  words,
  side,
  i,
  n,
  before,
  count,
  seen,
  pull,
  heart,
}: {
  text: string;
  words: string[];
  side: Side;
  i: number;
  n: number;
  /** how many words are drawn in before this reason's: the nearest to the flame go first */
  before: number;
  count: number;
  seen: SharedValue<number>;
  pull: SharedValue<number>;
  heart: XY;
}) {
  const box = useSharedValue<XY>({ x: 0, y: 0 });
  const dx = side === 'left' ? -22 : side === 'right' ? 22 : 0;
  const drift = useAnimatedStyle(() => {
    const e = Math.max(0, Math.min(1, seen.value - i));
    /* the ones already read step back a little while a new one comes in, and all of them light up again for the pull */
    const newer = Math.max(0, Math.min(1, seen.value - i - 1));
    const last = Math.max(0, Math.min(1, seen.value - n + 1));
    return { opacity: e * (1 - 0.35 * newer * (1 - last)), transform: [{ translateX: dx * (1 - e) }, { translateY: 14 * (1 - e) }] };
  });
  return (
    <Reanimated.View
      onLayout={(e) => (box.value = { x: e.nativeEvent.layout.x, y: e.nativeEvent.layout.y })}
      accessible
      accessibilityLabel={text}
      style={[
        s.reason,
        n === 1 && text.length > 70 ? { maxWidth: '100%' } : null,
        { alignSelf: side === 'left' ? 'flex-start' : side === 'right' ? 'flex-end' : 'center' },
        { justifyContent: side === 'mid' ? 'center' : 'flex-start' },
        drift,
      ]}>
      {words.map((x, k) => (
        <Word
          key={k}
          text={x}
          big={n === 1 && text.length <= 70}
          order={(before + (words.length - 1 - k)) / Math.max(1, count - 1)}
          pull={pull}
          box={box}
          heart={heart}
        />
      ))}
    </Reanimated.View>
  );
}

/** one word: it falls toward the heart of the flame, closing in from the side sooner than it drops, so they all go down one stream;
    on the way it draws out long, shrinks and becomes an ember */
function Word({
  text,
  big,
  order,
  pull,
  box,
  heart,
}: {
  text: string;
  big: boolean;
  /** 0 the first to go, 1 the last */
  order: number;
  pull: SharedValue<number>;
  box: SharedValue<XY>;
  heart: XY;
}) {
  const at = useSharedValue<XY>({ x: 0, y: 0 });
  /* a longer word makes a bigger ember */
  const d = Math.min(12, 5 + text.length);
  /* each takes its own line down, a little to one side or the other, as embers do */
  const sway = (((text.length * 7 + Math.round(order * 40) * 3) % 5) - 2) * 8;
  const go = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, (pull.value - order * SPREAD) / (1 - SPREAD)));
    const ex = t * t * (3 - 2 * t);
    const ey = t * t * t * 0.6 + t * t * 0.4;
    return {
      opacity: interpolate(t, [0.9, 1], [1, 0], 'clamp'),
      transform: [
        { translateX: (heart.x - box.value.x - at.value.x) * ex + sway * 1.6 * t * t * Math.sin(Math.PI * t) },
        { translateY: (heart.y - box.value.y - at.value.y) * ey },
      ],
    };
  });
  const wordIn = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, (pull.value - order * SPREAD) / (1 - SPREAD)));
    const k = 1 - 0.88 * t * t * (3 - 2 * t);
    return { opacity: interpolate(t, [0.42, 0.6], [1, 0], 'clamp'), transform: [{ scaleX: k }, { scaleY: k * (1 + 0.8 * t * t) }] };
  });
  const emberIn = useAnimatedStyle(() => {
    const t = Math.max(0, Math.min(1, (pull.value - order * SPREAD) / (1 - SPREAD)));
    return { opacity: interpolate(t, [0.56, 0.7], [0, 1], 'clamp'), transform: [{ scaleX: 1.1 - 0.5 * t }, { scaleY: 1 + 1.6 * t * t }] };
  });
  return (
    <Reanimated.View
      onLayout={(e) => {
        const l = e.nativeEvent.layout;
        at.value = { x: l.x + l.width / 2, y: l.y + l.height / 2 };
      }}
      style={[s.word, go]}>
      <Reanimated.View style={wordIn}>
        <Text style={big ? s.wordBig : s.wordText} maxFontSizeMultiplier={BIG_MAX}>
          {text}
        </Text>
      </Reanimated.View>
      <View style={s.emberAt}>
        <Reanimated.View style={[s.ember, { width: d, height: d, borderRadius: d / 2 }, emberIn]} />
      </View>
    </Reanimated.View>
  );
}

const s = StyleSheet.create({
  page: { flex: 1, backgroundColor: NIGHT, overflow: 'hidden' },
  star: { position: 'absolute', backgroundColor: '#FFF6D8', opacity: 0.7 },
  reasons: { position: 'absolute', paddingHorizontal: 24, gap: 24 },
  reason: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 6, maxWidth: '86%' },
  word: { maxWidth: '100%', alignItems: 'center', justifyContent: 'center' },
  wordText: { fontFamily: font.display, fontSize: 22, lineHeight: 28, color: '#FFF1D6' },
  wordBig: { fontFamily: font.display, fontSize: 28, lineHeight: 35, color: '#FFF1D6' },
  emberAt: { position: 'absolute', left: 0, right: 0, top: 0, bottom: 0, alignItems: 'center', justifyContent: 'center' },
  ember: { backgroundColor: '#FFC24A' },
  dock: { position: 'absolute', left: 0, right: 0, bottom: 0, paddingHorizontal: 16, gap: 24, width: '100%', maxWidth: 460, marginHorizontal: 'auto' },
  line: { fontFamily: font.display, fontSize: 22, lineHeight: 28, color: nightInk.ink, textAlign: 'center' },
});
