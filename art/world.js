// Loads after the page is ready. Each scene builds in its own idle moment, so reading and scrolling stay smooth.
import { light, power, settled } from './kit.js';
import { floaters, pile } from './keys.js';
import { journey } from './journey.js';
import { gear } from './gear.js';

const idle = () => new Promise(done => window.requestIdleCallback ? requestIdleCallback(done, {timeout:900}) : setTimeout(done, 120));

export async function start() {
  await document.fonts.load('800 80px PlusJakartaSans');
  const find = s => document.querySelector(s);
  const scenes = [
    () => floaters(find('.floaters')),
    () => {
      const view = pile(find('.pile')), button = find('.shake');
      button.hidden = false;
      button.onclick = view.shake;
      return view;
    },
    () => {
      return journey(find('.road .scene'), find('.road'));
    },
    () => gear(find('.gear.weights'), 'weights'),
    () => gear(find('.gear.paddle'), 'bat')
  ];
  try {
    for (const prepare of [power, light]) { await idle(); prepare(); }
    for (const make of scenes) {
      await idle();
      const view = make();
      await idle();
      await view.begin();
    }
  } catch (e) {
    console.warn('3D scenes unavailable', e.message);
    // The page script then shows the plain version of anything still missing.
    if (!find('.scene.drawn')) throw e;
    return;
  }
  settled();
  document.documentElement.dataset.world = 'ready';
}
