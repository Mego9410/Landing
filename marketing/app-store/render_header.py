"""Renders the App Store product page header (3840 x 1646) from the plain app screens in source/.

One header is used in every country, so it follows the UK rules: no jabs, injections or prescribers, and no weight.

    python3 marketing/app-store/render_header.py     # needs the same tools as render_listing.py
"""
from PIL import Image
from playwright.sync_api import sync_playwright
from render_listing import HERE, MARK, SRC, WORD, page

W, H = 1920, 823

def phone(src, left, top, width, turn, z):
    return (f'<div style="position:absolute;left:{left}px;top:{top}px;width:{width}px;padding:9px;box-sizing:border-box;'
            f'background:#1F1C23;border-radius:{width * .148:.0f}px;box-shadow:0 18px 40px rgba(60,35,30,.25);transform:rotate({turn}deg);z-index:{z}">'
            f'<img src="file://{SRC / src}" style="display:block;width:100%;border-radius:{width * .124:.0f}px"></div>')

BODY = f'''<div style="width:{W}px;height:{H}px;position:relative;overflow:hidden;background:#DE6F44">
<div style="position:absolute;left:150px;top:210px;width:760px;display:flex;flex-direction:column;gap:34px">
<div style="display:flex;align-items:center;gap:16px">{MARK.format(w=40, h=54)}{WORD.format(s=60)}</div>
<div style="font:600 98px/.98 Fredoka;color:#FFFFFF;letter-spacing:-0.01em">Keep what you’ve worked for.</div>
<div style="font:700 36px/1.3 Nunito;color:#FFF6EC;text-wrap:balance">A calm 12-month plan to keep the weight off.</div></div>
{phone("06-plan.png", 1070, 165, 290, -5, 1)}{phone("05-insights.png", 1540, 165, 290, 5, 1)}{phone("01-today.png", 1290, 84, 330, 0, 2)}</div>'''

def main():
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
        tmp = HERE / "_render.html"
        tmp.write_text(page(BODY), encoding="utf-8")
        pg.goto(tmp.as_uri(), wait_until="load")
        pg.evaluate("document.fonts.ready")
        tmp.unlink()
        out = HERE / f"header-{W * 2}x{H * 2}.png"
        pg.screenshot(path=str(out))
        Image.open(out).convert("RGB").save(out)
        b.close()

if __name__ == "__main__":
    main()
