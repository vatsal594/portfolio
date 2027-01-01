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
            page.add_init_script("""window.audioSessions=[];
                const Audio = window.AudioContext;
                window.AudioContext=class extends Audio {
                  constructor(){super();window.audioSessions.push(this)}
                }""")
            page.goto(url)
            assert page.evaluate('audioSessions.length') == 0
            typing=page.locator('.tune')
            if mobile:
                typing.tap()
            else:
                typing.press('Enter')
            expect(page.locator('.wave')).to_be_visible()
            assert page.evaluate('document.getAnimations().length') == 0
            page.wait_for_function("audioSessions.length===1 && audioSessions[0].state==='closed'")
            expect(page.locator('.wave')).to_be_hidden()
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
            canvas=page.locator('.studio canvas')
            expect(canvas).to_be_visible(timeout=10000)
            assert 'desk.bin' in paths
            # Compare the model above the controls, excluding button focus and hover.
            def model_frame():
                rect=canvas.bounding_box()
                rect['height']*=.77
                return page.screenshot(clip=rect)
            first=model_frame()
            typing.click()
            expect(page.locator('.studio.tuning')).to_have_count(1)
            page.wait_for_function("audioSessions.length===2 && audioSessions[1].state==='closed'")
            expect(page.locator('.studio.tuning')).to_have_count(0)
            assert model_frame()==first
            page.keyboard.press('ArrowRight')
            assert model_frame()!=first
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
            # The computer shows projects in place, and the open button reaches the case study.
            expect(page.locator('.guide p')).to_contain_text('Margin IQ')
            page.locator('.open-stop').click()
            expect(page).to_have_url(url+'#margin-iq')
            page.keyboard.press('Escape')
            expect(page.locator('.open-stop')).to_be_focused()
            page.locator('[data-turn="0"]').click()
            expect(page.locator('.open-stop')).to_be_hidden()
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
            expect(page.locator('.hero picture')).to_be_visible()
            page.locator('.crt').click()
            expect(page).to_have_url(url+'#work')
            page.close()
            print('Touch' if mobile else 'Mouse', 'desk passed')
        assert not errors,errors
        browser.close()
    server.shutdown()
