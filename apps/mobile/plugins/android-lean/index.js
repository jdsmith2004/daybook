/* Keeps the Android build inside the memory of Expo's build server. On December 4, 2026 the Play build (Expo f7ebf8d0) died
   with "Gradle build daemon disappeared unexpectedly": R8 and the native code for four chip types (Skia, worklets, Nitro,
   widgets) were all compiling at once on a 15.6 GB machine. So the app is built only for the two chip types real phones use
   (64-bit and 32-bit ARM; x86 and x86_64 run only in emulators, which run the debug build anyway), and Gradle runs at most
   two jobs at a time. Android only: iOS never reads gradle.properties. */
const { withGradleProperties } = require('expo/config-plugins');

const PROPS = {
  reactNativeArchitectures: 'arm64-v8a,armeabi-v7a',
  'org.gradle.workers.max': '2',
};

module.exports = function withAndroidLean(config) {
  return withGradleProperties(config, (c) => {
    for (const [key, value] of Object.entries(PROPS)) {
      const item = c.modResults.find((p) => p.type === 'property' && p.key === key);
      if (item) item.value = value;
      else c.modResults.push({ type: 'property', key, value });
    }
    return c;
  });
};
