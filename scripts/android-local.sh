#!/bin/bash
# Builds the Android app bundle on this Mac, with no EAS cloud build (see docs/launch.md, section 8).
#
#   scripts/android-local.sh [output.aab]      default: ~/daybook-android.aab
#
# Needs: JDK 17 (brew install openjdk@17), the Android command line tools and SDK (brew install --cask
# android-commandlinetools), and an Expo sign-in (npx eas-cli login). It asks Expo for the signing key and the next
# versionCode, builds here, and deletes the key afterwards. On a network that inspects traffic (a work Mac), Java
# trusts the certificates in the Mac's keychain, and a failed download is retried where the build stopped.
set -euo pipefail

REPO=$(cd "$(dirname "$0")/.." && pwd)
OUT=${1:-$HOME/daybook-android.aab}
OUT=$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")
export JAVA_HOME=${JAVA_HOME_17:-/opt/homebrew/opt/openjdk@17/libexec/openjdk.jdk/Contents/Home}
export ANDROID_HOME=${ANDROID_HOME:-/opt/homebrew/share/android-commandlinetools}
export ANDROID_SDK_ROOT=$ANDROID_HOME PATH=$JAVA_HOME/bin:$PATH
[ -x "$JAVA_HOME/bin/keytool" ] || { echo "No JDK 17 at $JAVA_HOME (brew install openjdk@17)"; exit 1; }
[ -d "$ANDROID_HOME" ] || { echo "No Android SDK at $ANDROID_HOME"; exit 1; }

# Everything made along the way, the signing key included, lives in one private temp folder that is removed at the end.
TMP=$(mktemp -d "${TMPDIR:-/tmp}/daybook-android.XXXXXX")
chmod 700 "$TMP"
W=$TMP/work
LOG=$TMP/build.log
cleanup() {
  rc=$?
  rm -f "$W"/build/credentials.json "$W"/build/keystore-*
  if [ $rc -eq 0 ]; then rm -rf "$TMP"; else echo "Failed. Logs are in $TMP (signing key removed)."; fi
}
trap cleanup EXIT
trap 'exit 130' INT TERM

# A truststore of Java's own certificates plus the ones this Mac trusts (a company proxy signs with its own).
security find-certificate -a -p /Library/Keychains/System.keychain "$HOME/Library/Keychains/login.keychain-db" >"$TMP/keychain.pem"
cp "$JAVA_HOME/lib/security/cacerts" "$TMP/cacerts"
chmod 600 "$TMP/cacerts"
awk -v dir="$TMP" '/BEGIN CERTIFICATE/ { n++; f = dir "/cert-" n ".pem" } f { print > f } /END CERTIFICATE/ { close(f); f = "" }' "$TMP/keychain.pem"
for pem in "$TMP"/cert-*.pem; do
  keytool -importcert -noprompt -keystore "$TMP/cacerts" -storepass changeit -alias "$(basename "$pem" .pem)" -file "$pem" >/dev/null 2>&1 || true
done
export NODE_EXTRA_CA_CERTS=$TMP/keychain.pem
export JAVA_TOOL_OPTIONS="-Djavax.net.ssl.trustStore=$TMP/cacerts -Djavax.net.ssl.trustStorePassword=changeit -Dorg.gradle.internal.http.socketTimeout=60000 -Dorg.gradle.internal.http.connectionTimeout=30000 -Dorg.gradle.internal.repository.max.retries=6"

echo "Building (log: $LOG). The first run takes 20 minutes or more."
if (cd "$REPO/apps/mobile" && EAS_LOCAL_BUILD_SKIP_CLEANUP=1 EAS_LOCAL_BUILD_WORKINGDIR="$W" \
  npx --yes eas-cli@24.10.0 build --local --platform android --profile production --non-interactive --output "$OUT") >"$LOG" 2>&1; then
  echo "Built $OUT"
else
  A=$W/build/apps/mobile/android
  [ -x "$A/gradlew" ] || { tail -30 "$LOG"; exit 1; }
  # Retry Gradle where it stopped, with the settings EAS would have given it. Each try keeps what it downloaded.
  export NODE_ENV=production EAS_BUILD=true EAS_BUILD_PLATFORM=android EAS_BUILD_PROFILE=production EAS_BUILD_WORKINGDIR=$W/build
  eval "$(node -e '
    const env = require(process.argv[1]).build.production.env;
    for (const [k, v] of Object.entries(env)) console.log(`export ${k}=${JSON.stringify(v)}`);
  ' "$REPO/apps/mobile/eas.json")"
  ok=
  for i in $(seq 1 10); do
    echo "Gradle try $i $(date +%H:%M)"
    if (cd "$A" && ./gradlew :app:bundleRelease --max-workers=2) >"$TMP/gradle-$i.log" 2>&1; then
      ok=1
      break
    fi
    grep -qE "status code 403|timed out|Could not GET|Could not HEAD" "$TMP/gradle-$i.log" || {
      grep -A12 "What went wrong" "$TMP/gradle-$i.log" | head -30
      exit 1
    }
    grep -E "Could not (GET|HEAD)" "$TMP/gradle-$i.log" | head -1 || true
  done
  [ -n "$ok" ] || exit 1
  cp "$A/app/build/outputs/bundle/release/app-release.aab" "$OUT"
  echo "Built $OUT"
fi

# A bundle signed with a debug key is refused by Google Play: say who signed it.
keytool -printcert -jarfile "$OUT" | grep -E "Owner|SHA1" || true
if keytool -printcert -jarfile "$OUT" | grep -q "CN=Android Debug"; then
  echo "This bundle is signed with a DEBUG key. Do not upload it."
  exit 1
fi
