"""Check the desk companion: when it loads, how it reacts, and that it can be dismissed."""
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
        for mobile, motion in [(True,'no-preference'),(False,'no-preference'),(False,'reduce')]:
            page = browser.new_page(viewport={'width':390 if mobile else 1280,'height':780}, has_touch=mobile, is_mobile=mobile, reduced_motion=motion)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(url)
            assert not page.evaluate("performance.getEntriesByType('resource').some(e=>e.name.endsWith('buddy.js'))")
            def go(selector):
                page.evaluate("s => document.querySelector(s).scrollIntoView({block:'center',behavior:'instant'})", selector)
            buddy, face = page.locator('.buddy'), page.locator('.buddy-face')
            go('#margin-iq')
            expect(buddy).to_be_visible()
            page.locator('#price').press('Home')
            expect(buddy).to_have_attribute('data-face', 'sad')
            page.locator('#price').press('End')
            expect(buddy).to_have_attribute('data-face', 'smile')
            go('.also')
            page.locator('.book').click()
            expect(buddy).to_have_attribute('data-face', 'happy')
            page.locator('.book').click()
            expect(buddy).to_have_attribute('data-face', 'love')
            expect(buddy).to_have_attribute('data-face', 'smile')
            go('#about')
            face.click()
            expect(page.locator('.buddy-note')).to_contain_text('in Mumbai right now')
            page.keyboard.press('Escape')
            expect(page.locator('.buddy-note')).to_be_hidden()
            expect(face).to_be_focused()
            face.click()
            go('#beyond')
            expect(page.locator('.buddy-note')).to_be_hidden()
            expect(buddy).to_have_attribute('data-face', 'happy')
            # It returns to the last desk, whose screen is never left blank.
            go('.goodbye')
            expect(buddy).to_be_hidden()
            expect(page.locator('.goodbye .face')).to_have_css('opacity', '1')
            go('.hero .studio')
            expect(buddy).to_be_hidden()
            go('#about')
            expect(buddy).to_be_visible()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            face.click()
            page.get_by_role('button', name='Hide me').click()
            expect(buddy).to_be_hidden()
            expect(page.locator('.brand')).to_be_focused()
            go('.goodbye')
            expect(page.locator('.goodbye .face')).to_have_css('opacity', '1')
            page.reload()
            go('#about')
            page.wait_for_timeout(400)
            expect(buddy).to_have_count(0)
            assert not errors, errors
            print('Touch' if mobile else 'Mouse', motion, 'buddy passed')
            page.close()
        browser.close()
    server.shutdown()
