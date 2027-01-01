# Vatsal Savani

[Visit the portfolio](https://vatsal594.github.io/portfolio/)

A mobile-first portfolio about domain and hosting partnerships. Tap the computer to see projects on its screen, the keyboard for experience, the plant for a biography or the radio for contact links. Choose **Explore in 3D** to rotate the desk or take a tour of it, and try a rally of table tennis in Beyond Work.

The case studies let visitors price a domain and preview a quote, compare seasonal promotions, and explore a week of sample traffic and registration data.

![Vatsal Savani’s studio](site/images/share.jpg)

## Run locally

The 3D scenes live in `art/kit.js`, `keys.js`, `journey.js`, `globe.js`, `gear.js`, `athlete.js`, `net.js`, `talk.js`, `projects.js`, `mumbai.js`, `finish.js` (surfaces, bloom and color grading) and `world.js`. They use three.js (MIT, see `site/world-LICENSE.txt`). Run `npm install` and `npm run world` to rebuild `site/world.js`. It loads after the page, and visitors without WebGL get a plain version.

Run `npm start` and open http://127.0.0.1:4173/. The script uses Python 3. You can also serve `site/` directly. The website uses plain HTML, CSS and JavaScript with local fonts and images.

- [Project tracker](PLAN.md)
- [Design notes and references](DESIGN-NOTES.md)
- [Browser tests, assets and static hosting](BUILD.md)
- [Margin IQ](https://github.com/vatsal594/Margin-IQ)
- [LinkedIn](https://www.linkedin.com/in/vatsalsavanicodes/)

## History and rollback

Updates go to [main](https://github.com/vatsal594/portfolio/commits/main) as ordinary commits. To inspect an earlier state in another directory, use `git worktree add --detach ../portfolio-review <commit>`. To undo a change on a clean main checkout, run `git revert <commit>`, run the browser tests, then push the revert commit. This preserves the project history.
