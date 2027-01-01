# Vatsal Savani portfolio

Run `npm start` in this folder, then visit http://127.0.0.1:4173/ in your browser. Python 3 runs the server. You can also run `python3 -m http.server 4173 --directory site --bind 127.0.0.1` directly.

The complete static site lives in `site/`. It needs no installation, compilation or remote services. Change wording and destinations in `site/index.html`. The project links use each article’s ID. Project descriptions remain available when JavaScript is disabled. The project art uses sample data. The full-size Margin IQ image is a screenshot of the app running locally with synthetic values.

LinkedIn is the main contact route. Before publishing, confirm role wording, the LinkedIn destination and employer approval for the work summaries. Serve only the contents of `site/`, including the font licenses.

The navigation and About section link to a two-page résumé in `site/Vatsal-Savani.pdf`. It downloads on demand. It is exported from a public copy of Vatsal’s Word résumé. Before replacing it, remove the phone number, email, client details and company financial figures. Keep the original outside this repository.

## Optional checks and artwork

Run `python3 tests/portfolio.py` with Python Playwright and Chromium installed. Set CAPTURES to a directory if you want screenshots.

To regenerate the artwork, use `WIDTH=1500 SAMPLES=22 blender -b --python art/studio.py` in the root and then `sh art/optimize.sh studio.png` with ImageMagick. The page chooses one of the two WebP renders for the poster. If the camera moves, realign the SVG face and navigation targets.

Plus Jakarta Sans and Caveat are local Google Fonts subsets under the SIL Open Font License. Font sources and their licenses are under `art/font-sources/` and `site/fonts/`. The Caveat subset covers the handwritten greeting and the desk annotation. Extend it when changing those strings.

Run `python3 art/share.py` to regenerate the social image from the current website. Run `python3 tests/accessibility.py /path/to/axe.min.js` for the optional automated WCAG checks with axe-core 4.14.1. The accessibility scan opens the 3D viewer and requires WebGL. Both use Playwright with Chromium.

## GitHub Pages

The production URL is [vatsal594.github.io/portfolio](https://vatsal594.github.io/portfolio/). GitHub Pages serves the root of the `gh-pages` branch with HTTPS enabled. Use `main` for source and edits. The publishing branch contains only the static build and its history.

After testing a change, commit and push it to `main`. From a clean checkout matching `origin/main`, run `npm run deploy` with Bash, Git, tar and Node 20 or newer. The command builds from the committed files, sets the full project URL, adds `.nojekyll` and pushes a fast-forward commit to `gh-pages` only when the output changes. Check the Pages deployment in GitHub Actions and verify the public URL. To roll back, revert the source change on `main`, test, push and run the same deployment command.

## Other static hosting

Use Node 20 or newer for `npm run build`. Set `SITE_URL` to the final HTTPS website address including any path prefix. The build writes canonical and social URLs, a sitemap and a robots file for that address. It also accepts Vercel’s production URL for projects without a custom domain. Without an address the site uses the share image in the public GitHub repository and omits the canonical URL.

Serve only `dist/` after the build. No analytics or tracking scripts are enabled. After deployment, verify the final URL and résumé download, and check the link preview on the destination platform.

## Interactive desk

The site ships a poster first. Choosing Explore in 3D requests a 72 KB local viewer and a 151 KB compressed mesh. The original illustration and links remain the fallback if WebGL, gzip decompression or the model is unavailable. Use a horizontal drag, the arrow controls or the keyboard to rotate. Home resets the camera and Escape leaves the viewer. Clicking a prop opens its section.

I compared [Three.js](https://github.com/mrdoob/three.js), [model-viewer](https://github.com/google/model-viewer), [OGL](https://github.com/oframe/ogl) and [Khronos sample models](https://github.com/KhronosGroup/glTF-Sample-Assets). OGL supports a custom CRT shader and picking the desk objects in one mesh. Keeping the Blender geometry means the interactive version matches the poster. No third-party models are included.

The committed viewer uses OGL 1.0.11 (Unlicense) and esbuild. To edit it, run `npm ci`, change `art/desk.js`, then run `npm run desk`. To rebuild the model, run `DESK_MESH=1 blender -b --python-exit-code 1 --python art/studio.py` from the project root. Run `python3 tests/desk.py` with a WebGL-capable Chromium installation to check both the viewer and its fallback.

**Take the tour** flies the camera to the four props with a short caption and a link to each section. With reduced motion the camera jumps instead. In dark mode the scene dims and the screen lights the keyboard. Edit the stops in `art/desk.js`.

The **Tap me** note on the illustration points to the computer, which opens the 3D view with a project on screen. If 3D is unavailable it links to Work. In the 3D view, tap the computer to show a project on its screen, and tap again for the next one. The pictures are drawn on a canvas by `art/screen.js` and use sample data. The screen remembers the case study read last. Keep the project names there the same as the headings in `site/index.html`.

## Table tennis

**Play me at table tennis** in Beyond Work loads a small game from `site/play.js`, `site/game.js` and `site/extras.css`. All shapes are generated in `art/game.js`. Rebuild with `npm run game`. Move with a pointer, a finger or the arrow keys, and press Escape to leave. The best rally stays in the visitor’s browser. Run `python3 tests/play.py` to check the game, tour and theme change.

## Radio

The **Radio** button creates a one-second Web Audio tuning effect locally on activation. Its meter works in the illustration and the 3D view. The orange radio still opens Contact. With reduced motion the meter stays still and the reset wink is disabled.

## Performance review

Run Lighthouse against the public URL once with the default mobile profile and again with `--preset=desktop`. Use the same Chromium installation for both. Record the build, scores and timings in [PLAN.md](PLAN.md). Check the deployed HTML, share image, PDF and sitemap separately. The project URL has a path prefix. Only a robots file served at the host root controls crawler rules. A Lighthouse SEO score cannot establish whether Google has indexed the page.
