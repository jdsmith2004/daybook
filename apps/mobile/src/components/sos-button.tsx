/* The SOS button as it sits on Today, for setup's SOS page and its unlock at the end of the practice ride (app/sos.tsx). */
import { StyleSheet, Text, View } from 'react-native';

import { font, useTheme } from '@/lib/theme';

export function SosButton({ small }: { small?: boolean }) {
  const c = useTheme();
  const d = small ? 64 : 112;
  return (
    <View
      accessible
      accessibilityLabel="The SOS button"
      style={[s.btn, { width: d, height: d, borderRadius: d / 2, backgroundColor: '#FFFFFF', shadowColor: c.sos }]}>
      <Text style={[s.t, { color: c.sos, fontSize: small ? 22 : 38, lineHeight: small ? 28 : 46 }]}>SOS</Text>
    </View>
  );
}

const s = StyleSheet.create({
  btn: { alignItems: 'center', justifyContent: 'center', shadowOpacity: 0.45, shadowRadius: 18, shadowOffset: { width: 0, height: 4 } },
  t: { fontFamily: font.displayBold },
});
