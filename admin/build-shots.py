#!/usr/bin/env python3
"""Phone screenshots of the app for the guide pages (guides/shots/*.jpg). Needs Playwright and Pillow."""
import io, os, subprocess, sys, time
from PIL import Image
from playwright.sync_api import sync_playwright
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
B = 'http://127.0.0.1:8765/'
srv = subprocess.Popen([sys.executable, '-m', 'http.server', '8765', '--bind', '127.0.0.1'], cwd=ROOT,
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1)
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_context(viewport={'width': 390, 'height': 760}, device_scale_factor=2, is_mobile=True,
                           has_touch=True, service_workers='block').new_page()
        pg.route('**/*', lambda r: r.continue_() if r.request.url.startswith(B) else r.abort())

        def shot(name, url=None):
            if url: pg.goto(B + url)
            pg.wait_for_timeout(1500)
            # the footer feedback bar is not part of the story
            pg.add_style_tag(content='#kyt-footer,.kyt-footer,footer{display:none!important}')
            img = Image.open(io.BytesIO(pg.screenshot())).convert('RGB').crop((0, 0, 780, 1420)).resize((520, 947))
            img.save(os.path.join(ROOT, 'guides/shots', name + '.jpg'), quality=82)
            print('shot', name)

        shot('ideas', 'curated_trips.html')
        pg.goto(B + 'curated_trips.html?city=varanasi'); pg.wait_for_timeout(1200)
        pg.get_by_text('Before you go', exact=False).first.evaluate("e => e.scrollIntoView({block:'start'})")
        shot('before-you-go')
        pg.goto(B + 'visited.html')
        pg.evaluate("""() => { for (const id of ['varanasi','ujjain','somnath','dwarka','tirupati','jaipur','udaipur','agra','hampi','goa','munnar','puri','amritsar']) PassportStore.unlockCity(id); }""")
        shot('passport', 'visited.html')
        pg.click('#btn-open-map-view'); shot('map')
        shot('plan', 'virtual_trip.html?quest=jyotirlinga')
        shot('trip', 'trip_detail.html?id=mumbai-udaipur-royal-lakes-sacred-mewar-3d')
        b.close()
finally:
    srv.kill()
