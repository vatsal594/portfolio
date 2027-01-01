// Beyond work: a dumbbell and a table tennis bat that turn with the pointer and react to a tap.
import { Group, Shape, ExtrudeGeometry, SphereGeometry } from 'three';
import { calm, INK, LILAC, ORANGE, SAND, stage, toy, tube, WHITE, YELLOW, rounded } from './kit.js';

const side = [0, 0, Math.PI / 2];
function dumbbell() {
  const parts = [[tube(.13, 2.1), '#cfd0dd', [0, 0, 0], side], [tube(.17, .9), INK, [0, 0, 0], side]];
  for (const s of [-1, 1]) parts.push([tube(.74, .3, .74, 48), ORANGE, [s * .68, 0, 0], side], [tube(.58, .26, .58, 48), INK, [s * .97, 0, 0], side],
    [tube(.4, .22, .4, 48), YELLOW, [s * 1.2, 0, 0], side], [tube(.2, .18), '#cfd0dd', [s * 1.38, 0, 0], side]);
  return toy(parts);
}
function bat() {
  const shape = new Shape();
  shape.absarc(0, .35, .92, -Math.PI * .36, Math.PI * 1.36);
  shape.lineTo(-.2, -.78);
  shape.lineTo(.2, -.78);
  const face = (depth, z) => { const g = new ExtrudeGeometry(shape, {depth, bevelSize:.02, bevelThickness:.02, bevelSegments:2, curveSegments:40}); return g.translate(0, 0, z); };
  const g = new Group();
  g.add(toy([[face(.1, -.05), SAND], [face(.05, .06), ORANGE], [face(.05, -.11), INK], [rounded(.32, 1.05, .28, .1), SAND, [0, -1.2, 0]], [rounded(.34, .3, .3, .1), LILAC, [0, -1.62, 0]],
    [rounded(1.24, .1, .28, .04), SAND, [0, -.52, 0]]]));
  g.ball = toy([[new SphereGeometry(.24, 28, 20), WHITE]]);
  return g;
}

export function gear(host, kind) {
  const view = stage(host, {fov:24}), {scene, camera} = view;
  const thing = kind === 'bat' ? bat() : dumbbell();
  scene.add(thing);
  if (thing.ball) scene.add(thing.ball);
  view.fit = () => { camera.position.set(0, 0, 10.4); };
  const lean = {x:0, y:0, tx:0, ty:0};
  if (!calm.matches) host.parentNode.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = host.getBoundingClientRect();
    lean.tx = (e.clientX - r.left - r.width / 2) / r.width;
    lean.ty = (e.clientY - r.top - r.height / 2) / r.height;
  }, {passive:true});
  let lift = -9, clock = 0;
  const act = () => { if (clock - lift > 1) lift = clock; view.wake(); };
  host.addEventListener('pointerenter', act);
  host.addEventListener('click', act);
  view.frame = (dt, now) => {
    clock = calm.matches ? 2 : now;
    lean.x += (Math.max(-1.2, Math.min(1.2, lean.tx)) - lean.x) * Math.min(1, dt * 5);
    lean.y += (Math.max(-1.2, Math.min(1.2, lean.ty)) - lean.y) * Math.min(1, dt * 5);
    const t = (clock - lift) / 1, up = t > 0 && t < 1 ? Math.sin(t * Math.PI) : 0;
    if (kind === 'bat') {
      thing.position.set(-.35, -.05 + Math.sin(clock * 1.1) * .06, 0);
      thing.rotation.set(-.15 + lean.y * .5 - up * .7, .5 + lean.x * .9, -.5 + lean.x * .12);
      // The ball keeps bouncing on the bat and flies higher after a tap.
      const hop = Math.abs(Math.sin(clock * 2.6));
      thing.ball.position.set(1.02 + lean.x * .2, .62 + hop * (.55 + up * .5), .5);
    } else {
      thing.position.y = Math.sin(clock * 1.1 + 1) * .06 + up * .75 - .1;
      thing.rotation.set(clock * .35 + up * 3.14, -.55 + lean.x * .9, .3 - lean.y * .4 - up * .3);
    }
    return true;
  };
  return view;
}
