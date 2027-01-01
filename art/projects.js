// Project covers: a festive sale and a week of visits. Both lean towards the pointer and react to it.
import { ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, Shape, SphereGeometry, TorusGeometry, Vector2 } from 'three';
import { block, calm, clamp, CREAM, floor, INK, label, LILAC, MINT, ORANGE, pop, rounded, stage, sticker, tube, toy, VIOLET, WHITE, YELLOW } from './kit.js';

const sheet = (w, h, draw) => { const l = label(w, h, draw); l.paint(); return l.map; };
function festive() {
  const g = new Group(), MAROON = '#8a2344';
  const bag = new Group();
  bag.add(toy([[rounded(2.5, 2.7, 1, .1), MAROON, [0, 1.35, 0]], [block(2.52, .12, 1.02), YELLOW, [0, 2.32, 0]], [block(2.52, .05, 1.02), YELLOW, [0, 2.16, 0]],
    [new TorusGeometry(.5, .05, 8, 28, Math.PI), YELLOW, [0, 2.68, .3]], [new TorusGeometry(.5, .05, 8, 28, Math.PI), YELLOW, [0, 2.68, -.3]]]));
  const name = sticker(2.3, .95, sheet(512, 212, pen => { pen.fillStyle = '#ffe6a3'; pen.textAlign = 'center'; pen.font = 'italic bold 142px Georgia, serif'; pen.letterSpacing = '-6px'; pen.fillText('Diwali', 252, 150); }));
  name.position.set(.04, 1.5, .515);
  bag.add(name);
  bag.position.set(-.1, 0, -.6);
  bag.rotation.y = .22;

  const bowl = new LatheGeometry([[0, .05], [.45, .05], [.9, .32], [1.08, .62], [1, .66], [.82, .44], [0, .36]].map(p => new Vector2(...p)), 48);
  const parts = [[bowl, '#d9653a'], [tube(.84, .03, .84, 40), '#5b2b1d', [0, .46, 0]], [tube(.5, .1, .42), '#b84c27', [0, .05, 0]], [tube(.05, .34, .04, 10), WHITE, [-.6, .6, 0], [0, 0, .35]]];
  for (let i = 0; i < 18; i++) { const a = i * Math.PI / 9; parts.push([new SphereGeometry(.055, 10, 8), i % 2 ? YELLOW : WHITE, [Math.cos(a) * 1.01, .47, Math.sin(a) * 1.01]]); }
  const lamp = new Group();
  lamp.add(toy(parts));
  const drop = (r, h) => new LatheGeometry([...Array(15)].map((_, i) => { const t = i / 14; return new Vector2(Math.sin(Math.PI * t ** .62) * r * (1 - t * .35), t * h); }), 24);
  const flame = new Group(), fire = (r, h, color, y) => { const m = new Mesh(drop(r, h), new MeshBasicMaterial({color, toneMapped:false})); m.position.y = y; return m; };
  const heart = fire(.13, .5, '#fff6cf', .07);
  heart.position.z = .12;
  flame.add(fire(.25, .95, '#ffc13b', 0), heart);
  flame.position.set(-.7, .7, 0);
  lamp.add(flame);
  lamp.position.set(-1.55, 0, 1.15);
  lamp.rotation.y = -.15;

  const edge = new Shape();
  edge.moveTo(-1.25, -.5); edge.lineTo(.95, -.5); edge.lineTo(1.4, 0); edge.lineTo(.95, .5); edge.lineTo(-1.25, .5); edge.closePath();
  const tag = new Group();
  tag.add(toy([[new ExtrudeGeometry(edge, {depth:.1, bevelSize:.06, bevelThickness:.04, bevelSegments:3}), INK], [new TorusGeometry(.11, .035, 8, 22), YELLOW, [1.06, 0, .15]]]));
  const words = sticker(2.05, .5, sheet(640, 156, pen => { pen.fillStyle = '#fff6d4'; pen.textAlign = 'center'; pen.font = '800 104px PlusJakartaSans, Arial'; pen.letterSpacing = '-5px'; pen.fillText('Black Friday', 318, 114); }));
  words.position.set(-.2, 0, .155);
  tag.add(words);
  tag.position.set(1.25, .68, 1.15);
  tag.rotation.set(-.06, -.2, .14);
  g.add(bag, lamp, tag);
  return {group:g, move(now, age, up) {
    bag.scale.setScalar(pop(age * 1.5) || .001);
    lamp.scale.setScalar(pop(age * 1.5 - .25) || .001);
    tag.scale.setScalar(pop(age * 1.5 - .5) || .001);
    flame.scale.set(1 + Math.sin(now * 9) * .05, 1 + Math.sin(now * 7.3) * .07 + Math.sin(now * 13) * .04 + up * .35, 1);
    flame.rotation.z = Math.sin(now * 3.1) * .06;
    tag.rotation.z = .14 + Math.sin(now * 1.3) * .03 + up * Math.sin(now * 14) * .1;
    bag.position.y = up * .25;
  }};
}

// Visits rise on the last two days while registrations stay where they were.
const WEEK = [[1.1, .5], [1.35, .62], [1.2, .55], [1.6, .75], [2.15, .75], [2.6, .78], [3, .8]];
function growth() {
  const g = new Group();
  g.add(toy([[rounded(6, .3, 2.5, .14), INK, [0, .15, 0]], ...[-.9, .9].map(z => [block(5.5, .02, .03), LILAC, [0, .31, z]])]));
  const bars = WEEK.flatMap(([visits, people], i) => [[visits, VIOLET, -.32], [people, MINT, .42]].map(([h, color, z]) => {
    const bar = toy([[rounded(.52, h, .52, .09), color, [0, h / 2, 0]]]);
    bar.position.set(-2.4 + i * .8, .28, z);
    bar.delay = i * .08 + (z > 0 ? .2 : 0);
    g.add(bar);
    return bar;
  }));
  const glass = new Group(), lens = new Mesh(tube(.56, .05, .56, 40), new MeshBasicMaterial({color:'#ffffff', transparent:true, opacity:.28}));
  lens.rotation.x = Math.PI / 2;
  glass.add(toy([[new TorusGeometry(.62, .1, 12, 40), ORANGE], [tube(.1, .3), CREAM, [.52, -.52, 0], [0, 0, Math.PI / 4]], [rounded(.25, 1.05, .25, .1), INK, [.98, -.98, 0], [0, 0, Math.PI / 4]]]), lens);
  g.add(glass);
  return {group:g, move(now, age, up) {
    for (const b of bars) b.scale.y = Math.max(.02, pop(age * 1.1 - b.delay) + up * .12 * Math.sin(now * 9 - b.position.x));
    const x = calm.matches ? 1.5 : Math.sin(now * .55) * 1.9;
    glass.position.set(x, 1.35 + (x + 2) * .22 + Math.sin(now * 1.2) * .06, 1.55);
    glass.rotation.set(-.1, x * -.08, 0);
    glass.scale.setScalar(pop(age - .6) || .001);
  }};
}

export function cover(host, kind) {
  const view = stage(host, {fov:24, shadow:5}), {scene, camera} = view, sale = kind === 'sale';
  const model = sale ? festive() : growth(), card = host.parentNode;
  scene.add(floor(.22, 60), model.group);
  const lean = {x:0, y:0, tx:0, ty:0};
  let over = false, up = 0, born;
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
  view.frame = (dt, now) => {
    born ??= now;
    if (calm.matches) now = 2;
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
