# App Store listing changes for the January 2027 ads

What to change in App Store Connect with v1.4, so the page every ad lands on is compliant and converts.
UK = English (U.K.) localisation, US = English (U.S.).

## With the v1.4 submission (Mon 21 Dec)

| Field | UK | US |
| --- | --- | --- |
| Name | Steadie: Weight Maintenance (no change) | Steadie: Life After GLP-1 (no change) |
| Subtitle (30) | **A calm plan to keep weight off** (was "Keep it off after GLP-1 jabs") | Weight maintenance & habits (no change) |
| Screenshots | `marketing/app-store/listing/6.9` (+ `6.3`), nine slides. Delete the old ten first | `listing/us/6.9` (+ `us/6.3`) |
| What's New | "A kinder welcome, an optional way to help us see which ads work, and small fixes." | same |

UK subtitle: the ASA treats "GLP-1" and "jabs" as references to prescription-only medicines, and the product page
is advertising. Steadie's #1 UK ranking comes from "Weight Maintenance" in the name, which stays. Also read the UK
**description** and **promotional text** for "jab", "injection", "GLP-1", "food noise", "cravings" or drug names and
rewrite those lines in the same calm terms (keywords aren't shown, so they can stay).

Screenshots and the subtitle only change with a version, which is why they go with v1.4.

## New Year offer (from 28 Dec, no review needed)

Promotional text (170), with the New Year offer (`docs/payments.md`). Set it as soon as the intro offer is live.

UK (English (U.K.)), 167 characters:

> New year, steady you. Your first year for £49.99 until 31 January, then £69.99 a year. A calm 12-month plan to keep
> the weight off: protein, strength and small habits.

US (English (U.S.)), 169 characters:

> New year, steady you. Your first year for $54.99 through January 31, then $79.99 a year. A calm 12-month plan to
> keep the weight off: protein, strength and small habits.

English (U.K.) can also show in other countries' storefronts, where the price differs. If that matters, keep the price
out: "New year, steady you. A New Year offer on your first year, until 31 January. A calm 12-month plan to keep the
weight off: protein, strength and small habits."

From 1 Feb:

> A calm 12-month plan to keep the weight off: protein, strength and small daily habits, at your pace. No
> telling-off. 7 days free.

## Custom product page (Tue 22 Dec, reviewed without a build)

App Store Connect → Steadie → Custom Product Pages → new page "Calm UK ads": same nine UK screenshots, promotional
text as above. Once approved, copy its ID into Vercel as `NEXT_PUBLIC_CPP_AFTER` if it should also be used by the
website, and pick it in Ads Manager if Meta offers custom product pages for the ad set. Analytics show once it has
five first-time downloads.

## Optional: an in-app event

Apple only approves events that are a real, time-limited thing in the app. Steadie has no January-only content yet,
so don't submit "Steady Start" as an event unless something time-limited is added (for example a seven-day habit
challenge that only runs 1–14 January). If one is built: name "Steady Start" (30), short description "Seven small
days for a calm new year" (50), badge *Challenge*, submitted at least a few days before 1 Jan.

## Ratings

v1.4 keeps the existing milestone prompt (Apple's own sheet, after a good check-in or the first week). No rewards,
no asking people who haven't used it. From 11 Jan, email trial users and the subscriber personally asking for honest
feedback, and mention that an App Store rating helps.
