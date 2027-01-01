// Beyond work: an athlete with a dumbbell, and a table tennis bat that turn with the pointer and react to a tap.
import { ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshStandardMaterial, PlaneGeometry, Shape, ShadowMaterial, SphereGeometry, TorusGeometry, Vector2 } from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { calm, label, ORANGE, pause, smooth, stage, toy, tube } from './kit.js';
import { grainy, weathered } from './finish.js';
import { athlete } from './athlete.js';

const TILT = .55; // How far the athlete leans toward the viewer
const side = [0, 0, Math.PI / 2], far = {ground:-9, rise:1};
const spin = (points, sides = 48) => new LatheGeometry(points.map(p => new Vector2(...p)), sides);
// A rubber hex dumbbell with a knurled chrome grip and a printed end. The athlete's version has a slimmer, longer grip.
function dumbbell(slim = 1, out = 0) {
  const g = new Group(), grain = grainy();
  const chrome = weathered(grain, {wear:.1, scale:1.2, bump:.006, blocks:slim < 1 ? 0 : -1, metalness:1, roughness:.2, ...far}), rubber = weathered(grain, {wear:.3, scale:2.6, bump:.012, roughness:.62, ...far});
  const print = weathered(grain, {wear:.25, scale:2, bump:.004, roughness:.5, ...far});
  const grip = spin([[0, -.84], [.15, -.84], [.145, -.66], [.15, -.52], [.18, -.25], [.192, 0], [.18, .25], [.15, .52], [.145, .66], [.15, .84], [0, .84]].map(([r, y]) => [r * slim, y * (1 + out / .84)]));
  const bars = [[grip, '#dfe1e8', [0, 0, 0], side]];
  for (const s of [-1, 1]) bars.push([spin([[0, -.07], [.27, -.07], [.3, -.04], [.3, .04], [.27, .07], [0, .07]].map(([r, y]) => [r * (slim + 1) / 2, y])), '#d3d5dd', [s * (.73 + out), 0, 0], side]);
  const hex = new Shape(), R = .7, cut = .09;
  for (let i = 0; i < 6; i++) {
    const at = k => [Math.cos(k * Math.PI / 3) * R, Math.sin(k * Math.PI / 3) * R], [x, y] = at(i), [ax, ay] = at(i - 1), [bx, by] = at(i + 1), k = cut / R;
    hex[i ? 'lineTo' : 'moveTo'](x + (ax - x) * k, y + (ay - y) * k);
    hex.quadraticCurveTo(x, y, x + (bx - x) * k, y + (by - y) * k);
  }
  hex.closePath();
  const block = toCreasedNormals(new ExtrudeGeometry(hex, {depth:.72, bevelSize:.1, bevelOffset:-.06, bevelThickness:.13, bevelSegments:5, curveSegments:4}).translate(0, 0, -.36), .7);
  const heads = [], rings = [], {map, paint} = label(256, 256, pen => {
    pen.fillStyle = '#f4efe6'; pen.textAlign = 'center'; pen.textBaseline = 'middle';
    pen.font = '800 118px PlusJakartaSans'; pen.fillText('VS', 128, 134);
  });
  paint();
  for (const s of [-1, 1]) {
    heads.push([block.clone(), '#26242c', [s * (1.24 + out), 0, 0], [0, Math.PI / 2, 0]], [new TorusGeometry(.47, .03, 10, 56), '#26242c', [s * (1.73 + out), 0, 0], [0, Math.PI / 2, 0]]);
    rings.push([new TorusGeometry(.4, .016, 8, 56), ORANGE, [s * (1.732 + out), 0, 0], [0, Math.PI / 2, 0]]);
    const mark = new Mesh(new PlaneGeometry(.62, .62), new MeshStandardMaterial({map, transparent:true, roughness:.55, polygonOffset:true, polygonOffsetFactor:-2}));
    mark.position.x = s * (1.735 + out);
    mark.rotation.y = s * Math.PI / 2;
    g.add(mark);
  }
  g.add(toy(bars, chrome), toy(heads, rubber), toy(rings, print));
  return g;
}
// A table tennis bat: five-ply blade, sponge and rubber on both sides, and a flared wooden handle.
function bat() {
  const grain = grainy(), g = new Group();
  const wood = weathered(grain, {wear:.75, scale:3, run:[2.4, .09], bump:.006, roughness:.5, ...far}), rubber = weathered(grain, {wear:.1, scale:3.2, bump:.002, roughness:.34, ...far}), sponge = weathered(grain, {wear:.5, scale:6, bump:.01, roughness:.95, ...far});
  const blade = new Shape();
  blade.moveTo(-.17, -.8);
  blade.bezierCurveTo(-.2, -.6, -.5, -.56, -.72, -.28); blade.bezierCurveTo(-1.04, .14, -.98, 1.27, 0, 1.29);
  blade.bezierCurveTo(.98, 1.27, 1.04, .14, .72, -.28); blade.bezierCurveTo(.5, -.56, .2, -.6, .17, -.8);
  // Real rubber stops in a straight line above the handle.
  const sheet = new Shape();
  sheet.moveTo(-.55, -.43);
  sheet.bezierCurveTo(-.61, -.39, -.67, -.34, -.71, -.28); sheet.bezierCurveTo(-1.02, .14, -.96, 1.25, 0, 1.27);
  sheet.bezierCurveTo(.96, 1.25, 1.02, .14, .71, -.28); sheet.bezierCurveTo(.67, -.34, .61, -.39, .55, -.43); sheet.closePath();
  const cut = (shape, depth, z, bevel = .004) => toCreasedNormals(new ExtrudeGeometry(shape, {depth, bevelSize:bevel, bevelOffset:-bevel, bevelThickness:bevel, bevelSegments:2, curveSegments:40}).translate(0, 0, z), .6);
  const plies = ['#d9b98a', '#a87445', '#e0c396', '#a87445', '#d9b98a'].map((c, i) => [cut(blade, .018, -.05 + i * .02, .002), c]);
  const grip = new Shape();
  grip.moveTo(-.15, -.66); grip.bezierCurveTo(-.13, -1, -.15, -1.3, -.21, -1.68); grip.quadraticCurveTo(0, -1.73, .21, -1.68); grip.bezierCurveTo(.15, -1.3, .13, -1, .15, -.66); grip.closePath();
  const half = z => toCreasedNormals(new ExtrudeGeometry(grip, {depth:.055, bevelSize:.07, bevelOffset:-.05, bevelThickness:.075, bevelSegments:6, curveSegments:16}).translate(0, 0, z), 1);
  g.add(toy([...plies, [half(.06), '#8a5530'], [half(-.115), '#8a5530']], wood),
    toy([[cut(sheet, .035, .056), '#f0a63c'], [cut(sheet, .035, -.091), '#f0a63c']], sponge),
    toy([[cut(sheet, .028, .093, .006), '#b5140f'], [cut(sheet, .028, -.121, .006), '#17161a']], rubber),
    // A lens-shaped badge at the top of the handle
    toy([[tube(.062, .012, .062, 28), ORANGE, [0, -.86, .194], [Math.PI / 2, 0, 0]]], rubber));
  g.ball = toy([[new SphereGeometry(.24, 40, 28), '#f6f3ec'], [new TorusGeometry(.2395, .0016, 4, 64), '#d8d3c8', [0, 0, 0], [.5, .4, 0]]], weathered(grain, {wear:.1, scale:5, bump:.003, roughness:.48, ...far}));
  return g;
}

export async function gear(host, kind) {
  const view = stage(host, {fov:24, shadow:3.2}), {scene, camera} = view;
  const thing = kind === 'bat' ? bat() : new Group();
  scene.add(thing);
  // Studio light: bright enough for chrome to sparkle, with a soft shadow on the court behind.
  const {sun, sky} = view, court = new Mesh(new PlaneGeometry(9, 9), new ShadowMaterial({color:'#170f45', opacity:.34}));
  court.position.z = -1.05;
  court.receiveShadow = true;
  scene.add(court);
  sun.position.set(-2.6, 5, 11);
  sun.intensity = 2.5;
  sun.shadow.mapSize.set(512, 512);
  sun.shadow.autoUpdate = false;
  sky.intensity = .35;
  scene.environmentIntensity = .85;
  if (thing.ball) scene.add(thing.ball);
  let man, weight;
  if (kind !== 'bat') {
    man = athlete(innerWidth < 800 ? .8 : 1);
    for (const step of man.steps) { await pause(); step(); }
    thing.add(man, weight = dumbbell(.52, .14));
    // He stands on the court, seen from high up, and his shadow falls behind him.
    court.position.set(0, 0, 0);
    court.rotation.x = -Math.PI / 2;
    thing.add(court);
    thing.position.y = -2.12;
    thing.rotation.x = TILT;
    sun.position.set(-2.2, 9, 8);
    Object.assign(sun.shadow.camera, {left:-4, right:4, top:4, bottom:-4});
  }
  view.fit = () => { camera.position.set(0, 0, kind === 'bat' ? 10.4 : 14.6); };
  const lean = {x:0, y:0, tx:0, ty:0};
  if (!calm.matches) host.parentNode.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = host.getBoundingClientRect();
    lean.tx = (e.clientX - r.left - r.width / 2) / r.width;
    lean.ty = (e.clientY - r.top - r.height / 2) / r.height;
  }, {passive:true});
  let lift = -9, clock = 0, count = 0;
  const act = () => { if (clock - lift > (man ? 6 : 1)) lift = clock; view.wake(); };
  host.addEventListener('pointerenter', act);
  host.addEventListener('click', act);
  view.warm = [() => view.frame(0, 0)];
  view.frame = (dt, now) => {
    clock = calm.matches ? 2 : now;
    sun.shadow.needsUpdate = count++ % 2 === 0 || calm.matches; // A soft shadow can skip every second frame.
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
      // A slow press: a small dip of the knees, up, a hold overhead and a controlled way down.
      if (calm.matches) lift = clock - 2.6;
      else if (clock - lift > 8) lift = clock;
      const s = clock - lift, p = smooth((s - .55) / 1.35) * (1 - smooth((s - 3.4) / 1.9)), still = 1 - smooth(s * 2) * (1 - smooth((s - 5.2) / .8));
      const dip = .1 * smooth(s / .45) * (1 - smooth((s - .5) / .4)) + .04 * smooth((s - 4.7) / .5) * (1 - smooth((s - 5.3) / .7));
      const breath = Math.sin(clock * 1.9) * .012 * still, [y, z] = man.pose(p + breath * .5, dip - breath);
      weight.position.set(0, y, z);
      weight.rotation.set(.35 - p * .5, 0, Math.sin(clock * 1.3) * .012 * p);
      thing.rotation.y = -.48 + lean.x * .35;
    }
    return true;
  };
  return view;
}
