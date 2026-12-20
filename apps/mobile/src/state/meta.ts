// Meta ad measurement (docs/meta-ads.md). Lets Meta see that Steadie was installed and opened (and, through the SDK's
// own purchase logging, that a plan started), so a Meta ad campaign can count what it brought in. Nothing about health,
// weight, check-ins or anything typed ever goes to Meta: no custom events are logged here.
//
// Meta's privacy-safe mode only (Aggregated Event Measurement): no tracking prompt, so advertiser tracking is off and
// nothing is passed to RevenueCat for matching with Meta accounts. Apple counts matching a person's data with Meta's
// for ad measurement as "tracking", which needs the tracking prompt first (App Store guideline 5.1.2).
//
// Off unless all of these hold: an iPhone build with the Meta SDK in it (EXPO_PUBLIC_FB_APP_ID set at build time),
// not demo mode, and the person ticked "help us see which ads work" on the consent screen (UK PECR: it reads from the
// phone for a non-essential purpose, so it needs opt-in). No IDFA and no tracking prompt. Without consent, Apple's
// SKAdNetwork still counts installs from Meta ads, with no data from this app.
import { Platform } from "react-native";
import { get } from "./store";

const APP_ID = process.env.EXPO_PUBLIC_FB_APP_ID ?? "";

type Sdk = {
  Settings: { initializeSDK(): void; setAdvertiserIDCollectionEnabled(on: boolean): void; setAutoLogAppEventsEnabled(on: boolean): void; setAdvertiserTrackingEnabled(on: boolean): Promise<boolean> };
};
function sdk(): Sdk | null {
  // Loaded lazily: an over-the-air update can reach builds made before the SDK was added, which don't have it.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  try { return require("react-native-fbsdk-next") as Sdk; } catch { return null; }
}

/** Whether this build can measure Meta ads at all (so the consent screen only asks when it means something). */
export const metaAvailable = () => Platform.OS === "ios" && !!APP_ID && !!sdk();

let started = false;

/** Starts the Meta SDK if this build has it and the person has agreed. Safe to call as often as needed. */
export async function startMeta() {
  const s = get();
  if (started || !metaAvailable() || s.demo || !s.settings.adMeasurement) return;
  const fb = sdk();
  if (!fb) return;
  started = true;
  try {
    fb.Settings.setAdvertiserIDCollectionEnabled(false);
    await fb.Settings.setAdvertiserTrackingEnabled(false).catch(() => false);
    fb.Settings.setAutoLogAppEventsEnabled(true);
    fb.Settings.initializeSDK();
  } catch { started = false; }
}

/** Turning it off in Settings stops new events: the SDK stays loaded until the app restarts, but logs nothing more. */
export function stopMeta() {
  const fb = sdk();
  if (!fb || !started) return;
  try { fb.Settings.setAutoLogAppEventsEnabled(false); } catch { /* not running */ }
}
