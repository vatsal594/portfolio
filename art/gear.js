// Beyond work: a dumbbell and a table tennis bat that turn with the pointer and react to a tap.
import { ExtrudeGeometry, Group, LatheGeometry, MeshStandardMaterial, Shape, SphereGeometry, TorusGeometry, Vector2 } from 'three';
import { calm, INK, LILAC, ORANGE, rounded, SAND, stage, toy, tube, WHITE } from './kit.js';

const side = [0, 0, Math.PI / 2];
// A hex dumbbell: rubber heads with cut edges, a shaped steel grip with knurling, and colored end caps.
function dumbbell() {
  const g = new Group(), steel = new MeshStandardMaterial({vertexColors:true, metalness:.85, roughness:.3}), rubber = new MeshStandardMaterial({vertexColors:true, roughness:.55, flatShading:true});
  const grip = new LatheGeometry([[0, -.82], [.155, -.82], [.15, -.6], [.185, -.25], [.195, 0], [.185, .25], [.15, .6], [.155, .82], [0, .82]].map(p => new Vector2(...p)), 32);
  const bars = [[grip, '#e4e5ef', [0, 0, 0], side]];
  for (let i = -9; i < 10; i++) bars.push([new TorusGeometry(.187 - Math.abs(i) * .0024, .011, 5, 28), '#a9abbd', [i * .05, 0, 0], [0, Math.PI / 2, 0]]);
  for (const s of [-1, 1]) bars.push([tube(.27, .1, .27, 32), '#e4e5ef', [s * .74, 0, 0], side]);
  const hex = new LatheGeometry([[0, -.5], [.52, -.5], [.72, -.34], [.72, .34], [.52, .5], [0, .5]].map(p => new Vector2(...p)), 6).toNonIndexed();
  hex.computeVertexNormals();
  const heads = [], rings = [];
  for (const s of [-1, 1]) {
    heads.push([hex.clone(), '#35304a', [s * 1.24, 0, 0], side]);
    rings.push([tube(.4, .06, .4, 40), ORANGE, [s * 1.745, 0, 0], side], [tube(.27, .08, .27, 40), WHITE, [s * 1.75, 0, 0], side], [tube(.12, .1, .12, 24), ORANGE, [s * 1.75, 0, 0], side]);
  }
  g.add(toy(bars, steel), toy(heads, rubber), toy(rings));
  return g;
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
  view.fit = () => { camera.position.set(0, 0, kind === 'bat' ? 10.4 : 9.6); };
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
      thing.position.set(.02, .36 + Math.sin(clock * 1.1) * .06, 0);
      thing.rotation.set(-.15 + lean.y * .5 - up * .7, .5 + lean.x * .9, -.5 + lean.x * .12);
      // The ball keeps bouncing on the bat and flies higher after a tap.
      const hop = Math.abs(Math.sin(clock * 2.6));
      thing.ball.position.set(1.5 + lean.x * .2, .9 + hop * (.55 + up * .5), .5);
    } else {
      // It lifts like a curl when tapped.
      thing.position.y = Math.sin(clock * 1.1 + 1) * .05 + up * .6;
      thing.rotation.set(.35 + Math.sin(clock * .7) * .12 + up * 2.09, -.5 + lean.x * .8 + Math.sin(clock * .5) * .1, .2 - lean.y * .4 - up * .25);
    }
    return true;
  };
  return view;
}
