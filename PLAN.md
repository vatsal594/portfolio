# Vatsal Savani portfolio · project tracker

The goal is a portfolio that explains Vatsal’s work with partners, lets someone try an example on a phone and makes it easy to contact him.

| Phase | Status | Completion check |
| --- | --- | --- |
| 1. Positioning | Complete | Check résumé, brief and examples. Explain the link between partner relationships and building software. |
| 2. Visual design | Complete | Apply ideas from the reference collection. Review the result on small and large screens, including dark mode. |
| 3. Work samples | Complete | Make pricing tangible, show what Vatsal personally did and protect confidential material. |
| 4. Quality | Complete | Test touch, keyboard, motion preferences, failures, performance, résumé, search metadata and social card. |
| 5. Delivery | Complete | Verify the preview and source archive, prepare a clean deployment and document publication status. |

## Current iteration


Keep source changes on main with ordinary commits. Reserve gh-pages for the public build.

- [x] Review lightweight 3D options on GitHub and choose a direction.
- [x] Offer a user-activated 3D view of the original desk, with a static fallback.
- [x] Add three expandable Newfold stories and let readers browse all three interactive case studies in one dialog.
- [x] Improve motion, touch navigation and keyboard controls.
- [x] Check payloads, accessibility, light and dark themes, and publish changes to the existing repository.

## Content decisions

The introduction connects key accounts to hands-on pricing. The work stories keep partners anonymous. The estimated quoting times come from Vatsal. The public repository excludes private inputs, design references and the original résumé.

## Visual review

Applied the direct navigation and illustrated studio ideas from the 17 reference studies. The room uses one compressed render, an SVG face, local lettering and a Mumbai clock. The new lavender palette keeps dark ink and the radio’s orange. Browser checks passed from 320 to 1920 CSS pixels, including dark mode and reduced motion.

## Project review

Built the public [Margin IQ source](https://github.com/vatsal594/Margin-IQ/tree/8e68d532cfc408f84c321270546fa64c50f059c5) locally and entered synthetic prices in an empty profile. The case study loads the screenshot only when opened. The interactive sample compares the pricing view to the partner quote. The campaign artwork and chart are illustrations because no approved internal screenshots were supplied.

## Verification

- Chromium checked layouts from 320 to 1920 CSS pixels. Automated tests cover the price limits, keyboard interaction, touch input, Back and Escape, direct links, dark mode, reduced motion and fallbacks without JavaScript or the studio image.
- Measured page resources including HTML totaled 158,724 bytes at 390 px and 250,970 bytes at 1440 px. The test includes regression limits of 165 KB and 260 KB. The previous phone measurement was 149,520 bytes. The résumé and product screenshot load separately. The viewer and mesh add 210,290 bytes only on request.
- The axe-core 4.14.1 checks found no violations across the phone, mobile menu, 3D controls, partner quote, three project dialogs, dark mode and list views. A physical device and assistive technology review would complement these automated tests.
- Verified the 1200 × 630 share artwork and a build with a test HTTPS origin. A real social network preview depends on a public website URL.

## Delivery

The owner requested publication on GitHub Pages. The [portfolio](https://vatsal594.github.io/portfolio/) is live over HTTPS from the [same repository](https://github.com/vatsal594/portfolio). GitHub confirmed the [first deployment](https://github.com/vatsal594/portfolio/actions/runs/53147008503). The private preview remains separate.
