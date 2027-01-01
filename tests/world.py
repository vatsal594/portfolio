"""Check the 3D scenes: when they load, how they react, and the page without them."""
import re
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

site = Path(__file__).resolve().parents[1] / 'site'
SIZE = 260_000  # compressed bytes allowed for the 3D code

def drawn(page, selector):
    return page.evaluate('''s => { const c = document.querySelector(s + ' canvas'), x = c.getContext('2d');
      const d = x.getImageData(0, 0, c.width, c.height).data; let n = 0; for (let i = 3; i < d.length; i += 64) n += d[i] > 200; return n; }''', selector)
def go(page, selector, part=0):
    page.evaluate('''([s, part]) => { const e = document.querySelector(s); scrollTo({top:e.getBoundingClientRect().top + scrollY - 76 + part * (e.offsetHeight - innerHeight), behavior:'instant'}) }''', [selector, part])

with ThreadingHTTPServer(('127.0.0.1',0), partial(SimpleHTTPRequestHandler, directory=str(site))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    import gzip
    packed = len(gzip.compress((site / 'world.js').read_bytes()))
    print('3D code', packed, 'bytes compressed')
    assert packed < SIZE
    assert 'customProgramCacheKey' in (site.parent / 'art/keys.js').read_text(encoding='utf8')
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        for touch, motion in [(True,'no-preference'),(False,'no-preference'),(False,'reduce')]:
            page = browser.new_page(viewport={'width':390 if touch else 1280,'height':800}, has_touch=touch, is_mobile=touch, reduced_motion=motion)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.add_init_script("window.moved = 0; new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) moved += e.value }).observe({type:'layout-shift', buffered:true})")
            # Move the mouse the moment a scene starts listening, before it has been measured.
            page.add_init_script("const listen = window.addEventListener; window.addEventListener = function(type, ...rest) { listen.call(this, type, ...rest); if (type === 'pointermove') dispatchEvent(new PointerEvent(type, {pointerType:'mouse', clientX:200, clientY:200})) }")
            page.goto(url)
            page.wait_for_function("document.documentElement.dataset.world === 'ready'", timeout=30000)
            load = page.evaluate("[performance.getEntriesByType('navigation')[0].loadEventStart, performance.getEntriesByType('resource').find(e => e.name.endsWith('world.js')).startTime]")
            assert load[1] > load[0], load
            page.wait_for_timeout(600)
            assert drawn(page, '.floaters') > 20
            assert page.evaluate('moved') < .05, page.evaluate('moved')
            go(page, '.domains')
            page.wait_for_function("document.querySelector('.pile').dataset.moving === 'false'", timeout=20000)
            page.wait_for_timeout(1500)  # The keys glide in when they first come into view.
            assert drawn(page, '.pile') > 200
            if motion == 'reduce':
                expect(page.locator('.shake')).to_be_hidden()
            else:
                # A shake scatters the keys, then every one floats back into line.
                page.locator('.shake').click()
                page.wait_for_function("document.querySelector('.pile').dataset.moving === 'true'", timeout=5000)
                page.wait_for_function("document.querySelector('.pile').dataset.moving === 'false'", timeout=10000)
            items = page.locator('.timeline li')
            if motion == 'reduce':
                expect(page.locator('.road.pinned')).to_have_count(0)
                for i in range(3):
                    assert items.nth(i).evaluate('e => getComputedStyle(e).opacity') == '1'
            else:
                for part, i in [(0,0),(.5,1),(1,2)]:
                    go(page, '.road', part)
                    expect(items.nth(i)).to_have_class('now', timeout=8000)
                    expect(page.locator('.timeline .now')).to_have_count(1)
                    expect(page.locator('html.riding')).to_have_count(1)
                assert drawn(page, '.scene') > 200
                # Keyboard focus moves the journey to the chapter that holds the link.
                go(page, '.road')
                expect(items.nth(0)).to_have_class('now', timeout=8000)
                page.locator('.timeline a').focus()
                expect(items.nth(2)).to_have_class('now', timeout=8000)
                page.keyboard.press('Enter')
                expect(page.locator('dialog h2')).to_have_text('Margin IQ')
                page.keyboard.press('Escape')
            for card in ['#campaigns', '#growth']:
                page.locator(card).scroll_into_view_if_needed()
                page.wait_for_timeout(500)
                assert drawn(page, card + ' .model') > 200
            expect(page.locator('#growth .preview')).to_have_accessible_name(re.compile('Daily overview'))
            # The city starts at the real time in Mumbai and follows the slider.
            go(page, '.city')
            dial = page.locator('.dial')
            expect(dial).to_be_visible()
            now = page.evaluate("new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}).format(new Date())")
            minutes = lambda s: int(s[:2]) * 60 + int(s[3:])
            assert (minutes(now) - minutes(dial.locator('output').text_content())) % 1440 <= 1
            expect(dial.locator('.when')).to_have_text('Mumbai now')
            sky = "document.querySelector('.skyline').style.background"
            page.locator('#city-time').fill('720')
            expect(dial.locator('output')).to_have_text('12:00')
            expect(page.locator('#city-time')).to_have_attribute('aria-valuetext', '12:00')
            page.wait_for_timeout(2500)
            noon = page.evaluate(sky)
            page.locator('#city-time').fill('1320')
            page.wait_for_timeout(2500)
            assert page.evaluate(sky) != noon
            assert drawn(page, '.skyline') > 200
            dial.locator('.reset').click()
            expect(dial.locator('.when')).to_have_text('Mumbai now')
            expect(dial.locator('.reset')).to_be_hidden()
            expect(page.locator('#city-time')).to_be_focused()
            box = dial.bounding_box()
            assert box['x'] >= 0 and box['x'] + box['width'] <= page.viewport_size['width']
            go(page, '#beyond')
            page.wait_for_timeout(300)
            assert drawn(page, '.gear.weights') > 20 and drawn(page, '.gear.paddle') > 20
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not errors, errors
            print('Touch' if touch else 'Mouse', motion, '3D passed')
            page.close()
        # Without WebGL the same content is plain and complete.
        page = browser.new_page(viewport={'width':1280,'height':800})
        page.add_init_script("HTMLCanvasElement.prototype.getContext = (get => function(kind, ...rest) { return /webgl/.test(kind) ? null : get.call(this, kind, ...rest) })(HTMLCanvasElement.prototype.getContext)")
        page.goto(url)
        expect(page.locator('.road.pinned')).to_have_count(0, timeout=15000)
        expect(page.locator('.shake')).to_be_hidden()
        for i in range(3):
            assert page.locator('.timeline li').nth(i).evaluate('e => getComputedStyle(e).opacity') == '1'
        expect(page.locator('.bat')).to_be_visible()
        expect(page.locator('.city')).to_be_hidden()
        for art in ['.festival', '.chart']:
            assert page.locator(art).first.evaluate('e => getComputedStyle(e).opacity') == '1'
        # The 3D code arriving must never move the page under the visitor.
        quiet = browser.new_page(viewport={'width':1280,'height':800})
        quiet.route('**/world.js', lambda r: None)
        quiet.goto(url)
        quiet.wait_for_timeout(500)
        waiting = quiet.evaluate('document.documentElement.scrollHeight')
        loaded = browser.new_page(viewport={'width':1280,'height':800})
        loaded.goto(url)
        loaded.wait_for_function("document.documentElement.dataset.world === 'ready'", timeout=30000)
        assert abs(waiting - loaded.evaluate('document.documentElement.scrollHeight')) < 3
        print('No WebGL passed')
        browser.close()
    server.shutdown()
