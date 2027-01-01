# Claude's plan for the portfolio

Reviewed 1 January 2027. [PLAN.md](PLAN.md) stays the shared progress tracker. This file holds the evidence and the order of work.

## What was inspected

- Source `main` at `0f301e1`. The handover ZIP matches it file for file, and the live HTML matches `gh-pages` at `deb4764`.
- The live site in desktop Chrome 149, with phone emulation at 320 × 568, 390 × 664 and 390 × 844, and desktop at 1440 × 900.
- The public résumé text, the source and all three test scripts.

Not inspected: a physical phone, a screen reader, Search Console, LinkedIn message delivery, or a fresh Lighthouse run.

## Audit

### Recruiter and phone journeys on the live site

| Question | Observed |
| --- | --- |
| What does he do, after ten seconds? | Clear. The introduction names key accounts, Newfold Digital and pricing tools. |
| Is there evidence of impact? | Not on the first screen: the introduction contained no result at any size tested. The time saving starts 1,032 px down at 390 px. Results in the three work stories were hidden until tapped. |
| Can I try the quote? | Yes. The 40% example gives $20, and the partner view hides cost and margin. |
| Does the case study explain its claim? | Not at first on a phone. "12 min → 2 min" appeared without saying what it measured, because the explanation sat below the calculator and screenshot. |
| Can I get the résumé? | Yes, from the header at every width. |
| Can I contact him? | Only through LinkedIn. It is on the first screen, and again 4,185 px down. There is no route for someone without an account. |
| Does the desk work? | Yes in emulated touch, mouse and keyboard. Escape leaves the 3D view. |

### Hypotheses, not findings

- Recruiters may leave before reaching the first result. There are no analytics or participant sessions to confirm it.
- Requiring LinkedIn may lose some messages. No data either way.
- The grid and list switch may add little with three projects. Watch for it in feedback sessions before removing it.

## Three highest-value changes

### 1. Put evidence where people look first

**Status:** built and tested on `impact-evidence-first`. Not merged or deployed.

- **Change:** a result with its attribution in the introduction, linked to the case study. An outcome under each work story title. Project captions that say what was done. On phones, the Margin IQ explanation now comes before the calculator.
- **Evidence:** the second and fourth rows above.
- **Files:** `site/index.html`, `site/style.css`, `tests/portfolio.py`
- **Phase:** extends 2, Make it personal. **Effort:** small. **Dependencies:** none. All wording comes from facts already published on the site.
- **Risk:** low. Phone pages get about 120 px longer at 390 px, and the page weight rises by 859 bytes.
- **Acceptance:** the result and "by my estimate" are fully visible without scrolling at 320 × 568, 390 × 664 and 1440 × 900. Three outcomes are visible without tapping. The explanation is visible when the case study opens. Page weight stays within the existing limits. These are automated in `check_evidence`.
- **Rollback:** revert the commit and redeploy.

### 2. Offer a second way to get in touch

**Status:** needs a decision from Vatsal.

- **Change:** add one contact route that does not need LinkedIn. A dedicated email alias is the simplest. A form would need a third-party service and a privacy note.
- **Evidence:** the contact row above. The public résumé also lists only LinkedIn and GitHub.
- **Files:** `site/index.html`, `art/resume.py`, `site/Vatsal-Savani.pdf`, `tests/portfolio.py`
- **Phase:** fills a gap in the four phases. **Effort:** small. **Risk:** medium, because a published address attracts spam and cannot be fully withdrawn.
- **Acceptance:** from a phone without LinkedIn, a visitor can start a message in two taps, and a test message arrives.
- **Rollback:** remove the link and retire the alias.

### 3. Check it with real phones and real people

**Status:** needs Vatsal's devices and approved participants.

- **Change:** run the five-minute session in PLAN.md on one Android phone and one iPhone, with at least three people.
- **Evidence:** every check so far is emulated. WebGL, audio and scrolling over the 3D desk are the likeliest to differ on a device.
- **Files:** PLAN.md, then whatever the sessions point to.
- **Phase:** completes the open item in 1 and two in 4. **Effort:** small for each session. **Risk:** low.
- **Acceptance:** both devices recorded with model, browser and result. Any problem seen by two or more people has a fix or a recorded decision.
- **Rollback:** not applicable.

## The existing four phases

| Phase | Keep | Change |
| --- | --- | --- |
| 1. Experience | The desk, its keyboard support and the static fallback. | Do the device check before adding more interaction. |
| 2. Personal | The stories, timeline and attributed estimate. | Evidence first, as above. The portrait is useful but optional. |
| 3. Production | The manual deployment until automation is proven. | Order: run tests on every push, then Search Console, automatic deployment, analytics, domain. |
| 4. Feedback | The five-minute script. | Run it before analytics. A few sessions will explain more than low traffic counts. |

Keep the visual language, plain HTML, CSS and JavaScript, local fonts, silent startup and page weight limits. At 390 px only 811 bytes remain before the limit, so a portrait must load lazily or replace something.

## Order of work

1. Review, merge and deploy change 1.
2. Run the existing tests in GitHub Actions on each push. Small effort, low risk, no input needed. Accept when a deliberately broken test blocks the run.
3. Physical phone check.
4. Contact route, once chosen.
5. Feedback sessions and fixes.
6. Search Console, then the remaining phase 3 items.

## Needs Vatsal

- Approval to merge and deploy.
- A contact route, and whether an address may be public.
- Two phones, approved participants, and a portrait if wanted.
- Search Console access, and choices on analytics and a domain.
- Confirmation that Newfold Digital is comfortable with the work summaries. BUILD.md asks for this before publishing, and no record of it was found.
