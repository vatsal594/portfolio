# Vatsal Savani portfolio draft

Run `npm start` in this folder, then visit http://127.0.0.1:4173/ in your browser. Python 3 runs the server. You can also run `python3 -m http.server 4173 --directory site --bind 127.0.0.1` directly.

The complete static site lives in `site/`. It needs no installation, compilation or remote services. Change wording and destinations in `site/index.html`. The project links use each article’s ID. Project descriptions remain available when JavaScript is disabled. The illustrations in the project cards use sample data.

LinkedIn is the main contact route. Before publishing, confirm role wording, the LinkedIn destination and employer approval for the work summaries. Serve only the contents of `site/`, including the font licenses.

The navigation and About section link to a one-page résumé in `site/Vatsal-Savani.pdf`. It downloads on demand. To edit it, update the public text in `art/resume.py` and run `python3 art/resume.py` with FontTools and ReportLab installed. Keep the original upload outside the site and the source archive.

## Optional checks and artwork

Run `python3 tests/portfolio.py` with Python Playwright and Chromium installed. Set CAPTURES to a directory if you want screenshots.

To regenerate the artwork, use `WIDTH=1500 SAMPLES=22 blender -b --python art/studio.py` in the root and then `sh art/optimize.sh studio.png` with ImageMagick. Only the two WebP files are used by the web page. If the camera moves, realign the SVG face and navigation targets.

The fonts come from Google Fonts’ Manrope and Space Grotesk families, licensed under the SIL Open Font License. The local Space Grotesk subset includes the greeting and a few additional letters. To extend it, use FontTools with the updated text, for example `pyftsubset art/font-sources/SpaceGrotesk.ttf --text="Hey, I’m" --flavor=woff --output-file=site/fonts/SpaceGrotesk.woff`.
