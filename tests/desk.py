"""Exercise the optional desk with real WebGL, touch, keyboard and a missing model."""
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

site = Path(__file__).resolve().parents[1] / 'site'
with ThreadingHTTPServer(('127.0.0.1',0), partial(SimpleHTTPRequestHandler, directory=str(site))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        errors = []
        for mobile in (True,False):
            page=browser.new_page(viewport={'width':390 if mobile else 1440,'height':900},
                                  is_mobile=mobile,has_touch=mobile,reduced_motion='reduce')
            page.on('pageerror',lambda e:errors.append(str(e)))
            paths=[]
            page.on('request',lambda req:paths.append(req.url.split('/')[-1]))
            page.goto(url)
            if mobile:
                page.locator('.menu').tap()
                page.locator('nav a[href="#experience"]').tap()
                expect(page).to_have_url(url+'#experience')
                expect(page.locator('.menu')).to_have_attribute('aria-expanded','false')
                page.locator('footer a').tap()
            page.locator('.keys').click()
            expect(page).to_have_url(url+'#experience')
            page.locator('footer a').click()
            assert 'orbit.js' not in paths and 'desk.bin' not in paths
            start=page.locator('.start-desk')
            start.click()
            canvas=page.locator('canvas')
            expect(canvas).to_be_visible(timeout=10000)
            assert 'desk.bin' in paths
            first=canvas.screenshot()
            page.keyboard.press('ArrowRight')
            assert canvas.screenshot()!=first
            page.keyboard.press('Home')
            box=canvas.bounding_box()
            center={'x':box['width']*.43,'y':box['height']*.42}
            if mobile:
                canvas.tap(position=center)
            else:
                x=box['x']+center['x']
                y=box['y']+center['y']
                page.mouse.move(x,y)
                page.mouse.down()
                page.mouse.move(x+125,y,steps=5)
                page.mouse.up()
                assert page.url.endswith('#top')
                page.locator('[data-turn="0"]').click()
                canvas.click(position=center)
            expect(page).to_have_url(url+'#work')
            page.locator('.finish').click()
            expect(start).to_be_visible()
            expect(canvas).to_have_count(0)
            start.click()
            expect(canvas).to_be_visible()
            page.keyboard.press('Escape')
            expect(start).to_be_focused()
            page.route('**/desk.bin', lambda r:r.abort())
            start.click()
            expect(page.locator('.desk-tools [role=status]')).to_contain_text('unavailable')
            expect(page.locator('picture')).to_be_visible()
            page.close()
            print('Touch' if mobile else 'Mouse', 'desk passed')
        assert not errors,errors
        browser.close()
    server.shutdown()
