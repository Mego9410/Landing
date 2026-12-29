# Meta ads: setup and the Christmas–January 2027 campaign

How Steadie is set up to run Meta (Instagram and Facebook) app-install ads, and the plan for the first campaign
(about £10 a day from 27–28 December 2026 to 31 January 2027). Based on the ad-readiness research of 20 December 2026.

## What's in the app (v1.4)

- **Meta SDK** (`react-native-fbsdk-next`), added by `app.config.js` only when the build has `EXPO_PUBLIC_FB_APP_ID`
  and `FB_CLIENT_TOKEN`. It never starts by itself: `src/state/meta.ts` starts it only for people who tick the
  optional box on the consent screen ("let Meta know Steadie was installed…"), or turn on *Help us see which ads
  work* in Settings. UK PECR needs that opt-in.
- **How "never starts by itself" is enforced.** The package's own Expo launch hook starts Meta's SDK every time the app
  opens, whatever the person chose, and without an App ID that start may crash the app. So
  `patches/react-native-fbsdk-next@13.4.3.patch` removes the hook, and `apps/mobile/react-native.config.js` leaves the
  SDK out completely when the two variables aren't set. If the package is upgraded, make the patch again for the new
  version. Without the hook, links opened from Meta ads aren't passed to the SDK; install counting doesn't use them.
- **Privacy-safe mode only.** Advertiser tracking off, no IDFA, no App Tracking Transparency prompt. Meta measures
  these people with Aggregated Event Measurement (AEM). The SDK logs its own install, app-open and purchase events.
  No custom events, nothing about health.
- **SKAdNetwork IDs** for Meta are in Info.plist, so Apple counts installs from Meta ads for everyone, opted in or not,
  with no data from the app.
- **Not done on purpose: RevenueCat → Meta Conversions API matching.** Passing device identifiers or Meta's anonymous
  ID to RevenueCat so Meta can match trials to people counts as "tracking" in Apple's terms, which needs the ATT prompt
  first (guideline 5.1.2). At £10 a day the campaign optimises for installs anyway, and trial starts are judged in
  RevenueCat. Revisit only if spend ever reaches ~50 trials a week; then add ATT and change the privacy labels
  (`docs/app-store-privacy.md`) first.

## One-off setup (Oliver; in this order)

1. **Meta for Developers** (developers.facebook.com, signed in as the Steadie Meta account): Create app → type
   *Other* → *Business* → name "Steadie", contact hello@getsteadieapp.com, business portfolio = Steadie's.
   Add platform **iOS**: bundle ID `com.getsteadieapp.app`, iPhone Store ID `6820083153`. Turn **Single Sign On off**,
   **Log in-app events automatically on**.
   Settings → Basic: copy the **App ID**. Settings → Advanced → Security: copy the **Client token**.
   Settings → Basic: Privacy policy URL `https://www.getsteadieapp.com/app-privacy`, category Health & Fitness.
   Switch the app to **Live** mode.
2. **Link the app to the ad account**: Business settings → Data sources → Apps → add Steadie → *Connect assets* → the
   Steadie ad account. Then App Dashboard → Settings → Advanced → *Authorized ad account IDs* → add it.
3. **EAS environment variables** (expo.dev → project → Environment variables, *production* and *preview*):
   `EXPO_PUBLIC_FB_APP_ID` = App ID (plain text), `FB_CLIENT_TOKEN` = client token (sensitive).
4. **Build v1.4 and submit** (Mon 21 Dec, before Apple's holiday slowdown):
   `pnpm --filter @landing/mobile build:ios` then `eas submit --platform ios --profile production`.
   It's a native change (new SDK), so it needs a store build, not an OTA update. In App Store Connect set the
   version to **manual release** and answer the review notes as usual (demo: hold the welcome film for three seconds).
5. **App Privacy labels**: update in App Store Connect exactly as `docs/app-store-privacy.md` (Third-Party Advertising
   added to Device ID, Purchase History and Product Interaction; tracking still **No**). Do it before submitting.
6. **Events Manager → the Steadie app data source → Settings**: check the *data source category*. If it says
   health/wellness and blocks events, request a review (Steadie is a habits and recipes app, no diagnosis or
   treatment). Check *Aggregated Event Measurement* eligibility for the app.
7. **Test**: install the TestFlight build, tick the ads box, open the app twice. Within an hour Events Manager → Steadie
   → Overview should show *Install*/*App activation* (TestFlight events can show as test traffic). Start a sandbox
   trial: *Purchase*/*StartTrial* should follow.

## The campaign

**Create in Ads Manager, not with Boost.** Boost can't optimise for or count installs.

| Setting | Value |
| --- | --- |
| Objective | **App promotion** |
| App | Steadie (iOS App Store) |
| Campaign | Advantage+ app campaign if offered; otherwise manual, no special ad category |
| Optimisation | **App installs** (not trials: £70 a week can't give Meta the 50 events a week it learns from) |
| Budget | £10/day, campaign level |
| Countries | United Kingdom + United States in one ad set; read the breakdown after 7–10 days |
| Age | **18–65+** (Meta requires 18+ for weight management) |
| Audience | Broad / Advantage+ audience. No interest or health targeting |
| Placements | Advantage+ placements |
| Attribution | AEM / SKAdNetwork as Ads Manager offers for iOS |
| Ads | 5 (below). Use *Use existing post* for the organic Reels so likes and comments carry over |
| Destination | The App Store (Meta handles it). If Ads Manager allows a custom product page, use the UK calm one |
| Start | **Sun 27 Dec**, as soon as v1.4 is live on the App Store |

If v1.4 isn't approved by 27 Dec: run a **Traffic** campaign to the tracked link
`https://apps.apple.com/gb/app/steadie/id6820083153?pt=128517295&ct=meta-xmas&mt=8` and judge it on App Store
Connect → Analytics → Campaigns (`meta-xmas`) and RevenueCat. Switch to App promotion the day v1.4 goes live.

### Rules for every ad (UK and US)

Same copy in both countries, so it must pass the stricter UK rules (ASA/CAP: prescription-only medicines may not be
advertised to the public, and the ASA treats "GLP-1", "jab", "injection", "pen", "food noise", "cravings" and
"feel fuller for longer" as references to them, named or not).

| Never | Say instead |
| --- | --- |
| GLP-1, jab, injection, pen, medication, any drug name | "after a big weight loss", "once the weight's off", "life after losing the weight" |
| "Food noise", "control your cravings", "feel fuller for longer" | "when old habits creep back", "easy meals for busy evenings" |
| Regain statistics, fear ("two thirds regain it all") | "Keeping weight off is a different skill from losing it" |
| Amounts and times ("keep off 10 kg", "in 12 weeks") | "small daily habits: protein, strength, easy meals" |
| Bodies, before/after, mirrors, scales, tape measures, pens, pharmacy bags | hands cooking, food, a squat at home, the app's screens |
| "Ends tonight", countdowns, discounts | "Try it free for 7 days" |
| Doctors or nurses endorsing it, made-up reviews, AI-made people implying a result | Oliver's own voice, "made in London" |

Meta adds its own "AI info" label to AI-made images. Prefer real footage (Motion Array) and app screens; keep any AI
imagery to food and objects, never people.

### The five launch ads

Each: 9:16 Reel or 4:5 carousel, captions burned in, the hook in the first two seconds, CTA button **Install now**.

1. **Reassurance (Reel)**
   Hook on screen: "Lost the weight? Keeping it is a different skill."
   Primary text: "You did the hard part. Keeping it off is a different skill, and you can learn it calmly. Steadie is a
   12-month plan built on protein, strength and small daily habits. No telling-off. Try it free for 7 days."
   Headline: "A calm plan to keep it off"
2. **No telling-off (Reel)**
   Hook: "A plan that never tells you off."
   Primary text: "Missed a day? Big Christmas dinner? Steadie doesn't do guilt. Three small habits a week, easy meals and
   two short strength sessions, at your pace. Try it free for 7 days."
   Headline: "Kind, steady, yours"
3. **Habit Only (carousel, 5 cards ending on app screens)**
   Cards: "Hide the scale." / "Keep the habits." / "Protein at breakfast." / "Two short strength sessions." /
   (app screen) "Habit Only mode: no numbers, ever."
   Primary text: "Some people want a number every morning. Some really don't. Steadie's Habit Only mode hides weight
   completely and keeps the focus on what you do. Try it free for 7 days."
   Headline: "Hide the scale. Keep the habits."
4. **Strength (Reel)**
   Hook: "Two short strength sessions a week. That's the plan."
   Primary text: "25 minutes at home, a chair is enough, shown by someone like you. Strength is how you keep what you've
   worked for. Try Steadie free for 7 days."
   Headline: "Strength for every body"
5. **Food (carousel)**
   Hook: "What do I actually eat now?"
   Primary text: "A week of easy, high-protein meals planned for you, one shopping list, and a takeaway night built in.
   No banned foods. Try Steadie free for 7 days."
   Headline: "Meals easier than a takeaway"

New year (from 1 Jan) can swap the first line of any primary text for "New year, steady start." Add 2–3 new concepts
around 11 Jan and 25 Jan, built on whichever hook wins.

## Measuring it

**Every day (5 minutes; don't change anything in the first 72 hours):** Ads Manager spend, CPM, link CTR, cost per
install; RevenueCat trials and paid; the app's own funnel (`/api/events`: onboarding_started → consent_given →
plan_viewed → paywall_viewed → trial_started).

**Every Sunday:** cost per trial by country and by ad; install → trial %; trial → paid for trials started 7+ days
before; App Store Connect page → download %, and Analytics → Campaigns for the tracked links.

| Measure | Healthy | Act if |
| --- | --- | --- |
| Link CTR per ad (after ~3,000 impressions) | 1% or more | under 0.6%: turn that ad off |
| CPM | £3–£8 late Dec / early Jan | over £12: check the audience isn't too narrow |
| Cost per install | £5 or less | over £10 after £70: the creative or product page is the problem |
| Install → trial | 15% or more (category median 6.9%) | under 8%: fix onboarding/paywall before spending more |
| Cost per trial | £20–25 or less | over £40 after ~£250: pause, fix conversion |
| Trial → paid | 35% or more | under 20%: look at the trial week, the reminder and price |

Why £20–25: a UK yearly subscriber is ~£58 ex-VAT, ~£50 after Apple's 15%; at a ~38% trial → paid rate a trial is
worth about £19.

**Scale or stop:** one step to £15/day around 4 Jan if cost per trial is £25 or less on at least 5 trials. Pause
after ~£250 if there are fewer than 3 trials, and put the money into onboarding instead. Small numbers: only act on
big, obvious differences. Don't pause and restart (a pause of 7+ days restarts learning).

## Timeline

| When | What |
| --- | --- |
| Sun 20 Dec | v1.4 code done (this branch). Meta developer app, ad account link, EAS variables |
| Mon 21 Dec | Build and submit v1.4 with the new screenshots, UK subtitle and privacy labels (manual release). Optional: CAP Copy Advice (48-hour paid service, £150, before 12pm; or the free one, 3–5 working days; closed 24–29 Dec and 31 Dec–4 Jan) |
| Tue 22 Dec | Custom product page (UK calm). Draft the campaign in Ads Manager. Check Meta Ad Library for competitors |
| Wed 23 Dec | Test events from TestFlight in Events Manager. Ads submitted for Meta's review, campaign paused |
| 24–26 Dec | Organic posting only. Watch App Review |
| **Sun 27 Dec** | **Release v1.4, start the campaign at £10/day** |
| Thu 31 Dec | Turn off any ad under 0.6% CTR. Submit the in-app event once v1.4 is live |
| Fri 1 Jan | New Year promotional text (`docs/app-store-listing-jan-2027.md`) |
| 4–10 Jan | First real read. UK vs US split. The one budget step, if earned |
| 11–17 Jan | 2–3 new creatives on the winning hook. Email trial users and subscribers for honest feedback |
| 18–24 Jan | Judge December cohorts' trial → paid. Prepare an intro-offer test if it's weak |
| 25–31 Jan | Refresh creatives. Decide February: keep going, back to organic + ASO, or raise budget |
