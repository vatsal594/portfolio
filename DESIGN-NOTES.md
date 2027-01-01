# Design notes

Research and decisions from 1 January 2027. Add to this file when trying something new.

## What I studied

| Project | License | What works | What I took from it |
| --- | --- | --- | --- |
| [Bruno Simon, 2025](https://github.com/brunosimon/folio-2025) | MIT | The whole site is a toy you drive. Playing is the introduction. | Give visitors one thing to play that could only belong to this person. |
| [Henry Heffernan](https://github.com/henryjeff/portfolio-website) | MIT | A 3D desk whose old computer you move in on. | The closest relative of our desk, so let the camera travel to each object. |
| [Hamish Williams](https://github.com/HamishMW/portfolio) | MIT | One shader object in the hero, calm type and careful theme changes. | One strong 3D moment beats several weak ones. |
| [Brittany Chiang](https://github.com/bchiang7/v4) | MIT | Everything is readable at once. | Keep the work and contact links visible without playing. |
| [Moncy Yohannan](https://github.com/MoncyDev/Portfolio-Website) | Learning only, assets reserved | Large type and a character that reacts. | A warning on weight: 4.9 MB had loaded and it was still loading after nine seconds. |
| [ITom](https://github.com/ITomPoland/portfolio-itom) | MIT | A room to walk through. | Interesting, but the navigation would get in a recruiter’s way. |
| [React Bits](https://github.com/DavidHDev/react-bits) | MIT with Commons Clause | Hundreds of effects with live controls. | Depth that follows the pointer. Most effects look familiar already because so many sites use them. |

No code, models or artwork were copied from these projects.

## Libraries

| Option | Decision |
| --- | --- |
| [OGL](https://github.com/oframe/ogl) | Use. Already installed, released under the Unlicense, and small enough for the game and the desk. |
| Three.js, React Three Fiber, drei | Skip. They suit large scenes, and would mean a much bigger download or a rewrite. |
| [Lenis](https://github.com/darkroomengineering/lenis) | Skip. Native scrolling feels right on phones. |
| [Motion](https://github.com/motiondivision/motion), GSAP | Skip. CSS and the View Transitions API cover what we need. |

## What was built

1. **Table tennis.** Vatsal says he is up for a game, so visitors can play one. It speeds up as the rally grows.
2. **Desk tour.** The camera flies to the computer, keyboard, plant and radio. Each stop has one fact and a link.
3. **Night desk.** Dark mode dims the 3D room, and the screen lights the keyboard.
4. **Theme reveal.** The new theme opens in a circle from the button.
5. **Computer screen.** The desk computer swaps its face for an amber version of each project, through a burst of static. The case study opens from it and closes back to it, so the fun part leads to the work.
6. **Tap me.** The handwritten note now invites a tap on the computer, which goes straight to the projects in 3D.
7. **Layered project art.** On desktop the cards lean towards the pointer and their parts sit at different depths.

The fade-up on every section was removed. It is the most common effect on template portfolios, and the page feels faster without it.

## Rules to keep

- The first visit stays light. 3D loads only after a tap.
- Content never depends on an effect.
- Anything that moves has a keyboard route and a reduced-motion version. The game still moves, because the visitor starts it.
- A new effect needs a reason that comes from Vatsal’s life or work.

## Ideas for later

- Model a pickleball paddle for the desk in Blender.
- Play the game’s ball sounds, off by default.

## 3D scenes

I went through 225 portfolio links from Muzli, Awwwards and Web Design Awards, and 205 of them opened. I also compared sites from developer-portfolios. Ideas only; no code or artwork was copied.

- Objects you can touch hold attention longer than effects that play by themselves. The domain keys are the one big toy, and they say what the job is about.
- The strongest sites tell a story with the scroll. The desk computer rolls through the career, and the page keeps its normal scrolling.
- Many award winners opened on a loading screen. Here the page appears first and the 3D arrives afterwards.

Every scene shares one graphics engine and stops drawing when it is off screen or still. If a device falls behind, the picture gets slightly softer before it gets slower. Visitors who prefer less motion get still scenes and the plain career list.

## Project covers and Mumbai

- The covers keep their meaning in 3D. Registrations stay flat on the chart while visits rise, which is the point of that case study.
- The city shows where I live instead of saying it again. It follows Mumbai time, and the slider lets visitors see the other hours.
- Its realism comes from light and surfaces, all made in code with no image downloads: weathered materials, a sky that lights the scene, a reflecting sea, soft shadows, bloom, light shafts and grading. The gulls steer by their neighbors.
- Displacement, refraction, motion blur and river simulation were left out. They cost speed and would barely show at this size.
- The first version made loading slower. Simpler shapes and building in small steps brought the longest build step down from 1.5 seconds to 0.3 with the processor slowed four times.

## Calmer toys

- The falling pile of keys looked messy once it landed. The keys now float in rows, scatter when shaken and return to their places. This needs no physics library, so cannon-es is gone.
- The court follows real pickleball proportions: 22 feet a side, with the last 7 feet before the net as the kitchen.
- Other 3D scenes pause while the table tennis game is open.

## Selected work

- The projects share one sheet of color, with the lead project first and the academic one last. Each says the problem, my work and the result, so a recruiter can compare them without opening anything.
- The edge under Margin IQ is a ruler twelve minutes wide. Scrolling drains it to the two minutes a quote takes now.
- The sale props and the chart stand straight on their colors, and the price tag’s string crosses into the next project. Hovering anywhere on a project moves its objects.
