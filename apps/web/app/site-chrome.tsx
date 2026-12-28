import Link from "next/link";
import { CookieSettingsButton } from "./consent";
import { Lockup } from "./lockup";
import { appLive, appStoreLink, availability, campaign, HOME, INSTAGRAM, LAUNCH_OFFER, LAUNCH_PRICE, NEW_YEAR_PRICE, newYearOffer, ORG_NAME, type Region } from "./site";
import styles from "./page.module.css";

// The header and footer for every page. On the home page the section links are in-page anchors; elsewhere they point
// back to the home page.
const SECTIONS = [["how", "How it works"], ["support", "What's included"], ["pricing", "Pricing"], ["faqs", "FAQs"]] as const;

const GUIDE_LINKS = [
  ["/guides/coming-off-glp-1", "Coming off a GLP-1"],
  ["/guides/keep-weight-off-after-glp-1", "Keeping weight off"],
  ["/guides/what-happens-when-you-stop-weight-loss-injections", "What happens when you stop"],
  ["/guides/protein-after-glp-1", "Protein after a GLP-1"],
  ["/guides/strength-training-after-glp-1", "Strength training"],
  ["/guides/weight-loss-jab-price-rise-uk", "Jab prices"],
  ["/tools/maintenance-calories", "Maintenance calorie calculator"],
  ["/tools/weight-regain", "Weight regain calculator"],
  ["/guides", "All guides"],
] as const;

/** `page` names the page in App Store analytics (top-bar-<page>, header-<page>), so each page's links are told apart.
 *  `region` picks the App Store storefront and which home page the logo and section links go back to. */
export async function SiteHeader({ home = false, page = home ? "home" : "site", region = "uk" }: { home?: boolean; page?: string; region?: Region }) {
  const live = await appLive();
  const at = (id: string) => (home ? `#${id}` : `${HOME[region]}#${id}`);
  return (
    <>
      <aside className={styles.announce} aria-label="Announcement">
        {live ? <><span>{availability(live).headline}.</span> <a href={appStoreLink(campaign("top-bar", page), undefined, region)}>{newYearOffer() ? `New Year offer: first year ${region === "us" ? NEW_YEAR_PRICE.us : NEW_YEAR_PRICE.uk}, until ${region === "us" ? "January 31" : "31 January"}` : LAUNCH_OFFER ? `7 days free, then ${region === "us" ? LAUNCH_PRICE.us : LAUNCH_PRICE.uk} a month` : "Try it free for 7 days"}</a></> : <span>Coming soon to iPhone and Android.</span>}
      </aside>
      <header className={styles.header}>
        <div className={`${styles.wrap} ${styles.headerInner}`}>
          <Link href={HOME[region]} aria-label="Steadie home" className={styles.logo}><Lockup /></Link>
          <nav className={styles.navLinks} aria-label="Main">
            {SECTIONS.slice(0, 2).map(([id, label]) => <a key={id} href={at(id)}>{label}</a>)}
            <Link href="/guides">Guides</Link>
            {SECTIONS.slice(2).map(([id, label]) => <a key={id} href={at(id)}>{label}</a>)}
          </nav>
          {live ? <a className={styles.navCta} href={appStoreLink(campaign("header", page), undefined, region)}>Download</a> : <span className={styles.navSoon}>Coming soon</span>}
        </div>
      </header>
    </>
  );
}

/** `region` is set on the two home pages: it marks which version is showing in the switcher. */
/** The Instagram glyph, drawn in the current colour. */
export function InstagramGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5.5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

/** "Follow @steadieapp": a pill with the glyph on a small apricot-to-lilac badge, in Steadie's own colours. */
export function InstagramLink() {
  return (
    <a className={styles.social} href={INSTAGRAM.url} target="_blank" rel="noopener me" aria-label={`Follow Steadie on Instagram, ${INSTAGRAM.handle}`}>
      <span className={styles.socialBadge}><InstagramGlyph /></span>
      <span>Follow <strong>{INSTAGRAM.handle}</strong></span>
    </a>
  );
}

export function SiteFooter({ home = false, region }: { home?: boolean; region?: Region }) {
  const at = (id: string) => (home ? `#${id}` : `${HOME[region ?? "uk"]}#${id}`);
  return (
    <footer className={styles.footer}>
      <div className={`${styles.wrap} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Lockup />
          <p className={styles.muted}>Keep what you&apos;ve worked for.</p>
          <InstagramLink />
        </div>
        <nav aria-label="Steadie">
          <p className={styles.footerHead}>Steadie</p>
          {SECTIONS.map(([id, label]) => <a key={id} href={at(id)}>{label}</a>)}
          <Link href="/about">About us</Link>
          <Link href="/support">Support</Link>
          <Link href="/whats-new">What&apos;s new</Link>
        </nav>
        <nav aria-label="Guides">
          <p className={styles.footerHead}>Guides</p>
          {GUIDE_LINKS.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <nav aria-label="Legal">
          <p className={styles.footerHead}>Legal</p>
          <Link href="/editorial-policy">Editorial policy</Link>
          <Link href="/privacy">Website privacy notice</Link>
          <CookieSettingsButton />
          <Link href="/app-privacy">App privacy policy</Link>
          <Link href="/terms">Terms of use</Link>
          <Link href="/us/consumer-health-data">US consumer health data notice</Link>
        </nav>
      </div>
      <div className={`${styles.wrap} ${styles.footerSmall}`}>
        <p>Steadie is a general wellness app. It does not diagnose, treat or monitor any medical condition, and it does not give advice about medication, doses or stopping treatment. Wegovy and Ozempic are trademarks of Novo Nordisk, and Mounjaro and Zepbound of Eli Lilly; Steadie isn&apos;t connected with either company.</p>
        {home ? <p id="ref-1">1. Wilding JPH, et al. Weight regain and cardiometabolic effects after withdrawal of semaglutide: the STEP 1 trial extension. Diabetes, Obesity and Metabolism. 2022;24(8):1553–1564.</p> : null}
        <p>© {new Date().getFullYear()} {ORG_NAME}</p>
        <RegionSwitch current={region} />
      </div>
    </footer>
  );
}

/** "UK · US": a plain link to /region, which remembers the choice and opens that home page. Nofollow, so search engines
 *  don't set it; robots.txt keeps them off /region too. */
function RegionSwitch({ current }: { current?: Region }) {
  const opt = (r: Region, label: string) => current === r
    ? <strong aria-current="page">{label}</strong>
    : <a href={`/region?to=${r}`} rel="nofollow">{label}</a>;
  return <p className={styles.regionSwitch} aria-label="Choose your country">Showing: {opt("uk", "UK")} · {opt("us", "US")}</p>;
}
