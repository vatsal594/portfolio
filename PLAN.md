# Vatsal Savani portfolio · project tracker

The goal is a portfolio that explains Vatsal’s work with partners, lets someone try an example on a phone and makes it easy to contact him.

[Live site](https://vatsal594.github.io/portfolio/) · [Source history](https://github.com/vatsal594/portfolio/commits/main) · [Published builds](https://github.com/vatsal594/portfolio/commits/gh-pages)

**Latest update** · [Source 652a5d0](https://github.com/vatsal594/portfolio/commit/652a5d0) shipped in [Pages deployment 984d771](https://github.com/vatsal594/portfolio/actions/runs/53206937751). It redesigns Selected work and Let’s talk, rebuilds the court net in 3D, adds a lifting figure, and shows the real sale pages. Next, test Safari and a real phone. See [DESIGN-NOTES.md](DESIGN-NOTES.md) and [CLAUDE-PLAN.md](CLAUDE-PLAN.md).

## Phase 1 · Polish the experience

- [x] Give the 3D computer expressions that react to rotating and resetting the desk.
- [x] Add an optional radio sound with a visible response. Keep contact navigation available. Select **Radio** beside **Explore in 3D** for the sound, or tap the orange radio for Contact.
- [x] Add a guided 3D desk tour, night lighting, a playable table tennis rally, a theme reveal and layered project art.
- [x] Show each project on the desk computer and open its case study from there.
- [x] Prompt visitors to tap the computer, opening the projects in 3D in one step.
- [x] Float the domain keys in neat rows, turn Beyond work into a pickleball court with a new dumbbell, and smooth the table tennis game.
- [x] Turn the two project covers into 3D models, and add a miniature Mumbai to About that follows the real time there.
- [x] Make the miniature Mumbai realistic.
- [x] Add a small figure who lifts the VS dumbbell beside Beyond work.
- [x] Turn Selected work into one color sheet that shows each problem, contribution and result, with a ruler for the time Margin IQ saves.
- [x] Give the dumbbell and table tennis bat realistic surfaces.
- [x] Make the three Experience scenes realistic.
- [x] Add 3D scenes: floating domain keys, a pile to throw around, a career journey that follows the scroll, and a dumbbell and bat.
- [x] Let visitors ask the computer six questions with written answers, and play eight notes. Inspired by the playful portfolios in emmabostian/developer-portfolios.
- [x] Add the computer's face as a companion between the first and last desk. It loads after the hero, reacts to the demos and can be hidden for the visit.
- [x] Trial: end the page with an evening desk (`art/talk.js`) whose lamp, keys, paper plane and shaker react. It builds only when the visitor is near, and a still picture covers the page without 3D.
- [x] Keep the navigation in view, mark the current section, add a matching 404 page and serve the desk as AVIF with a WebP fallback. Page-weight limits are now 140,000 bytes on phones and 180,000 on desktop.
- [x] Turn the career stories into illustrated cards and give each case study its own color.
- [x] Redesign the lower half: a bookable MediCare sample, a large About statement, a table tennis table for Beyond work and a desk ending. Page-weight limits rose to 172,000 bytes on phones and 266,000 on desktop.
- [x] List MediCare under Selected work with a link to its code. A working demo comes later.
- [x] Improve section transitions and test keyboard, touch and reduced motion.
- [ ] Verify on physical Android and iPhone devices. Browser emulation is tracked separately.

## Phase 2 · Make it personal

- [ ] Add an approved portrait with responsive sizing.
- [x] Show education, project work and the current role on a visual timeline.
- [x] Write Beyond Work using personal details confirmed for publication.
- [x] Guide visitors through a real project from the initial problem to the result. The Margin IQ example uses a $12 cost, a $20 price and a 40% margin.
- [x] Highlight the estimated ten minutes saved per quote. Keep partner data private.
- [x] Show a result on the first screen, an outcome under each work story, and the Margin IQ explanation before the calculator on phones.

## Phase 3 · Production readiness

- [x] Run Lighthouse on the public phone and desktop layouts. Record findings and repeat after changes.
- [x] Confirm the HTTPS URL, canonical tag, share image, [sitemap](https://vatsal594.github.io/portfolio/sitemap.xml) and public access. No host-level robots exclusion was found.
- [ ] Verify indexing in Google Search Console using the portfolio URL prefix.
- [ ] Choose privacy-friendly visitor metrics and document what is collected before enabling analytics.
- [ ] Connect a domain after the owner chooses one and confirms access.
- [ ] Automate deployment for tested changes to main. The current deployment command is manual.

## Phase 4 · Feedback and iteration

- [x] Prepare the short test below for peers and recruiters.
- [ ] Share with recipients approved by the owner and collect feedback privately.
- [ ] Address recurring problems, retest and record the outcomes.

### Five-minute feedback session

Open the [portfolio](https://vatsal594.github.io/portfolio/) on the participant’s phone. Give no hints. Ask one question at a time.

1. After ten seconds, what does Vatsal do? What role would you consider him for?
2. Find something he built. What problem did it solve and what changed?
3. Show me a quote with a 40% margin. What would the partner see?
4. Find the résumé, then show how you would contact him.
5. What do you remember most? Where did you hesitate?

Record device, browser, task completion and any hesitation privately. Check vertical scrolling over the 3D desk, audio only after tapping Radio, the return from a case study and opening the PDF. Link fixes to the relevant commits without publishing participant details.

## Audit log

Lighthouse 13.9.1 measured the public GitHub Pages URL with the mobile and desktop presets. Each score is a lab observation. Physical device results and Google indexing are still unverified.

| Build | Profile | Performance | Accessibility | Best practices | SEO | Largest contentful paint | Blocking time |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Before · fb10947 | Mobile | 96 | 100 | 100 | 100 | 1.5 s | 210 ms |
| Before · fb10947 | Desktop | 100 | 100 | 100 | 100 | 0.5 s | 20 ms |
| After · deb4764 | Mobile 1 | 91 | 100 | 100 | 100 | 1.5 s | 370 ms |
| After · deb4764 | Mobile 2 | 99 | 100 | 100 | 100 | 1.5 s | 130 ms |
| After · deb4764 | Mobile 3 | 93 | 100 | 100 | 100 | 1.4 s | 320 ms |
| After · deb4764 | Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms |

Mobile performance had a median score of 93 across three runs, with the largest contentful paint between 1.4 and 1.5 seconds. The single baseline run scored 96. Repeat the measurements under comparable conditions before drawing a trend. Desktop transfer fell from 209 KiB to 121 KiB in the Lighthouse preset. Mobile transfer went from 119 KiB to 121 KiB.

Live Chromium checks at 320, 390 and 1350 CSS pixels passed for the 3D controls, radio, 40% margin example, partner quote and résumé download. Local axe checks found no violations in the nine states tested. Real-device checks remain open.

The audit flagged oversized desk artwork. The page now chooses the 800 px render on standard-density screens up to 1420 CSS pixels wide. That saves 92,246 bytes on a 1× 1350 px screen. Mobile and desktop checks at 390 and 1440 px measured 163,330 and 255,576 bytes before compression. Opening the viewer adds 211,052 bytes. The radio requires no audio download.

### Evidence-first review · 1 January 2027

Checked locally with Chrome 149 before release. The browser, touch desk and mouse desk tests passed. axe-core 4.14.1 found no violations in nine states. Page resources before compression measured 164,189 bytes at 390 px and 256,435 at 1440 px, within the limits of 165,000 and 260,000. The production build succeeded. Lighthouse was not rerun, and physical phones remain untested.

After release, live checks at 320, 390 and 1440 px passed for the first-screen result, case study explanation, 40% quote, partner view and résumé download.

## Launch history

| Phase | Status | Completion check |
| --- | --- | --- |
| 1. Positioning | Complete | Check résumé, brief and examples. Explain the link between partner relationships and building software. |
| 2. Visual design | Complete | Apply ideas from the reference collection. Review the result on small and large screens, including dark mode. |
| 3. Work samples | Complete | Make pricing tangible, show what Vatsal personally did and protect confidential material. |
| 4. Quality | Complete | Test touch, keyboard, motion preferences, failures, performance, résumé, search metadata and social card. |
| 5. Delivery | Complete | Verify the preview and source archive, prepare a clean deployment and document publication status. |

### First release

Keep source changes on main with ordinary commits. Reserve gh-pages for the public build.

- [x] Review lightweight 3D options on GitHub and choose a direction.
- [x] Offer a user-activated 3D view of the original desk, with a static fallback.
- [x] Add three expandable Newfold stories and let readers browse all three interactive case studies in one dialog.
- [x] Improve motion, touch navigation and keyboard controls.
- [x] Check payloads, accessibility, light and dark themes, and publish changes to the existing repository.

### Content decisions

The introduction connects key accounts to hands-on pricing. The work stories keep partners anonymous. The estimated quoting times come from Vatsal. The public repository excludes private inputs, design references and the original résumé.

### Visual review

Applied the direct navigation and illustrated studio ideas from the 17 reference studies. The room uses one compressed render, an SVG face, local lettering and a Mumbai clock. The new lavender palette keeps dark ink and the radio’s orange. Browser checks passed from 320 to 1920 CSS pixels, including dark mode and reduced motion.

### Project review

Built the public [Margin IQ source](https://github.com/vatsal594/Margin-IQ/tree/8e68d532cfc408f84c321270546fa64c50f059c5) locally and entered synthetic prices in an empty profile. The case study loads the screenshot only when opened. The interactive sample compares the pricing view to the partner quote. The campaign artwork and chart are illustrations because no approved internal screenshots were supplied.

### Launch verification

- Chromium checked layouts from 320 to 1920 CSS pixels. Automated tests cover the price limits, keyboard interaction, touch input, Back and Escape, direct links, dark mode, reduced motion and fallbacks without JavaScript or the studio image.
- Measured page resources including HTML totaled 158,724 bytes at 390 px and 250,970 bytes at 1440 px. The test includes regression limits of 165 KB and 260 KB. The previous phone measurement was 149,520 bytes. The résumé and product screenshot load separately. The viewer and mesh add 210,290 bytes only on request.
- The axe-core 4.14.1 checks found no violations across the phone, mobile menu, 3D controls, partner quote, three project dialogs, dark mode and list views. A physical device and assistive technology review would complement these automated tests.
- Verified the 1200 × 630 share artwork and a build with a test HTTPS origin. The public build sets the canonical and share URLs under /portfolio/.

### Delivery

The owner requested publication on GitHub Pages. The [portfolio](https://vatsal594.github.io/portfolio/) is live over HTTPS from the [same repository](https://github.com/vatsal594/portfolio). GitHub confirmed the [first deployment](https://github.com/vatsal594/portfolio/actions/runs/53147008503). The private preview remains separate.
