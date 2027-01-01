"""Optional local axe scan. Supply the installed axe.min.js path as argument 1."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
import sys
from threading import Thread
from playwright.sync_api import sync_playwright

site = Path(__file__).resolve().parents[1] / 'site'
failures = []
def check(page, state):
    results = page.evaluate("""async () => (await axe.run({
        runOnly: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']
    })).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])""")
    print(state, results or 'passed')
    failures.extend(results)

with ThreadingHTTPServer(('127.0.0.1',0), partial(SimpleHTTPRequestHandler, directory=str(site))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=which('chromium'))
        page = browser.new_page(viewport={'width':390,'height':844}, reduced_motion='reduce')
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        page.add_script_tag(path=sys.argv[1])
        check(page,'phone')
        page.locator('.menu').click()
        check(page,'mobile navigation')
        page.keyboard.press('Escape')
        page.locator('.ask-me').click()
        page.locator('.questions button').nth(1).click()
        page.locator('.more').wait_for()
        check(page,'ask')
        page.locator('.questions button').last.click()
        check(page,'ask notes')
        page.keyboard.press('Escape')
        page.locator('.start-desk').click()
        page.locator('.studio canvas').wait_for(state='visible',timeout=10000)
        check(page,'desk controls')
        page.locator('.guide button').nth(1).click()
        check(page,'desk tour')
        page.locator('.finish').click()
        page.locator('#switch-view').click()
        check(page,'partner quote')
        page.locator('#switch-view').click()
        for link in page.locator('h3 a').all():
            title = link.inner_text()
            link.click()
            check(page,title)
            page.keyboard.press('Escape')
            page.locator('dialog').wait_for(state='hidden')
        page.locator('.play').click()
        page.locator('.court canvas').wait_for(state='visible',timeout=10000)
        check(page,'table tennis')
        page.locator('.leave').click()
        page.evaluate("document.querySelector('#about').scrollIntoView({block:'center',behavior:'instant'})")
        page.locator('.buddy-face').click()
        check(page,'companion')
        page.locator('.theme').click()
        page.set_viewport_size({'width':1440,'height':900})
        check(page,'dark')
        page.keyboard.press('Escape')
        page.evaluate("document.querySelector('#about').scrollIntoView({block:'center',behavior:'instant'})")
        page.locator('.buddy-face').click()
        check(page,'dark companion')
        page.get_by_label('List view').click()
        check(page,'list')
        browser.close()
    server.shutdown()
assert not failures, failures
