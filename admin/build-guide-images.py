#!/usr/bin/env python3
"""Make guides/img/<page>.jpg (1200x630), the picture shown when a guide is shared: the headline beside a real app screen.
Run `node admin/build-guides.mjs` first. Needs Playwright."""
import base64, glob, html, os, re
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOT = {'plan-a-trip-day-by-day': 'plan', 'trip-ideas-across-india': 'ideas', 'before-you-go-temples-monuments': 'before-you-go',
        'offline-trip-companion': 'trip', 'travel-memories': 'passport', 'india-travel-passport': 'map',
        'travel-bucket-list-quests': 'plan', 'index': 'passport'}
data = lambda p: base64.b64encode(open(os.path.join(ROOT, p), 'rb').read()).decode()
os.makedirs(os.path.join(ROOT, 'guides/img'), exist_ok=True)
# the app's own logo, on the same white badge and blue band as its home page
LOGO = f"<span style='display:inline-block;background:#fff;border-radius:20px;padding:10px 18px;line-height:0'><img src='data:image/jpeg;base64,{data('icons/KYT.jpg')}' style='position:static;height:64px;width:auto;border:0;border-radius:0;box-shadow:none;transform:none'></span>"
BAND = 'linear-gradient(165deg,#1E3A8A 0%,#1D4ED8 55%,#2563EB 100%)'
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1200, 'height': 630})
    for path in sorted(glob.glob(os.path.join(ROOT, 'guides/*.html')) + glob.glob(os.path.join(ROOT, 'quests/*.html'))):
        s = open(path, encoding='utf-8').read()
        m = re.search(r'name="kyt-card" content="([^"]*)" data-hook="([^"]*)" data-label="([^"]*)" data-accent="([^"]*)" data-image="([^"]*)"', s)
        card, hook, label, accent, image = [html.unescape(x) for x in m.groups()]
        e = html.escape
        if image.startswith('quest-'):
            places = html.unescape(re.search(r'data-places="([^"]*)"', s).group(1))
            pg.set_content(f"""<!doctype html><meta charset=utf-8><style>
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:{BAND};position:relative;overflow:hidden;color:#fff;font-family:'Plus Jakarta Sans',Arial,'DejaVu Sans',sans-serif;padding:64px 72px}}
.k{{font-weight:800;font-size:26px;letter-spacing:.16em;text-transform:uppercase;opacity:.85}}h1{{margin-top:28px;font-size:64px;line-height:1.1}}
h2{{margin-top:20px;font-size:34px}}p{{margin-top:24px;font-size:26px;line-height:1.5;opacity:.92}}.u{{position:absolute;left:72px;bottom:36px;font-weight:800;font-size:28px}}
</style><div class=k>{e(label)}</div><h1>{e(hook)}</h1><h2>{e(card)}</h2><p>{e(places)}</p><div class=u>{LOGO}<span style="margin-left:22px;vertical-align:18px">vividnova.com/kyt/quests</span></div>""")
            pg.wait_for_timeout(100)
            pg.screenshot(path=os.path.join(ROOT, 'guides/img', image + '.jpg'), type='jpeg', quality=82)
            continue
        if path.endswith(os.path.join('quests', 'index.html')): continue
        pg.set_content(f"""<!doctype html><meta charset=utf-8><style>
*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:{BAND};position:relative;overflow:hidden;color:#fff;font-family:'Plus Jakarta Sans',Arial,'DejaVu Sans',sans-serif}}
.k{{position:absolute;left:72px;top:70px;font-weight:800;font-size:26px;letter-spacing:.16em;text-transform:uppercase;opacity:.85}}
.m{{position:absolute;left:72px;width:690px;top:150px}}h1{{font-size:68px;line-height:1.1}}p{{margin-top:28px;font-size:32px;line-height:1.4;opacity:.93}}
.u{{position:absolute;left:72px;bottom:40px;font-weight:800;font-size:30px}}
img{{position:absolute;right:70px;top:64px;width:336px;border:10px solid #0f172a;border-radius:38px;transform:rotate(4deg);box-shadow:0 30px 60px rgba(0,0,0,.35)}}
</style><div class=k>{e(label)}</div><div class=m><h1>{e(hook)}</h1><p>{e(card)}</p></div>
<div class=u>{LOGO}<span style="margin-left:22px;vertical-align:18px">vividnova.com/kyt</span></div><img src="data:image/jpeg;base64,{data('guides/shots/' + SHOT[image] + '.jpg')}">""")
        pg.wait_for_timeout(200)
        pg.screenshot(path=os.path.join(ROOT, 'guides/img', image + '.jpg'), type='jpeg', quality=85)
        print('card', image)
    b.close()
