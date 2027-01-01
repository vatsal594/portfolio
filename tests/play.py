"""Check the table tennis game, desk tour and theme change in a WebGL browser."""
import re
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

site = Path(__file__).resolve().parents[1] / 'site'
LAZY = ('play.js','game.js','extras.css','orbit.js','desk.bin')
with ThreadingHTTPServer(('127.0.0.1',0), partial(Handler, directory=str(site))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which('chromium'))
        errors = []
        for mobile in (True,False):
            page = browser.new_page(viewport={'width':390 if mobile else 1440,'height':844},
                                    is_mobile=mobile, has_touch=mobile)
            page.on('pageerror', lambda e: errors.append(str(e)))
            paths = []
            page.on('request', lambda r: paths.append(r.url.split('/')[-1]))
            page.goto(url)
            page.wait_for_load_state('networkidle')
            assert not set(LAZY) & set(paths), paths
            assert ('pointer.js' in paths) == (not mobile)
            play = page.locator('.play')
            play.click()
            game = page.locator('.game')
            court = page.locator('.court canvas')
            expect(court).to_be_visible(timeout=10000)
            page.wait_for_timeout(600)
            box = court.bounding_box()
            for _ in range(160):
                land = float(game.get_attribute('data-land'))
                page.mouse.move(box['x']+box['width']*(land/2.1+1)/2, box['y']+box['height']*.7)
                if int(game.get_attribute('data-rally')) >= 3: break
                page.wait_for_timeout(50)
            assert int(game.get_attribute('data-rally')) >= 3
            page.mouse.move(box['x']+1, box['y']+box['height']*.7)
            again = page.locator('.again')
            expect(again).to_be_visible(timeout=15000)
            expect(again).to_be_focused()
            expect(game.locator('[role=status]')).to_contain_text('New best')
            again.click()
            expect(game).to_have_attribute('data-rally','0')
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
            page.keyboard.press('ArrowLeft')
            page.keyboard.press('Escape')
            expect(game).to_have_count(0)
            expect(play).to_be_focused()

            page.locator('.start-desk').click()
            step = page.locator('.guide button').nth(1)
            expect(step).to_have_text('Take the tour', timeout=10000)
            step.click()
            words = page.locator('.guide p')
            swap = page.get_by_role('button', name='Next project')
            for name in ('Margin IQ','ResellerClub','dashboard'):
                expect(words).to_contain_text(name)
                swap.click()
            expect(words).to_contain_text('Margin IQ')
            page.locator('.open-stop').click()
            expect(page.locator('dialog h2')).to_have_text('Margin IQ')
            page.locator('.pager .next').click()
            page.keyboard.press('Escape')
            # Back at the desk, the computer shows the project read last.
            expect(words).to_contain_text('ResellerClub')
            expect(page.locator('.open-stop')).to_be_focused()
            expect(swap).to_be_visible()
            for target in ('experience','about','contact'):
                step.click()
                expect(swap).to_be_hidden()
                expect(page.locator('.open-stop')).to_have_text('Open '+target)
            expect(step).to_have_text('End tour')
            page.locator('.open-stop').click()
            expect(page).to_have_url(url+'#contact')
            page.locator('.finish').click()
            # The prompt on the illustration opens the projects in one tap.
            expect(page.locator('.note')).to_have_text('Tap me')
            page.locator('.crt').click()
            expect(words).to_contain_text('ResellerClub', timeout=10000)
            expect(swap).to_be_visible()
            page.locator('.theme').click()
            expect(page.locator('html')).to_have_class(re.compile(r'\bnight\b'))
            page.close()
            print('Touch' if mobile else 'Mouse', 'play passed')
        assert not errors, errors
        browser.close()
    server.shutdown()
