"""Smoke tests. Run with Python Playwright and Chromium. No web connection needed."""
import json
import os
import shutil
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright, expect

class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

site = Path(__file__).resolve().parents[1] / "site"
server = ThreadingHTTPServer(("127.0.0.1",0), partial(Handler, directory=str(site)))
Thread(target=server.serve_forever, daemon=True).start()
url = f"http://127.0.0.1:{server.server_port}/"

def check(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), page.viewport_size
    assert page.locator('header').evaluate('el => el.scrollWidth <= el.clientWidth + 2')
    assert [link.get_attribute('href') for link in page.locator('.profile').all()][1:] == ['https://github.com/vatsal594', 'tel:+918329351893', 'mailto:vatsalsavanicodes@gmail.com']
    for profile in ['.profile', '.network']:
        assert page.locator(profile).first.get_attribute('href') == 'https://www.linkedin.com/in/vatsalsavanicodes/'

def check_resume(page):
    assert not page.evaluate("performance.getEntriesByType('resource').some(e => e.name.endsWith('.pdf'))")
    for link in page.locator('.cv').all():
        with page.expect_download(timeout=5000) as event:
            link.click()
        file = event.value
        assert file.suggested_filename == 'Vatsal-Savani.pdf'
        assert file.path().read_bytes() == (site / file.suggested_filename).read_bytes()
    for summary in page.locator('summary').all():
        summary.click()
        expect(page.locator('details[open] p')).to_be_visible()
        summary.click()
        expect(page.locator('details[open]')).to_have_count(0)

def check_evidence(page):
    # A result and its attribution are readable before scrolling, even on a short phone.
    size = page.viewport_size
    for w, h in ([(320,568),(390,664)] if size['width'] < 600 else [(1440,900)]):
        page.set_viewport_size({'width':w, 'height':h})
        page.evaluate('scrollTo(0,0)')
        expect(page.locator('.proof')).to_be_in_viewport(ratio=1)
        expect(page.locator('.proof')).to_contain_text('by my estimate')
        assert page.locator('.proof').bounding_box()['height'] >= 44
    page.set_viewport_size(size)
    for outcome in page.locator('summary small').all():
        expect(outcome).to_be_visible()
    page.locator('.proof').click()
    expect(page.locator('dialog h2')).to_have_text('Margin IQ')
    expect(page.locator('dialog .timing + p')).to_be_in_viewport(ratio=1)
    page.keyboard.press('Escape')
    expect(page.locator('.proof')).to_be_focused()

def check_booking(page):
    # The chosen time carries over from the patient to the doctor, then the demo resets.
    page.locator('.times button').last.click()
    book = page.locator('.book')
    book.click()
    expect(page.locator('.times')).to_be_hidden()
    expect(page.locator('.visit')).to_contain_text('16:00')
    expect(page.locator('.visit em')).to_have_text('Booked')
    expect(book).to_be_focused()
    book.click()
    expect(page.locator('.visit em')).to_have_text('Completed')
    book.click()
    expect(page.locator('.visit')).to_be_hidden()
    expect(page.locator('.times button').last).to_have_attribute('aria-pressed','true')

def check_navigation(page):
    # The bar stays in view, marks the current section and never covers a heading.
    for name in ['experience','about','contact','work']:
        page.evaluate("id => document.getElementById(id).scrollIntoView({behavior:'instant'})", name)
        expect(page.locator('#sections [aria-current]')).to_have_attribute('href', '#'+name)
        expect(page.locator('.theme')).to_be_in_viewport(ratio=1)
        bar = page.locator('header').bounding_box()
        assert page.locator('#'+name+' h2').first.bounding_box()['y'] >= bar['y'] + bar['height']
    page.evaluate('scrollTo(0,0)')

def check_missing(browser):
    for width in [320,1440]:
        page = browser.new_page(viewport={'width':width,'height':800})
        page.goto(url+'404.html')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
        expect(page.locator('.pill')).to_be_in_viewport(ratio=1)
        page.locator('.pill').click()
        expect(page.locator('#name')).to_be_visible()
        page.close()

def capture(page, name):
    if os.getenv("CAPTURES"):
        page.screenshot(path=f"{os.environ['CAPTURES']}/{name}.png", full_page=True)

with sync_playwright() as pw:
    errors = []
    b = pw.chromium.launch(executable_path=shutil.which('chromium'))
    for w in [390, 1440]:
        mobile = w < 600
        page = b.new_page(viewport={"width":w,"height":844}, has_touch=mobile, is_mobile=mobile, reduced_motion='reduce')
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(url)
        page.evaluate('document.fonts.ready')
        check(page)
        assert page.evaluate("document.getAnimations().length===0")
        assert page.evaluate("document.querySelector('img').naturalWidth > 0")
        # The 3D code loads after the page and has its own limit in world.py.
        size = page.evaluate('performance.getEntriesByType("resource").concat(performance.getEntriesByType("navigation")).filter(e=>!e.name.endsWith("/world.js")).reduce((sum,e)=>sum+e.encodedBodySize,0)')
        print(w, 'bytes including HTML', size)
        assert size < (156000 if mobile else 195000)
        assert page.evaluate('performance.getEntriesByType("resource").every(e => e.name.startsWith(location.origin))')
        assert json.loads(page.locator('script[type="application/ld+json"]').text_content())['name'] == 'Vatsal Savani'
        assert page.locator('[property="og:image"]').get_attribute('content').endswith('/images/share.jpg')
        assert not page.evaluate("performance.getEntriesByType('resource').some(e=>e.name.endsWith('margin-iq.webp'))")
        capture(page, w)
        check_evidence(page)
        check_booking(page)
        check_navigation(page)
        price = page.locator('.live input')
        price.press('Home')
        expect(page.locator('#margin')).to_have_text('0% margin')
        price.press('End')
        expect(page.locator('#margin')).to_have_text('66.7% margin')
        page.locator('#switch-view').click()
        expect(page.locator('#quoted')).to_have_text('$36')
        page.locator('.open-study').click()
        expect(page.locator('dialog #quoted')).to_have_text('$36')
        shot = page.locator('dialog .screenshot img')
        shot.scroll_into_view_if_needed()
        shot.evaluate('el => el.decode()')
        assert shot.evaluate('el=>el.naturalWidth') == 1440
        page.keyboard.press('Escape')
        expect(page.locator('.live #partner')).to_be_visible()
        page.locator('#switch-view').click()
        expect(price).to_have_value('36')
        page.locator('.open-study').click()
        page.locator('.pager .next').click()
        expect(page.locator('dialog')).to_have_attribute('data-project','campaigns')
        expect(page.locator('dialog h2')).to_have_text('ResellerClub')
        page.locator('.choices button').last.click()
        expect(page.locator('.sale-art').last).to_be_visible()
        expect(page.locator('.sale-art').first).to_be_hidden()
        assert page.locator('.sale-art img').last.evaluate('image => image.decode().then(() => image.naturalWidth)') == 1100
        expect(page.locator('.decision')).to_contain_text('13 hero designs')
        page.locator('.pager .next').click()
        expect(page.locator('dialog h2')).to_have_text('Growth dashboard')
        expect(page.locator('.values')).to_have_text('640 visits · 32 registrations')
        page.locator('.bars button').nth(4).click()
        expect(page.locator('.values')).to_have_text('960 visits · 32 registrations')
        page.locator('.pager .prev').click()
        expect(page.locator('dialog h2')).to_have_text('ResellerClub')
        page.go_back()
        expect(page.locator('dialog')).to_be_hidden()
        page.locator('.timeline a').click()
        expect(page.locator('dialog h2')).to_have_text('Margin IQ')
        page.locator('.scenario').click()
        expect(page.locator('dialog #price')).to_have_value('20')
        expect(page.locator('#margin')).to_have_text('40% margin')
        expect(page.locator('#profit')).to_have_text('$8 profit')
        page.locator('#switch-view').click()
        expect(page.locator('#quoted')).to_have_text('$20')
        page.keyboard.press('Escape')
        expect(page.locator('.timeline a')).to_be_focused()
        check_resume(page)
        page.locator('.theme').click()
        page.reload()
        expect(page.locator('.theme')).to_have_attribute("aria-pressed","true")
        capture(page, str(w)+'dark')
        page.locator('.actions .pill').click()
        expect(page).to_have_url(url+'#work')
        page.get_by_label("List view").click()
        expect(page.locator('.cards')).to_have_class('cards list')
        check(page)
        page.locator('.preview').first.focus()
        page.keyboard.press('Enter')
        expect(page.locator('dialog')).to_be_visible()
        page.locator('#price').focus()
        page.keyboard.press('ArrowRight')
        expect(page.locator('#amount')).to_have_text('$16.50')
        expect(page.locator('#margin')).to_have_text('27.3% margin')
        capture(page, str(w)+'modal')
        page.locator('#switch-view').click()
        expect(page.locator('#quoted')).to_have_text('$16.50')
        expect(page.locator('#internal')).to_be_hidden()
        page.locator('#switch-view').click()
        expect(page.locator('#price')).to_be_visible()
        page.keyboard.press('Escape')
        expect(page.locator('dialog')).to_be_hidden()
        expect(page.locator('.preview').first).to_be_focused()
        page.go_forward()
        expect(page.locator('dialog')).to_be_visible()
        page.locator('.close').click()
        expect(page.locator('dialog')).to_be_hidden()
        page.get_by_label("Grid view").click()
        for n, name in enumerate(['Margin IQ','ResellerClub','Growth dashboard']):
            page.locator('h3 a').nth(n).click()
            expect(page.locator('dialog h2')).to_have_text(name)
            if n == 0:
                assert page.locator('dialog .source').get_attribute('href') == 'https://github.com/vatsal594/Margin-IQ'
            page.go_back()
            expect(page.locator('dialog')).to_be_hidden()
        page.locator('.story').click()
        expect(page.locator('dialog h2')).to_have_text('Margin IQ')
        page.keyboard.press('Escape')
        expect(page.locator('.story')).to_be_focused()
        page.goto(url+'#growth')
        expect(page.locator('dialog')).to_be_visible()
        page.mouse.click(2,2)
        expect(page).to_have_url(url+'#work')
        for width in [320,360,412,480,540,768,781,900,1024,1280,1920]:
            page.set_viewport_size({"width":width, "height":800})
            check(page)
        for sel,target in [('.plant','about'),('.radio','contact')]:
            page.locator(sel).click()
            expect(page).to_have_url(url+'#'+target)
        page.close()
    check_missing(b)
    for js in [True,False]:
        page = b.new_page(viewport={"width":320,"height":640},java_script_enabled=js, reduced_motion='reduce')
        page.route('**/images/*',lambda route:route.abort())
        page.goto(url)
        check(page)
        if js:
            expect(page.locator('.studio').first).to_be_hidden()
            page.locator('#contact').scroll_into_view_if_needed()
            expect(page.locator('.goodbye')).to_be_hidden()
            for link in page.locator('h3 a').all():
                link.click()
                expect(page.locator('dialog')).to_be_visible()
                page.locator('dialog .detail').evaluate('el => el.scrollTop = el.scrollHeight')
                expect(page.locator('.close')).to_be_in_viewport()
                assert page.locator('dialog').evaluate("el => el.scrollWidth <= el.clientWidth")
                page.locator('.close').click()
                expect(page.locator('dialog')).to_be_hidden()
        else:
            check_resume(page)
            expect(page.locator('.modes')).to_be_hidden()
            expect(page.locator('.theme')).to_be_hidden()
            expect(page.locator('.example')).to_be_hidden()
            expect(page.locator('.booking')).to_be_hidden()
            expect(page.locator('.detail')).to_have_count(3)
            for item in page.locator('.detail').all():
                expect(item).to_be_visible()
        page.close()
    b.close()
    assert not errors, errors
    print("Passed")
server.shutdown()
