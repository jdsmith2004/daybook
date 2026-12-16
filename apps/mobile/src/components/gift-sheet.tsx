/* The free lifetime gift (core supporter.ts Gift, support.ts GIFT_WORDS): the page it is claimed on, and what it shows after.
   The why at the top, what it opens in the middle with the flame, and one button low where the thumb is. No payment, no
   account, no code: one tap claims it on this device, and it is sent to the account when there is one (lib/tip.ts). Once it is
   claimed, the same celebration a tip gets, and the asks for a tip stop for good. Opened by the card on Today (which claims it
   first), and by the tip sheet while the gift can be claimed, since nobody should pay for what is free right now. */
import { changeSettings, gameCompute, giftClaimable, giftHeld, giftLine, GIFT_WORDS, normGift, promoEnded, supPerks, type Settings } from '@daybook/core';
import { useRef, useState } from 'react';
import { AccessibilityInfo, StyleSheet, View } from 'react-native';

import { Link } from '@/components/choices';
import { FlameMedallion } from '@/components/flame-medallion';
import { Dock, Finish } from '@/components/scene';
import { closeSheet, SheetFrame } from '@/components/sheet';
import { Perks } from '@/components/tip-parts';
import { Button, T } from '@/components/ui';
import { usePromo } from '@/lib/promo';
import { buzz } from '@/lib/feel';
import { count } from '@/lib/pulse';
import { useStore } from '@/lib/store';
import { claimGiftHere } from '@/lib/tip';

/** claims the gift: on the settings at once (so the page and Today change in the same moment), then kept apart from the log
    and sent to the account (claimGiftHere). True when it was claimed. */
export function useClaimGift(): () => boolean {
  const { snap, apply } = useStore();
  const busy = useRef(false);
  return () => {
    const st = snap.settings;
    const now = Date.now();
    if (busy.current || !st || !giftClaimable(st, now)) return false;
    busy.current = true;
    const g = { at: now };
    apply({ st: changeSettings(st, (x: Settings) => void (x.gift = normGift(g))) });
    claimGiftHere(st, now).catch(() => undefined);
    count('gift_claim');
    buzz('lit');
    AccessibilityInfo.announceForAccessibility(GIFT_WORDS.doneTitle);
    return true;
  };
}

export function GiftSheet({ onTip }: { onTip?: () => void }) {
  /* the gift's window comes from the server (lib/promo.ts): draw again when its answer does */
  usePromo();
  const { snap, tk } = useStore();
  const st = snap.settings;
  const claim = useClaimGift();
  const level = st ? gameCompute(snap.days, st, snap.reviews, tk).level.n : 1;
  const [won, setWon] = useState(false);
  const held = giftHeld(st);

  /* claimed: the flame takes the moment, then what is open now */
  if (won || held)
    return (
      <SheetFrame title={GIFT_WORDS.title}>
        <Finish level={level} title={GIFT_WORDS.doneTitle} text={GIFT_WORDS.doneLine} size={160} />
        <Perks list={supPerks()} open />
        <Dock>
          <Button label={GIFT_WORDS.done} onPress={closeSheet} />
        </Dock>
      </SheetFrame>
    );

  /* not claimable: "ended" only once it has (a supporter already, or a phone whose clock is before the gift began, is told
     nothing untrue) */
  if (!st || !giftClaimable(st))
    return (
      <SheetFrame title={GIFT_WORDS.title} sub={promoEnded() ? GIFT_WORDS.late : undefined}>
        <View style={s.mid}>
          <FlameMedallion level={level} size={150} />
        </View>
        <Dock>
          <Button label={GIFT_WORDS.done} onPress={closeSheet} />
        </Dock>
      </SheetFrame>
    );

  return (
    <SheetFrame title={GIFT_WORDS.title} sub={giftLine()}>
      <View style={s.mid}>
        <FlameMedallion level={level} size={150} />
        <Perks list={supPerks()} />
      </View>
      <Dock>
        <Button label={GIFT_WORDS.claim} onPress={() => claim() && setWon(true)} />
        <T v="small" tone="muted" style={s.c}>
          {GIFT_WORDS.note}
        </T>
        {onTip ? (
          <View style={{ alignItems: 'center' }}>
            <Link label={GIFT_WORDS.tip} onPress={onTip} />
          </View>
        ) : null}
      </Dock>
    </SheetFrame>
  );
}

const s = StyleSheet.create({
  c: { textAlign: 'center' },
  mid: { flexGrow: 1, justifyContent: 'center', alignItems: 'center', gap: 14, paddingVertical: 4 },
});
