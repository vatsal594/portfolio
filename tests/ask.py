"""Check the written answers, their links and the playable notes."""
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
        for width, height, motion in [(320,568,'no-preference'),(390,844,'reduce'),(1280,780,'no-preference')]:
            touch = width < 600
            page = browser.new_page(viewport={'width':width,'height':height}, has_touch=touch, is_mobile=touch, reduced_motion=motion)
            errors = []
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.goto(url)
            assert not page.evaluate("performance.getEntriesByType('resource').some(e=>e.name.endsWith('ask.js'))")
            ask, box = page.locator('.ask-me'), page.locator('dialog.ask')
            ask.click()
            expect(box).to_be_visible()
            expect(page.locator('#ask-title')).to_be_focused()
            questions = page.locator('.questions button')
            for i in range(5):
                questions.nth(i).click()
                expect(page.locator('.more')).to_be_visible()
                assert page.locator('.reply').text_content() == page.locator('.said').text_content()
                assert box.evaluate('el => el.scrollWidth <= el.clientWidth')
            expect(page.locator('.more')).to_have_attribute('href', 'https://www.linkedin.com/in/vatsalsavanicodes/')
            questions.nth(1).click()
            expect(page.locator('.said')).to_contain_text('by my estimate')
            # A new question replaces an answer that is still typing.
            questions.nth(0).click()
            questions.nth(4).click()
            expect(page.locator('.reply')).to_have_text('Message me on LinkedIn, or find my email and number under Let’s talk.')
            page.keyboard.press('3')
            assert box.get_attribute('data-note') is None
            questions.last.click()
            page.locator('.notes button').first.click()
            expect(box).to_have_attribute('data-note', '1')
            page.keyboard.press('8')
            expect(box).to_have_attribute('data-note', '8')
            # Following the glowing key plays a whole song, then the screen names it.
            for name in ('Jingle Bells', 'Happy Birthday', 'Ode to Joy'):
                for _ in range(40):
                    if not page.locator('.notes .next').count(): break
                    page.locator('.notes .next').evaluate('key => key.click()')
                expect(page.locator('.reply')).to_have_text('You just played ' + name + '!')
                page.locator('.encore .sing').click()
                page.locator('.encore .other').click()
                expect(page.locator('.encore')).to_be_hidden()
                expect(page.locator('.notes .next')).to_be_focused()
            page.keyboard.press('Escape')
            expect(box).to_have_count(0)
            expect(ask).to_be_focused()
            # Links leave the screen and land on the right part of the page.
            ask.click()
            questions.nth(1).click()
            page.locator('.more').click()
            expect(box).to_have_count(0)
            expect(page.locator('dialog h2')).to_have_text('Margin IQ')
            page.keyboard.press('Escape')
            page.evaluate("document.querySelector('#about').scrollIntoView({block:'center',behavior:'instant'})")
            page.locator('.buddy-face').click()
            page.locator('.buddy-ask').click()
            expect(box).to_be_visible()
            page.locator('.ask .close').click()
            expect(page.locator('.buddy-face')).to_be_focused()
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not errors, errors
            print(width, motion, 'ask passed')
            page.close()
        browser.close()
    server.shutdown()
