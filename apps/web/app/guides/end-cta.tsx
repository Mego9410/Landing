import type { Guide } from "@/content/guides";
import { appLive, appStoreLink, availability, campaign, LAUNCH_OFFER, LAUNCH_PRICE, NEW_YEAR_PRICE, newYearOffer, PRICE, type ProductPage } from "../site";

/** Which Custom Product Page a guide or tool sends people to: the tapering one for tapering pages, else after-the-jab. */
export const productPageFor = (slug: string): ProductPage => (/taper/.test(slug) ? "taper" : "after");
import styles from "./guides.module.css";
import { MealPhotos, mealsForGuide } from "../meal-photos";

// The card at the end of every guide: a one-line hook that fits what the guide was about, then the App Store link.
// Before launch (appLive() false) it keeps the hook and says "Coming soon to iPhone and Android", with no link, like the aside and
// AppStoreButton. Hooks describe the app only: nothing about medicines, doses or stopping, and no promises about weight.

type Topic = "cost" | "comingOff" | "food" | "strength" | "appetite" | "habits" | "occasions" | "keeping" | "basics";

const HOOKS: Record<Topic, string> = {
  cost: newYearOffer() ? `Stopping because of the price? Until 31 January, a year of Steadie is ${NEW_YEAR_PRICE.uk}, about ${NEW_YEAR_PRICE.weeklyUk} a week, and built for exactly this year.` : LAUNCH_OFFER ? `Stopping because of the price? Steadie is ${LAUNCH_PRICE.uk} a month at our launch price, and built for exactly this year.` : `Stopping because of the price? Steadie is ${PRICE.weekly} a week and built for exactly this year.`,
  comingOff: "Planning for life after your last jab? Steadie is a calm 12-month plan built for exactly this year.",
  food: "Want protein to feel easy? Steadie's meals take fifteen minutes hands-on, with a shopping list for your supermarket.",
  strength: "Not sure where to start with strength? Steadie's home sessions need only a chair and step up gently as you do.",
  appetite: "Appetite louder than it used to be? Steadie's one-minute check-in shows what goes with your fuller, steadier days.",
  habits: "Rather build habits than follow rules? Steadie gives you three small ones a week, and no weigh-in is needed.",
  occasions: "Busy days and meals out ahead? Steadie's coach has ready-made ideas, and a calm plan if things drift.",
  keeping: "Want to keep what you've worked for? Steadie notices drift early, kindly, and helps you steady things.",
  basics: "Thinking about the year after the medicine? Steadie is a 12-month plan for exactly that, alongside your prescriber.",
};

// Slug words first (a cost guide sits under "Coming off", a habits guide under "Keeping it off"), then the category.
const BY_SLUG: [RegExp, Topic][] = [
  [/cost|price/, "cost"],
  [/strength|muscle|exercise|walking/, "strength"],
  [/protein|meal|breakfast|lunch|dinner|snack|fibre|portion/, "food"],
  [/appetite|craving|emotional|eating-slowly|sleep-stress/, "appetite"],
  [/habit|body-image|new-year/, "habits"],
  [/eating-out|christmas|holiday|alcohol/, "occasions"],
];
const BY_CATEGORY: Record<Guide["category"], Topic> = { "Coming off": "comingOff", "Keeping it off": "keeping", Food: "food", Movement: "strength", Basics: "basics" };

export const guideTopic = (g: Pick<Guide, "slug" | "category">): Topic => BY_SLUG.find(([re]) => re.test(g.slug))?.[1] ?? BY_CATEGORY[g.category] ?? "basics";

export async function GuideEndCta({ guide }: { guide: Pick<Guide, "slug" | "category"> }) {
  const live = await appLive();
  const topic = guideTopic(guide);
  return (
    <aside className={styles.endCta} aria-label="Steadie for iPhone">
      {topic === "food" ? <MealPhotos ids={mealsForGuide(guide.slug)} /> : null}
      <p className={styles.endHook}>{HOOKS[topic]}</p>
      {live ? (
        <>
          <a className={styles.ctaButton} href={appStoreLink(campaign("guide-end", guide.slug), productPageFor(guide.slug))}>Try Steadie free for 7 days</a>
          <span className={styles.endSmall}>On iPhone. {newYearOffer() ? `First year ${NEW_YEAR_PRICE.uk} until 31 January (then ${PRICE.yearly} a year), or ${PRICE.monthly} a month after 7 days free` : <>Then {LAUNCH_OFFER ? `${LAUNCH_PRICE.uk} a month, our launch price` : `${PRICE.yearly} a year or ${PRICE.monthly} a month`}</>}; cancel any time in your iPhone settings.{availability(live).soonAndroid}</span>
        </>
      ) : (
        <span className={styles.endSoon}>Coming soon to iPhone and Android</span>
      )}
    </aside>
  );
}
