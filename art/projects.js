// Project covers: a festive sale and a week of visits. Both lean towards the pointer and react to it.
import { Group } from 'three';
import { calm, clamp, floor, pop, stage } from './kit.js';
import { cardTag, chartBoard, clayLamp, giftBag, ground, magnifier, marigolds } from './props.js';

function festive() {
  const g = new Group(), bag = giftBag(), lamp = clayLamp(), tag = cardTag(), {flame, glow, fire} = lamp;
  bag.position.set(-.1, 0, -.75);
  bag.rotation.y = .5;
  lamp.position.set(-1.48, 0, 1.3);
  lamp.rotation.y = .42;
  tag.position.set(1.25, .66, 1.02);
  tag.rotation.set(-.2, -.2, .14);
  const ORANGES = ['#f58a12', '#ee6f0e', '#fa9c1e'], YELLOWS = ['#ffb822', '#ffa812', '#ffc63e'];
  const flowers = marigolds([[2.28, 0, 1.12, .36, YELLOWS], [-.02, 0, 1.72, .33, YELLOWS], [.42, 0, 1.95, .26, ORANGES]], [[-.5, 2.1, .4, '#fbb01c'], [1.05, 2.15, 2.2, '#f58a12'], [2.95, 1.5, 4, '#ffc531'], [-2.7, 2, 1.2, '#f58a12']]);
  const table = ground(9, 6, [[-1.8, 1.4, 2.5, 1.5, 0, '255,214,120', .5], [-.1, -.75, 1.6, .85, .5, '60,10,20', .55], [-1.48, 1.3, .78, .55, 0, '60,14,10', .6], [1.15, 1.08, 1.45, .2, -.2, '50,12,20', .5], [2.28, 1.12, .4, .3, 0, '70,20,10', .5], [-.02, 1.72, .38, .28, 0, '70,20,10', .5], [.42, 1.95, .3, .22, 0, '70,20,10', .5]]);
  g.add(table, bag, lamp, tag, flowers);
  return {group:g, move(now, age, up) {
    bag.scale.setScalar(pop(age * 1.5) || .001);
    lamp.scale.setScalar(.92 * pop(age * 1.5 - .25) || .001);
    tag.scale.setScalar(pop(age * 1.5 - .5) || .001);
    flowers.scale.setScalar(pop(age * 1.5 - .6) || .001);
    table.material.opacity = clamp(age * 1.5 - .5) * (1 - up * .15);
    // The flame always faces the visitor and its light flickers on everything nearby.
    const flicker = Math.sin(now * 7.3) * .07 + Math.sin(now * 13) * .04;
    fire.time.value = now;
    flame.scale.set(1 + Math.sin(now * 9) * .05, 1 + flicker + up * .25, 1);
    flame.rotation.set(0, -lamp.rotation.y - g.rotation.y, Math.sin(now * 3.1) * .05);
    glow.intensity = (11 + flicker * 18 + up * 3) * clamp(age * 1.5 - .25);
    tag.rotation.z = .14 + Math.sin(now * 1.3) * .012 + up * Math.sin(now * 14) * .05;
    bag.position.y = up * .25;
  }};
}

// Visits rise on the last two days while registrations stay where they were.
const WEEK = [[1.1, .5], [1.35, .62], [1.2, .55], [1.6, .75], [2.15, .75], [2.6, .78], [3, .8]];
function growth() {
  const {group:g, bars} = chartBoard(WEEK), glass = magnifier(), table = ground(9, 5, [[0, 0, 3.7, 1.75, 0, '40,24,70', .5]]);
  g.add(table, glass);
  return {group:g, move(now, age, up) {
    for (const b of bars) b.scale.y = Math.max(.02, pop(age * 1.1 - b.delay) + up * .12 * Math.sin(now * 9 - b.position.x));
    const x = calm.matches ? 1.5 : Math.sin(now * .55) * 1.9;
    glass.position.set(x, 1.35 + (x + 2) * .22 + Math.sin(now * 1.2) * .06, 1.55);
    glass.rotation.set(-.1, x * -.08, 0);
    glass.scale.setScalar(pop(age - .6) || .001);
  }};
}

export function cover(host, kind) {
  const view = stage(host, {fov:24, shadow:4.6}), {scene, camera, sun, sky} = view, sale = kind === 'sale';
  const model = sale ? festive() : growth(), card = host.closest('.project');
  scene.add(floor(.3, 60), model.group);
  // Window light from the left, with enough reflection for brass, oil and glass.
  scene.environmentIntensity = .75;
  sun.intensity = 2.2;
  sky.intensity = .45;
  sun.shadow.radius = 3;
  sun.shadow.autoUpdate = false;
  const lean = {x:0, y:0, tx:0, ty:0};
  let over = false, up = 0, count = 0, born;
  if (!calm.matches) {
    card.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      const r = card.getBoundingClientRect();
      over = true;
      lean.tx = (e.clientX - r.left) / r.width - .5;
      lean.ty = (e.clientY - r.top) / r.height - .5;
    }, {passive:true});
    card.addEventListener('pointerleave', () => { over = false; lean.tx = lean.ty = 0; });
  }
  view.fit = () => {
    view.far = (sale ? 12.4 : 14.6) * Math.max(1, 1.42 / camera.aspect);
  };
  // Warm up, but keep the opening animation for when the card comes into view.
  view.warm = [() => { view.frame(0, 0); born = undefined; }];
  view.frame = (dt, now) => {
    born ??= now;
    if (calm.matches) now = 2;
    sun.shadow.needsUpdate = count++ % 2 === 0 || calm.matches; // A soft shadow can skip every second frame.
    lean.x += (lean.tx - lean.x) * Math.min(1, dt * 5);
    lean.y += (lean.ty - lean.y) * Math.min(1, dt * 5);
    up += ((over ? 1 : 0) - up) * Math.min(1, dt * 6);
    model.move(now, calm.matches ? 9 : clamp(now - born, 0, 9), up);
    model.group.rotation.y = (sale ? -.12 : -.42) + lean.x * .7;
    camera.position.set(0, view.far * (sale ? .3 : .42) - lean.y * 2.4, view.far * .93);
    camera.lookAt(0, sale ? 1.4 : 1.25, 0);
    return true;
  };
  return view;
}
