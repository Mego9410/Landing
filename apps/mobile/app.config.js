// Adds to app.json what depends on the build's environment. Everything else stays in app.json.
//
// Meta (Facebook) SDK, for measuring Meta ad campaigns (docs/meta-ads.md). Only in a build where both
// EXPO_PUBLIC_FB_APP_ID and FB_CLIENT_TOKEN are set (EAS environment variables), so other builds don't carry it.
// The SDK never starts by itself: src/state/meta.ts starts it only after the person agrees on the consent screen.
// No IDFA (advertiser ID collection off, no tracking prompt). The plugin also adds Meta's SKAdNetwork IDs, which
// let Apple count installs from Meta ads without any data leaving the phone.
module.exports = ({ config }) => {
  const appID = process.env.EXPO_PUBLIC_FB_APP_ID;
  const clientToken = process.env.FB_CLIENT_TOKEN;
  if (!appID || !clientToken) return config;
  return {
    ...config,
    plugins: [
      ...(config.plugins ?? []),
      [
        "react-native-fbsdk-next",
        {
          appID,
          clientToken,
          displayName: "Steadie",
          scheme: `fb${appID}`,
          isAutoInitEnabled: false,
          autoLogAppEventsEnabled: true,
          advertiserIDCollectionEnabled: false,
          iosUserTrackingPermission: false,
        },
      ],
    ],
  };
};
