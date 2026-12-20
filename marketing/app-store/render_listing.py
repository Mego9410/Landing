"""Renders the App Store iPhone screenshots (UK and US) from the plain app screens in source/.

Same layout as designs/brand/Steadie App Store Assets.dc.html, with the December 2026 ad-readiness copy:
the UK set never mentions jabs, injections or prescribers (ASA guidance on prescription-only medicines),
slide 2 leads with Habit Only mode, no screen shows a weight or the prescriber card (nine slides), and slide 10 shows the real prices (the £1.99 launch price has ended).

    python3 marketing/app-store/render_listing.py     # needs: pip install playwright pillow; playwright install chromium
Writes listing/6.3 and listing/6.9 (UK) and listing/us/6.3 and listing/us/6.9 (US).
"""
import pathlib
from PIL import Image
from playwright.sync_api import sync_playwright

HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[1]
FONTS = ROOT / "node_modules/@expo-google-fonts"
SRC = HERE / "source"

MARK = '<svg viewBox="22 18 56 76" width="{w}" height="{h}"><g transform="rotate(-12 50 80)"><path d="M50 24 C66 24 74 44 74 59 C74 72 63 80 50 80 C37 80 26 72 26 59 C26 44 34 24 50 24 Z" fill="#FBF1E4"></path><circle cx="50" cy="64" r="7" fill="#DE6F44"></circle></g><rect x="31" y="85" width="38" height="5" rx="2.5" fill="#FBF1E4" opacity=".55"></rect></svg>'
WORD = '<div style="font-family:Nunito;font-weight:800;font-size:{s}px;line-height:1;letter-spacing:-0.035em;color:#FBF1E4;display:flex;align-items:baseline;padding-bottom:8px"><span>stead</span><span style="position:relative;letter-spacing:0;margin-right:-0.035em">ı<span style="position:absolute;left:50%;top:0.1em;width:0.16em;height:0.16em;margin-left:-0.08em;border-radius:50%;background:#FBF1E4"></span></span><span>e</span></div>'

COPY = {
    "uk": {
        "hero_sub": "A calm 12-month plan to keep the weight off, built around small daily habits.",
        "price": "7 days free, then £12.99 a month or £69.99 a year",
        "plan": ("A calm plan for your first year", "Three phases, Land, Settle and Steady, at your own pace."),
        "care": ("Your GP stays in charge", "A one-page summary to share. Never medical advice."),
    },
    "us": {
        "hero_sub": "The calm 12-month plan for life after GLP-1.",
        "price": "7 days free, then $14.99 a month or $79.99 a year",
        "plan": ("A year of support after GLP-1", "Three phases, Land, Settle and Steady, at your own pace."),
        "care": ("Your doctor stays in charge", "A one-page summary to share. Never medical advice."),
    },
}

# (file name, background, headline, line, source screen, sub-line colour)
def slides(c):
    return [
        ("01-hero", None, None, None, "01-today.png", None),
        ("02-habit-only", "#E3DBF2", "Hide the scale. Keep the habits.", "Habit Only mode hides weight completely. Three small habits a week, never a telling-off.", "07-week.png", "#55506A"),
        ("03-plan", "#F8D8C4", c["plan"][0], c["plan"][1], "06-plan.png", "#5B4E55"),
        ("05-strength", "#D3E5EF", "Strength for every body", "25-minute sessions at home, shown by someone like you.", "03-run.png", "#4A5863"),
        ("06-meals", "#D3E6D9", "Meals easier than a takeaway", "A week of meals planned, with leftovers and a takeaway night built in.", "02-meals.png", "#4A5C50"),
        ("07-shopping", "#F5E5B5", "One shopping list for the week", "Every ingredient added up across every meal that uses it.", "08-shopping.png", "#5E5338"),
        ("08-recipes", "#F8D8C4", "Recipes that suit how you eat", "Swaps for vegetarian, vegan, gluten-free, halal, kosher and microwave-only.", "09-recipes.png", "#5B4E55"),
        ("09-checkins", "#D3E5EF", "See what shapes your steadier days", "A one-minute check-in each morning. Patterns build over a few weeks.", "05-insights.png", "#4A5863"),
        ("10-on-your-side", None, None, None, None, None),
    ]

def page(body):
    f = FONTS
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Fredoka;font-weight:600;src:url('file://{f}/fredoka/600SemiBold/Fredoka_600SemiBold.ttf')}}
@font-face{{font-family:Nunito;font-weight:700;src:url('file://{f}/nunito/700Bold/Nunito_700Bold.ttf')}}
@font-face{{font-family:Nunito;font-weight:800;src:url('file://{f}/nunito/800ExtraBold/Nunito_800ExtraBold.ttf')}}
html,body{{margin:0;padding:0}} body{{font-family:Nunito}}
</style></head><body>{body}</body></html>"""

def phone(src, top):
    return f'<div style="position:absolute;left:183px;top:{top}px;width:840px;padding:22px;box-sizing:border-box;background:#1F1C23;border-radius:124px;box-shadow:0 40px 90px rgba(60,35,30,.22)"><img src="file://{SRC / src}" style="display:block;width:100%;border-radius:104px"></div>'

def html_for(slide, c):
    name, bg, head, line, src, sub = slide
    box = 'style="width:1206px;height:2622px;position:relative;overflow:hidden;background:{}"'
    if name == "01-hero":
        return f'''<div {box.format("#DE6F44")}><div style="position:absolute;top:150px;left:100px;right:100px;display:flex;flex-direction:column;gap:44px">
<div style="display:flex;align-items:center;gap:18px">{MARK.format(w=62, h=84)}{WORD.format(s=76)}</div>
<div style="font:600 118px/1.02 Fredoka;color:#FFFFFF;letter-spacing:-0.01em;text-wrap:balance">Keep what you’ve worked for.</div>
<div style="font:700 46px/1.35 Nunito;color:#FFF6EC;text-wrap:pretty">{c["hero_sub"]}</div></div>{phone(src, 880)}</div>'''
    if name == "10-on-your-side":
        cards = [("No goal weight", "We help you hold steady. Never a telling-off."),
                 ("Numbers only if they help", "Habit Only mode hides weight entirely."),
                 c["care"],
                 ("Your data stays yours", "Kept private. Never sold, never used for ads.")]
        cards_html = "".join(f'<div style="background:#FBF1E4;border-radius:64px;padding:64px;display:flex;flex-direction:column;gap:14px"><div style="font:600 66px/1.15 Fredoka;color:#2A2530">{t}</div><div style="font:700 44px/1.35 Nunito;color:#5B4E55">{d}</div></div>' for t, d in cards)
        return f'''<div {box.format("#DE6F44")}><div style="position:absolute;top:0;bottom:420px;left:100px;right:100px;display:flex;flex-direction:column;justify-content:center;gap:110px">
<div style="font:600 128px/1.02 Fredoka;color:#FFFFFF;letter-spacing:-0.01em">On your side, all year</div><div style="display:flex;flex-direction:column;gap:36px">{cards_html}</div></div>
<div style="position:absolute;left:100px;right:100px;bottom:150px;display:flex;flex-direction:column;align-items:flex-start;gap:40px">
<div style="display:flex;align-items:center;gap:16px">{MARK.format(w=52, h=70)}{WORD.format(s=64)}</div>
<div style="font:700 36px/1 Nunito;color:#2A2530;background:#FFFFFF;border-radius:999px;padding:26px 36px;white-space:nowrap">{c["price"]}</div></div></div>'''
    return f'''<div {box.format(bg)}><div style="position:absolute;top:170px;left:100px;right:100px;display:flex;flex-direction:column;gap:30px">
<div style="font:600 104px/1.05 Fredoka;color:#2A2530;letter-spacing:-0.01em;text-wrap:balance">{head}</div>
<div style="font:700 46px/1.35 Nunito;color:{sub};text-wrap:pretty">{line}</div></div>{phone(src, 740)}</div>'''

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1206, "height": 2622})
        for region, c in COPY.items():
            base = HERE / "listing" / ("us" if region == "us" else "")
            d63, d69 = base / "6.3", base / "6.9"
            for d in (d63, d69):
                d.mkdir(parents=True, exist_ok=True)
                for old in d.glob("iphone-*.png"):
                    old.unlink()
            for s in slides(c):
                tmp = HERE / "_render.html"
                tmp.write_text(page(html_for(s, c)), encoding="utf-8")
                pg.goto(tmp.as_uri(), wait_until="load")
                pg.evaluate("document.fonts.ready")
                tmp.unlink()
                out63 = d63 / f"iphone-{s[0]}.png"
                pg.screenshot(path=str(out63), clip={"x": 0, "y": 0, "width": 1206, "height": 2622})
                im = Image.open(out63).convert("RGB")
                im.save(out63)
                big = im.resize((1290, 2805), Image.LANCZOS).crop((0, 4, 1290, 2800))
                big.save(d69 / f"iphone-{s[0]}.png")
        b.close()

if __name__ == "__main__":
    main()
