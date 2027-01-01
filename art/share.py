"""Render the site’s title and illustration as a 1200 x 630 social preview."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import which
from threading import Thread
from playwright.sync_api import sync_playwright

site = Path(__file__).resolve().parents[1] / "site"
with ThreadingHTTPServer(("127.0.0.1", 0), partial(SimpleHTTPRequestHandler, directory=str(site))) as server:
    Thread(target=server.serve_forever, daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=which("chromium"))
        page = browser.new_page(viewport={"width": 1200, "height": 630}, reduced_motion="reduce")
        page.goto(f"http://127.0.0.1:{server.server_port}/")
        page.add_style_tag(content="""
            header, footer, main > :not(.hero), .actions, .hello, .note, .desk-tools {display:none}
            .hero {height:630px;padding:0;grid-template-columns:46% 54%}
            .wrap {width:88%}
            .studio {margin:0 0 0 -10%;width:119%}
            h1 {font-size:137px}
            .deck {font-size:25px;margin:36px 0 0;font-weight:660;color:var(--violet)}
        """)
        page.locator('.deck').evaluate("el=>el.textContent = 'Key accounts & partner success'")
        page.evaluate('document.fonts.ready')
        page.locator('.studio img').evaluate('img => img.decode()')
        page.screenshot(path=str(site/'images'/'share.jpg'), type="jpeg",quality=91)
        browser.close()
    server.shutdown()
