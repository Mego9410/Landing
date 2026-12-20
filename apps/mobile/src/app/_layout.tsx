import { Fredoka_500Medium, Fredoka_600SemiBold } from "@expo-google-fonts/fredoka";
import { Nunito_400Regular, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold } from "@expo-google-fonts/nunito";
import { useFonts } from "expo-font";
import * as Notifications from "expo-notifications";
import { router, Stack, useSegments, type Href } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { useEffect, useRef, useState } from "react";
import { Platform, ScrollView, View } from "react-native";
import { AppText } from "@/components/AppText";
import { Button } from "@/components/Button";
import { IntroSplash } from "@/components/IntroSplash";
import { TimerTray } from "@/components/Timers";
import { Toast } from "@/components/Toast";
import { startBackup } from "@/state/account";
import { flushEvents, track } from "@/state/events";
import { install, updateInstall } from "@/state/install";
import { watchDay } from "@/state/rollover";
import { Sentry, sentryOn, startSentry } from "@/state/sentry";
import { startMeta } from "@/state/meta";
import { planLocked, startBilling } from "@/state/subscription";
import { loadTimers } from "@/state/timers";
import { applyCriticalUpdate } from "@/state/updates";
import { get, hydrate, useApp } from "@/state/store";
import { applyTheme, loadTheme } from "@/state/theme";
import { deviceRegion, setRegion } from "@/data/region";
import { space, useColors } from "@/theme";

SplashScreen.preventAutoHideAsync().catch(() => {});
startSentry();

// Set once the intro has played, so a remount (e.g. fast refresh) never replays it.
let introPlayed = false;

// Sheets open over the screen they belong to.
const SHEET = { presentation: "modal" as const };

/** Opens the screen a tapped notification points to (its `data.url`), whether the tap launched the app or found it open.
 *  Each tap is handled once. Not on the web preview, which has no notifications. */
function NotificationLinks() {
  const last = Notifications.useLastNotificationResponse();
  const handled = useRef<string | null>(null);
  useEffect(() => {
    if (!last || last.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
    const id = `${last.notification.request.identifier}:${last.notification.date}`;
    const url = last.notification.request.content.data?.url;
    if (handled.current === id || typeof url !== "string") return;
    handled.current = id;
    setTimeout(() => router.push(url as Href), 0);
  }, [last]);
  return null;
}

/** Shown in place of a screen that hit an error, instead of the app closing. The error has been reported (if Sentry is
 *  on); trying again re-renders, and the plan itself is safe on the phone. */
function Fallback({ resetError }: { resetError: () => void }) {
  const c = useColors();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: c.surface }} contentContainerStyle={{ flexGrow: 1, justifyContent: "center", padding: space[6], gap: space[4] }}>
      <AppText variant="title" accessibilityRole="header">Something went wrong</AppText>
      <AppText color="inkMuted">That screen didn&apos;t load properly. Your plan and everything you&apos;ve logged are safe on this phone.</AppText>
      <Button label="Try again" block onPress={resetError} />
      <Button label="Go to Today" variant="quiet" onPress={() => { resetError(); setTimeout(() => router.replace("/"), 0); }} style={{ alignSelf: "center" }} />
    </ScrollView>
  );
}

// Screens that stay open without a subscription: onboarding (and the health check and sign-in in it), the paywall,
// Settings (export, delete, sign out), the legal pages and the health information. The tabs check for themselves.
const OPEN = new Set(["onboarding", "paywall", "settings", "legal", "disclaimer", "consent", "+not-found", "(tabs)"]);

/** With billing on and no active subscription, any paid screen (opened from a notification, a cooking timer or a link)
 *  goes to the paywall instead. */
function PlanGate() {
  const s = useApp();
  const first = useSegments()[0] as string | undefined;
  const locked = planLocked(s);
  useEffect(() => {
    if (locked && first && !OPEN.has(first)) setTimeout(() => router.replace("/paywall"), 0);
  }, [locked, first]);
  return null;
}

/** Keeps the app's light or dark look in line with the setting. */
function ThemeSync() {
  const theme = useApp().settings.theme;
  useEffect(() => { applyTheme(theme); }, [theme]);
  return null;
}

/** Keeps the words, measures and helpline in line with the country setting (or the phone's region). */
function RegionSync() {
  const r = useApp().settings.region;
  useEffect(() => { setRegion(r ?? deviceRegion()); }, [r]);
  return null;
}

function RootLayout() {
  const c = useColors();
  const [loaded, error] = useFonts({ Fredoka_500Medium, Fredoka_600SemiBold, Nunito_400Regular, Nunito_500Medium, Nunito_600SemiBold, Nunito_700Bold, Nunito_800ExtraBold });
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(!introPlayed);
  // The saved light or dark choice, applied before anything draws, so the app never opens in the wrong one.
  const [themed, setThemed] = useState(false);
  useEffect(() => { loadTheme().finally(() => setThemed(true)); }, []);

  useEffect(() => {
    let stop: (() => void) | undefined, stopBackup: (() => void) | undefined, gone = false;
    hydrate().finally(() => {
      stop = watchDay(); startBilling().then(startMeta).catch(() => {}); setReady(true);
      applyCriticalUpdate().catch(() => {});
      loadTimers().catch(() => {});
      install(get().startedOn).then((i) => {
        if (i.isNew) { track("app_first_open"); updateInstall({ isNew: false }); }
        flushEvents().catch(() => {});
      }).catch(() => {});
      startBackup().then((s) => { if (gone) s(); else stopBackup = s; }).catch(() => {});
    });
    return () => { gone = true; stop?.(); stopBackup?.(); };
  }, []);
  // The intro hides the native splash itself; this is only for when it isn't showing.
  useEffect(() => {
    if (!intro && (loaded || error) && ready) SplashScreen.hideAsync().catch(() => {});
  }, [intro, loaded, error, ready]);

  // The native splash stays up until the fonts are in (the intro needs Nunito 800).
  if ((!loaded && !error) || !themed) return null;
  return (
    <View style={{ flex: 1, backgroundColor: c.surface }}>
      {ready ? <>
      <ThemeSync />
      <RegionSync />
      <PlanGate />
      <StatusBar style={intro ? "light" : "auto"} />
      <Sentry.ErrorBoundary fallback={({ resetError }) => <Fallback resetError={resetError} />}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: c.surface } }}>
        <Stack.Screen name="meals/pick" options={SHEET} />
        <Stack.Screen name="meals/add" options={SHEET} />
        <Stack.Screen name="quick-log" options={SHEET} />
        <Stack.Screen name="swap-habit" options={SHEET} />
        <Stack.Screen name="journal/index" options={SHEET} />
        {/* These move on by themselves, so swiping back would only land somewhere half-done. */}
        <Stack.Screen name="meals/cook" options={{ presentation: "fullScreenModal" }} />
        <Stack.Screen name="onboarding/building" options={{ gestureEnabled: false }} />
        <Stack.Screen name="onboarding/thanks" options={{ gestureEnabled: false }} />
      </Stack>
      </Sentry.ErrorBoundary>
      <TimerTray />
      <Toast />
      {Platform.OS === "web" ? null : <NotificationLinks />}
      </> : null}
      {intro ? <>
        <StatusBar style="light" />
        <IntroSplash ready={ready} onDone={() => { introPlayed = true; setIntro(false); }} />
      </> : null}
    </View>
  );
}

export default sentryOn() ? Sentry.wrap(RootLayout) : RootLayout;
