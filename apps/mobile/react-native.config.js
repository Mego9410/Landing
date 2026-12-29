// Leaves Meta's SDK out of any build that isn't set up for it (the same two variables as app.config.js), so those
// builds don't contain it at all. The package's launch hook is removed separately, by patches/. See docs/meta-ads.md.
const hasMeta = !!process.env.EXPO_PUBLIC_FB_APP_ID && !!process.env.FB_CLIENT_TOKEN;

module.exports = {
  dependencies: hasMeta ? {} : { "react-native-fbsdk-next": { platforms: { ios: null, android: null } } },
};
