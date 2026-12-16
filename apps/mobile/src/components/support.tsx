/* The tip jar in the app (core support.ts decides when, and holds the words): the small Support button at the top of Today,
   the card on Today, the row on More, and the card on a locked page. Every one opens the tip sheet (app/tip.tsx), where a
   tip of $5 or more makes the person a supporter (core supporter.ts). Once they are, the asks stop and the row on More
   says thank you. On iPhone the tip is Apple's in-app purchase first, with the web tip page as a second way (allowed on
   the United States storefront only, Guidelines 3.1.1(a) and 3.1.3; core tipWaysFor; other storefronts, docs/launch.md). On
   Android nothing about tips shows and nothing is locked, until Google Play's rules for it are checked (docs/plan.md). */
import {
  giftLater,
  GIFT_WORDS,
  giftEb,
  extraLocked,
  isSupporter,
  PAT_WORDS,
  patActive,
  monthEnd,
  monthList,
  monthNext,
  monthRead,
  patMonthOpen,
  patOffer,
  patPreview,
  PATTERN_FROM,
  SUPPORT_URL,
  SUP_SYNC_WORDS,
  tipAnswered,
  tipMoment,
  tipMomentShown,
  TIP_WORDS,
  careLastAt,
  type Extra,
  type TipMoment,
} from '@daybook/core';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { usePromo } from '@/lib/promo';
import { buzz } from '@/lib/feel';
import { countOnce } from '@/lib/pulse';
import { track } from '@/lib/events';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { Text } from '@/components/text';

import { useClaimGift } from '@/components/gift-sheet';
import { LinkCard } from '@/components/link-card';
import { SetRow } from '@/components/settings-ui';
import { SHOTS_ANDROID } from '@/shots/boot';
import { Button, Card, Icon, T } from '@/components/ui';
import { useSos } from '@/lib/sos';
import { useStore } from '@/lib/store';
import { tipLocal, tipWays } from '@/lib/tip';
import { font, useTheme } from '@/lib/theme';

/** whether a tip can be paid on this device. Off on Android (see above). */
export const TIP_ON = Platform.OS !== 'android' && !SHOTS_ANDROID && !!SUPPORT_URL && tipWays().length > 0;
/** the tip link's switch for the rules in core (tipAsk, tipButton): '' where no tip is offered */
export const TIP_URL = TIP_ON ? SUPPORT_URL : '';
/** what the sync screens say while an account waits for a tip: where no tip can be paid, nothing about tips */
export const SYNC_NEED = TIP_ON ? SUP_SYNC_WORDS.need : SUP_SYNC_WORDS.needNoTip;
export const SYNC_NEED_SHORT = TIP_ON ? SUP_SYNC_WORDS.short : SUP_SYNC_WORDS.shortNoTip;
/** opens the tip sheet */
export const openTip = () => (TIP_ON ? router.push('/tip') : undefined);

/** opens the Daybook Pattern sheet, the same route as the tips once it is on sale */
export const openPattern = openTip;

/** the line from the person's own log that leads the ask for Daybook Pattern, or null when it cannot be asked for now (core patOffer) */
export function usePatOffer(): string | null {
  const { snap, tk, now } = useStore();
  const sos = useSos();
  if (!TIP_ON || !snap.settings) return null;
  return patOffer(snap.days, snap.settings, tk, { now, sos: careLastAt(sos.mem) });
}

/** whether an extra shows as locked here (core extraLocked) */
export function useLocked(extra: Extra, signedIn?: boolean): boolean {
  const { snap } = useStore();
  return extraLocked(snap.settings, extra, { canTip: TIP_ON, signedIn });
}

/** the card on Today, at a good moment (core tipAsk) */
export function TipCard() {
  const c = useTheme();
  useEffect(() => {
    countOnce('ask_tip');
    track('ask', { what: 'tip' });
  }, []);
  const { snap, tk, apply } = useStore();
  const done = () => apply(tipAnswered(snap.settings!, tk));
  return (
    <Card style={{ backgroundColor: c.sunSoft, borderColor: c.sunSoft }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Icon name="heart" size={22} color={c.sunText} />
        <T v="label" style={{ flex: 1 }}>
          {tipLocal(TIP_WORDS.h)}
        </T>
      </View>
      <T v="small">{tipLocal(TIP_WORDS.p)}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button
          label={TIP_WORDS.go}
          onPress={() => {
            done();
            openTip();
          }}
        />
        <Button kind="ghost" label={TIP_WORDS.no} onPress={done} />
      </View>
    </Card>
  );
}

/** the free lifetime gift's card on Today, while it can be claimed (core giftAsk). One tap claims it, then its page shows the
    celebration (components/gift-sheet.tsx). "Not today" puts it off until tomorrow. */
export function GiftCard() {
  /* the gift's window comes from the server (lib/promo.ts): draw again when its answer does */
  usePromo();
  const c = useTheme();
  const { snap, tk, apply } = useStore();
  const claim = useClaimGift();
  useEffect(() => {
    track('ask', { what: 'tip' });
  }, []);
  return (
    <Card style={{ backgroundColor: c.sunSoft, borderColor: c.sunSoft }}>
      <T v="small" style={{ color: c.sunText }}>
        {giftEb()}
      </T>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <Icon name="heart" size={22} color={c.sunText} />
        <T v="label" style={{ flex: 1 }}>
          {GIFT_WORDS.h}
        </T>
      </View>
      <T v="small">{GIFT_WORDS.p}</T>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        <Button
          label={GIFT_WORDS.go}
          onPress={() => {
            if (claim()) router.push('/gift');
          }}
        />
        <Button kind="ghost" label={GIFT_WORDS.no} onPress={() => apply(giftLater(snap.settings!, tk))} />
      </View>
    </Card>
  );
}

/** the row on More: an ask, or a thank-you for a supporter; nothing where no tip is offered. Daybook Pattern gets its own row,
    led by the line from the person's log, while it can be asked for. */
export function TipRow() {
  const { snap } = useStore();
  const offer = usePatOffer();
  if (!TIP_ON) return null;
  if (patActive(snap.settings?.pat))
    return <SetRow icon="heart" tone="sun" label={PAT_WORDS.rowHave.title} sub={PAT_WORDS.rowHave.sub} onPress={openPattern} />;
  const w = isSupporter(snap.settings) ? TIP_WORDS.rowThanks : TIP_WORDS.row;
  return (
    <>
      {offer ? <SetRow icon="chart" tone="accent" label={PAT_WORDS.row.title} sub={offer} onPress={openPattern} /> : null}
      <SetRow icon="heart" tone="sun" label={w.title} sub={tipLocal(w.sub)} onPress={openTip} />
    </>
  );
}

/** the small Support button beside Today's title */
export function TipTop({ on }: { on?: { glass: string; ink: string } }) {
  const c = useTheme();
  const bg = on ? on.glass : c.sun;
  const ink = on ? on.ink : c.onSun;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Support Daybook. Opens the tips, and what a tip unlocks."
      onPress={() => {
        buzz('tap');
        openTip();
      }}
      hitSlop={6}
      style={({ pressed }) => [s.top, { backgroundColor: bg, opacity: pressed ? 0.85 : 1 }]}>
      <Icon name="heart" size={15} color={ink} />
      <Text style={[s.topT, { color: ink }]}>{TIP_WORDS.top}</Text>
    </Pressable>
  );
}

/** whether a moment of earned value carries a tip ask (core tipMoment). Decided once, when the moment opens; an ask shown
    is kept (tipMomentShown), so no other ask comes for a week. */
export function useTipMoment(why: TipMoment, quiet = false): boolean {
  const { snap, tk, now, apply } = useStore();
  const sos = useSos();
  const [ask] = useState(
    () => TIP_ON && !!snap.settings && tipMoment(snap.days, snap.settings, tk, new Date(now).getHours(), TIP_URL, { now, sos: careLastAt(sos.mem) }, quiet),
  );
  useEffect(() => {
    if (ask) {
      countOnce('ask_tip');
      track('ask', { what: 'tip' });
    }
    if (ask && snap.settings) apply(tipMomentShown(snap.settings, tk));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ask]);
  return ask;
}

/** the short ask under a moment of earned value: one line, and a button to the tips. onGo closes the moment first. */
export function MomentAsk({ why, onGo, center }: { why: TipMoment; onGo: () => void; center?: boolean }) {
  const c = useTheme();
  return (
    <View style={[s.moment, { backgroundColor: c.sunSoft }]}>
      <T v="small" style={center ? { textAlign: 'center' } : undefined}>
        {tipLocal(TIP_WORDS.moment[why])}
      </T>
      <Button
        kind="ghost"
        icon="heart"
        label={TIP_WORDS.moment.go}
        onPress={() => {
          onGo();
          setTimeout(openTip, 350);
        }}
      />
    </View>
  );
}

/** the card on a locked page: what the extra is, and the way to open it */
export function UnlockCard({ extra }: { extra: 'stats' | 'sync' }) {
  const c = useTheme();
  const w = TIP_WORDS.lock[extra];
  return (
    <Card style={{ backgroundColor: c.sunSoft, borderColor: c.sunSoft }}>
      <View style={{ flexDirection: 'row', gap: 10, alignItems: 'center' }}>
        <View style={[s.lock, { backgroundColor: c.sun }]}>
          <Icon name="lock" size={18} color={c.onSun} />
        </View>
        <T v="h2" style={{ flex: 1 }}>
          {w.h}
        </T>
      </View>
      <T v="small">{tipLocal(w.p)}</T>
      <Button label={tipLocal(TIP_WORDS.lock.btn)} onPress={openTip} />
    </Card>
  );
}

/** the ask on a locked card of Pattern, sitting right on that card: once Daybook Pattern is on sale the line from the person's own
    log and the way in (with nothing true to say yet, or at a moment when nothing is asked, only a kind word: no price and no
    button); before that, what a tip opens. */
export function LockAsk() {
  const { snap, tk } = useStore();
  const offer = usePatOffer();
  if (PATTERN_FROM == null)
    return (
      <>
        <T v="small">{tipLocal(TIP_WORDS.lock.stats.p)}</T>
        <Button label={tipLocal(TIP_WORDS.lock.btn)} onPress={openTip} />
      </>
    );
  const w = PAT_WORDS.card;
  const quiet = !offer && !!snap.settings && patPreview(snap.days, snap.settings, tk);
  return (
    <>
      <T style={{ fontFamily: font.bodySemi }}>{offer || (quiet ? w.rest : w.soon)}</T>
      {offer ? <Button label={w.go} onPress={openPattern} /> : null}
    </>
  );
}

/** the finished months this person can read (core patMonthOpen); where nothing is locked (Android), all of them */
export function useOpenMonths(): string[] {
  const { snap, tk, now } = useStore();
  const st = snap.settings;
  if (!st) return [];
  const all = monthList(snap.days, st, tk);
  return TIP_ON ? all.filter((ym) => patMonthOpen(st, monthEnd(ym), now)) : all;
}

/** the way into the month read on Pattern: the latest month's first line, or when the first read comes */
export function MonthCard() {
  const { snap, tk } = useStore();
  const open = useOpenMonths();
  const st = snap.settings;
  if (!st) return null;
  const w = PAT_WORDS.month;
  const r = open[0] ? monthRead(snap.days, st, open[0]) : null;
  return (
    <LinkCard icon="sunrise" tone="accent" title={w.title} sub={r ? r.head : w.waiting + monthNext(tk) + w.waitingEnd} onPress={() => router.push('/month')} />
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 36, paddingHorizontal: 12, borderRadius: 999, marginTop: 2 },
  topT: { fontFamily: font.bodySemi, fontSize: 13 },
  moment: { alignSelf: 'stretch', gap: 8, padding: 12, borderRadius: 18 },
  lock: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
});
