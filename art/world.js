// Loads after the page is ready. Each scene builds in its own idle moment, so reading and scrolling stay smooth.
import { calm, light, pause as idle, power, settled } from './kit.js';
import { board, floaters } from './keys.js';
import { journey } from './journey.js';
import { gear } from './gear.js';
import { net } from './net.js';
import { cover } from './projects.js';
import { mumbai } from './mumbai.js';

export async function start() {
  await document.fonts.load('800 80px PlusJakartaSans');
  const find = s => document.querySelector(s);
  const scenes = [
    () => floaters(find('.floaters')),
    () => {
      const view = board(find('.pile')), button = find('.shake');
      button.hidden = calm.matches;
      button.onclick = view.shake;
      return view;
    },
    () => {
      return journey(find('.road .scene'), find('.road'));
    },
    () => cover(find('#campaigns .model'), 'sale'),
    () => cover(find('#growth .model'), 'week'),
    () => mumbai(find('.city .skyline'), find('.city')),
    () => gear(find('.gear.weights'), 'weights'),
    () => gear(find('.gear.paddle'), 'bat'),
    () => net(find('.net'))
  ];
  try {
    for (const prepare of [power, light]) { await idle(); prepare(); }
    for (const make of scenes) {
      await idle();
      const view = await make();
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
