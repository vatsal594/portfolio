// About: a miniature Mumbai that follows the real time there, or any time the visitor picks.
import { BoxGeometry, Color, ExtrudeGeometry, Fog, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, Path, PlaneGeometry, Shape, SphereGeometry, CylinderGeometry, Quaternion, Vector3, Euler } from 'three';
import { block, calm, clamp, CREAM, INK, LILAC, MINT, ORANGE, pause, rounded, SAND, smooth, stage, toy, tube, VIOLET, WHITE, YELLOW } from './kit.js';

const STONE = '#e2b57a', DECK = 1.15;
// hour, sky top, sky bottom, sea, light, light strength, darkness
const DAY = [
  [0, '#1c1a3d', '#3b3470', '#2a2a5c', '#9fa8ff', .6, 1], [5, '#2b2858', '#6a4f8c', '#3b3a74', '#a9a5ff', .8, .9],
  [6.4, '#8f8be0', '#ffc3a0', '#8f93cf', '#ffcfa6', 1.5, .35], [8.5, '#8fc7f5', '#dff1ff', '#63b0d6', '#fff0d8', 2.2, 0],
  [16, '#8fc7f5', '#e6f2fb', '#5dadd4', '#fff0d8', 2.2, 0], [18.3, '#7d74d6', '#ff9d6b', '#9a7fbd', '#ffb37a', 1.8, .4],
  [19.6, '#332c68', '#a0598a', '#40397a', '#b7a4ff', .9, .9], [24, '#1c1a3d', '#3b3470', '#2a2a5c', '#9fa8ff', .6, 1]
].map(([h, ...rest]) => [h, ...rest.map(v => typeof v === 'string' ? new Color(v) : v)]);
export function weather(hour) {
  const i = Math.max(1, DAY.findIndex(k => k[0] >= hour)), a = DAY[i - 1], b = DAY[i], t = smooth((hour - a[0]) / (b[0] - a[0]));
  return a.slice(1).map((v, n) => v.isColor ? v.clone().lerp(b[n + 1], t) : v + (b[n + 1] - v) * t);
}

// A thin rod between two points, for the bridge cables.
function rod(from, to, r, color) {
  const a = new Vector3(...from), b = new Vector3(...to), d = b.clone().sub(a);
  const g = new CylinderGeometry(r, r, d.length(), 5);
  const turn = new Euler().setFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()), 'ZYX');
  return [g, color, a.add(b).multiplyScalar(.5).toArray(), [turn.x, turn.y, turn.z]];
}

function bridge() {
  const parts = [[block(64, .22, 1.9), CREAM, [0, DECK, 0]], [block(64, .03, 1.5), '#55506b', [0, DECK + .12, 0]], [block(64, .16, .07), WHITE, [0, DECK + .2, .92]], [block(64, .16, .07), WHITE, [0, DECK + .2, -.92]]];
  for (let x = -30; x <= 30; x += 1.2) parts.push([block(.5, .01, .06), WHITE, [x, DECK + .145, 0]]);
  for (let x = -29; x <= 30; x += 4.9) parts.push([rounded(.5, 2.2, 1.2, .1), SAND, [x, 0, 0]]);
  for (const x of [1.6, 9.4]) {
    for (const z of [-1, 1]) parts.push(rod([x, -.4, z * 1.5], [x, 4.3, z * .16], .17, WHITE));
    parts.push([rounded(.38, 1.9, .5, .1), WHITE, [x, 5, 0]], [new SphereGeometry(.1, 10, 8), ORANGE, [x, 6.02, 0]]);
    for (const s of [-1, 1]) for (let i = 1; i < 8; i++) for (const z of [-.9, .9]) parts.push(rod([x, 5.75 - i * .16, 0], [x + s * i * .5, DECK + .2, z], .018, WHITE));
  }
  return toy(parts);
}

function gateway() {
  const face = new Shape();
  face.moveTo(-1.7, 0); face.lineTo(1.7, 0); face.lineTo(1.7, 2.35); face.lineTo(.95, 2.35); face.lineTo(.95, 2.75); face.lineTo(-.95, 2.75); face.lineTo(-.95, 2.35); face.lineTo(-1.7, 2.35); face.closePath();
  const arch = (x, w, h) => {
    const p = new Path();
    p.moveTo(x - w, .001); p.lineTo(x - w, h); p.quadraticCurveTo(x - w, h + w * .95, x, h + w * 1.35); p.quadraticCurveTo(x + w, h + w * .95, x + w, h); p.lineTo(x + w, .001); p.closePath();
    face.holes.push(p);
  };
  arch(0, .56, 1.15); arch(-1.25, .24, .85); arch(1.25, .24, .85);
  const parts = [[new ExtrudeGeometry(face, {depth:1.1, bevelSize:.03, bevelThickness:.03, bevelSegments:2, curveSegments:14}), STONE, [0, .45, -.55]],
    [block(3.56, .1, 1.3), '#f0cb96', [0, 2.62, 0]], [block(2.06, .1, 1.3), '#f0cb96', [0, 3.2, 0]], [block(2.9, .07, .06), '#c9955a', [0, 2.35, .6]]];
  for (const x of [-.86, .86]) for (const z of [-.5, .5]) parts.push([tube(.14, .8, .13, 12), '#f0cb96', [x, 3.55, z]], [new SphereGeometry(.17, 14, 10), STONE, [x, 3.98, z]], [tube(.015, .3, .015, 6), YELLOW, [x, 4.2, z]]);
  // The stone pier it stands on
  parts.push([rounded(6.2, .75, 3.3, .2), '#cfa77a', [0, .08, .1]], [rounded(6, .1, 3.1, .05), '#f3d9b2', [0, .45, .1]]);
  for (let x = -2.8; x < 3; x += .8) parts.push([tube(.05, .26, .05, 8), WHITE, [x, .6, 1.5]]);
  return toy(parts);
}

function palm(h, lean) {
  const parts = [];
  for (let i = 0; i < 5; i++) parts.push([tube(.085 - i * .008, h / 5 + .03, .075 - i * .008, 8), '#a8764c', [lean * (i / 5) ** 2, h * (i + .5) / 5, 0]]);
  for (let i = 0; i < 7; i++) {
    const a = i * Math.PI * 2 / 7, out = d => [lean + Math.cos(a) * d, 0, Math.sin(a) * d];
    for (const [d, y, tilt, w] of [[.26, h + .05, -.1, .5], [.66, h - .08, -.65, .44]]) {
      const g = new SphereGeometry(.5, 8, 6).scale(w, .05, .13).rotateZ(tilt).rotateY(-a);
      parts.push([g, i % 2 ? '#3f9d73' : '#2f8661', [out(d)[0], y, out(d)[2]]]);
    }
  }
  return parts;
}

// Repeatable "random" numbers keep the skyline the same on every visit.
let seed = 11;
const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647;
function skyline() {
  const shapes = [], lit = [], dark = [], colors = ['#f6e3cf', '#cfc4f5', '#f7bfa3', '#bfe3d2', WHITE, '#f4d79b'];
  for (const row of [1, 0]) for (let x = -19; x < 19;) {
    const w = 1 + dice() * .9, h = (row ? 1.9 : .9) + dice() * (row ? 2.5 : 1.2), z = -8.4 - row * 2.2, c = colors[Math.floor(dice() * colors.length)];
    shapes.push([rounded(w, h, 1.4, .09, 1), c, [x + w / 2, h / 2 + .3, z]]);
    if (dice() > .5) shapes.push([rounded(w * .5, .36, .7, .05, 1), c, [x + w / 2, h + .42, z]]);
    else if (row) shapes.push([tube(.025, .8, .025, 5), INK, [x + w / 2, h + .6, z]]);
    for (let y = .75; y < h; y += .42) for (let k = .24; k < w - .16; k += .3) (dice() > .42 ? lit : dark).push([new BoxGeometry(.14, .2, .02), '#ffffff', [x + k, y, z + .71]]);
    x += w + .12;
  }
  shapes.push([rounded(44, .7, 6, .2), '#e7d3b6', [0, 0, -9]], [block(44, .1, .2), WHITE, [0, .4, -6.1]]);
  for (let x = -18; x < 19; x += 2.3) shapes.push(...palm(.9, .1).map(([g, c, at]) => [g, c, [at[0] + x, at[1] + .3, at[2] - 6.6]]));
  return [toy(shapes), lit, dark];
}

const wheels = (xs, z, r, y) => xs.flatMap(x => [-z, z].map(s => [tube(r, .1, r, 16), INK, [x, y, s], [Math.PI / 2, 0, 0]]));
const taxi = () => toy([
  [rounded(1.3, .34, .62, .1), INK, [0, .34, 0]], [rounded(.72, .36, .56, .11), '#d8ecf5', [-.04, .6, 0]], [rounded(.66, .09, .58, .04), YELLOW, [-.04, .79, 0]], [rounded(.22, .09, .16, .03), WHITE, [-.04, .87, 0]],
  [rounded(.04, .1, .5, .01), YELLOW, [.65, .36, 0]], ...wheels([-.4, .4], .29, .15, .17)
]);
const bus = () => toy([
  [rounded(2, 1.28, .68, .1), '#e0382f', [0, .84, 0]], [block(1.8, .27, .7), '#d8ecf5', [0, .7, 0]], [block(1.8, .27, .7), '#d8ecf5', [0, 1.18, 0]], [block(1.84, .07, .705), WHITE, [0, .95, 0]],
  ...[-.6, -.2, .2, .6].map(x => [block(.05, .8, .71), '#e0382f', [x, .94, 0]]), ...wheels([-.62, .62], .31, .18, .2)
]);
const ferry = color => toy([
  [rounded(1.7, .36, .7, .14), color, [0, .16, 0]], [rounded(1.5, .1, .6, .03), SAND, [0, .36, 0]], [rounded(.8, .34, .46, .06), WHITE, [-.14, .56, 0]], [block(.62, .13, .47), INK, [-.14, .6, 0]],
  [rounded(.95, .06, .56, .02), ORANGE, [-.14, .76, 0]], [tube(.02, .6, .02, 6), INK, [.5, .7, 0]], [block(.24, .14, .01), YELLOW, [.38, .92, 0]]
]);

export async function mumbai(host, panel) {
  const view = stage(host, {fov:22, shadow:11}), {scene, camera, sun, sky} = view;
  scene.fog = new Fog('#ffffff', 27, 62);
  const sea = new Mesh(new PlaneGeometry(160, 60), new MeshStandardMaterial({roughness:.35}));
  sea.rotation.x = -Math.PI / 2;
  sea.position.z = -12;
  sea.receiveShadow = true;
  const glass = new MeshBasicMaterial({vertexColors:true}), shade = new MeshBasicMaterial({vertexColors:true});
  const [town, lit, dark] = skyline();
  await pause();
  const lamps = toy(lit, glass), blinds = toy(dark, shade);
  await pause();
  const bulb = new MeshBasicMaterial({color:'#ffe9a8', transparent:true, fog:false});
  const beams = toy([...Array(14)].map((_, i) => [new SphereGeometry(.075, 8, 6), '#ffffff', [-29 + i * 4.4, DECK + .62, -2.9]]), bulb);
  const posts = toy([...Array(14)].map((_, i) => [tube(.02, .5, .02, 5), INK, [-29 + i * 4.4, DECK + .35, -2.9]]));
  const span = bridge();
  await pause();
  span.position.z = -2;
  const arch = gateway(), trees = toy([...palm(2, .3).map(([g, c, at]) => [g, c, [at[0] + 2.35, at[1] + .45, at[2] + .8]]), ...palm(1.5, -.25).map(([g, c, at]) => [g, c, [at[0] - 2.4, at[1] + .45, at[2] + .9]])]);
  const pier = new Group();
  pier.add(arch, trees);
  pier.rotation.y = .3;
  pier.position.set(-4.9, 0, .6);
  await pause();
  const cars = [[taxi(), 2.1, -1.55, 1, -5], [bus(), 1.35, -2.45, -1, 6], [taxi(), 1.9, -1.55, 1, 9]].map(([mesh, speed, z, way, x]) => {
    const lights = new Mesh(new BoxGeometry(.05, .09, .44), bulb);
    lights.position.set(mesh.geometry.boundingBox?.max.x ?? .68, .38, 0);
    const car = new Group();
    car.add(mesh, lights);
    if (way < 0) lights.position.x = 1.02;
    car.scale.setScalar(1.05);
    car.rotation.y = way < 0 ? Math.PI : 0;
    car.position.set(x, DECK + .13, z);
    scene.add(car);
    return {car, speed:speed * way, hop:-9};
  });
  const boats = [[ferry(VIOLET), .1, 1.3, .22], [ferry(MINT), 5.6, -.45, -.16]].map(([b, x, z, speed]) => { b.position.set(x, 0, z); if (speed < 0) b.rotation.y = Math.PI; scene.add(b); return {b, x, speed}; });
  await pause();
  const disc = (r, color) => new Mesh(new SphereGeometry(r, 32, 20), new MeshBasicMaterial({color, fog:false, toneMapped:false}));
  const day = disc(1.25, '#ffd66b'), moon = disc(.85, '#f6f1ff');
  const stars = toy([...Array(46)].map(() => [new SphereGeometry(.03 + dice() * .05, 6, 4), WHITE, [-24 + dice() * 48, 5.5 + dice() * 9, -24]]), new MeshBasicMaterial({transparent:true, fog:false}));
  for (const quiet of [lamps, blinds, beams, stars]) quiet.castShadow = quiet.receiveShadow = false;
  scene.add(sea, town, lamps, blinds, posts, beams, span, pier, day, moon, stars);

  const warm = new Color('#ffd27a'), pane = new Color('#6f7fa8'), night = new Color('#2b2850');
  function paint(hour) {
    const [top, low, water, lightColor, strength, darkness] = weather(hour);
    host.style.background = `linear-gradient(#${top.getHexString()}, #${low.getHexString()} 62%)`;
    scene.fog.color.copy(low);
    sea.material.color.copy(water);
    sun.color.copy(lightColor);
    sun.intensity = strength;
    sky.intensity = .75 - darkness * .2;
    scene.environmentIntensity = .55 - darkness * .38;
    glass.color.copy(pane).lerp(warm, smooth(darkness * 1.5));
    shade.color.copy(pane).lerp(night, darkness);
    bulb.opacity = darkness;
    beams.visible = bulb.opacity > .02;
    for (const {car} of cars) car.children[1].visible = beams.visible;
    stars.material.opacity = clamp(darkness * 2 - 1);
    stars.visible = stars.material.opacity > 0;
    const arc = (from, length) => ((hour - from + 24) % 24) / length * Math.PI, a = arc(6, 12.8), m = arc(18.6, 11.6);
    const wide = Math.min(13, view.camera.aspect * 5.4);
    day.position.set(-Math.cos(a) * wide, 3 + Math.sin(a) * 4.9, -25);
    moon.position.set(-Math.cos(m) * wide, 3.2 + Math.sin(m) * 5, -25);
    day.visible = a < Math.PI; moon.visible = m < Math.PI;
    const s = day.visible ? a : m;
    sun.position.set(-Math.cos(s) * 9, 5 + Math.sin(s) * 8, 8);
  }

  // The slider starts at the real time in Mumbai and keeps up with it until someone moves it.
  const slider = panel.querySelector('input'), text = panel.querySelector('output'), say = panel.querySelector('.when'), reset = panel.querySelector('.reset');
  const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
  let live = true, goal = 0, hour;
  const show = minutes => {
    goal = minutes / 60;
    const time = [minutes / 60, minutes % 60].map(n => String(Math.floor(n)).padStart(2, '0')).join(':');
    text.textContent = time;
    slider.setAttribute('aria-valuetext', time);
    say.textContent = live ? 'Right now in Mumbai' : 'Mumbai at';
    reset.hidden = live;
    view.wake();
  };
  const sync = () => {
    if (!live) return;
    const [h, m] = clock.format(new Date()).split(':').map(Number);
    slider.value = h * 60 + m;
    show(h * 60 + m);
  };
  slider.addEventListener('input', () => { live = false; show(+slider.value); });
  reset.addEventListener('click', () => { live = true; sync(); slider.focus(); });
  setInterval(sync, 15000);
  sync();
  panel.querySelector('.dial').hidden = false;

  const lean = {x:0, to:0};
  if (!calm.matches) host.addEventListener('pointermove', e => { if (e.pointerType === 'mouse') lean.to = e.offsetX / view.width - .5; }, {passive:true});
  let time = 0;
  host.addEventListener('click', () => { cars.forEach((c, i) => c.hop = time + i * .12); view.wake(); });
  view.fit = () => {
    const narrow = view.camera.aspect < 1.5;
    view.far = narrow ? 31 : 23;
    view.at = narrow ? -2.5 : 0;
  };
  view.frame = dt => {
    // The day winds forward to the present when the city first comes into view.
    if (hour === undefined) hour = calm.matches ? goal : Math.max(0, goal - 5);
    hour = calm.matches ? goal : hour + (goal - hour) * Math.min(1, dt * 3.2);
    paint(hour);
    if (!calm.matches) time += dt;
    lean.x += (lean.to - lean.x) * Math.min(1, dt * 4);
    camera.position.set(view.at + lean.x * 3.4, 5.1, view.far);
    camera.lookAt(view.at + lean.x * .6, view.camera.aspect < 1.5 ? 1.5 : 2.75, -2);
    for (const c of cars) {
      if (!calm.matches) c.car.position.x += c.speed * dt;
      if (Math.abs(c.car.position.x) > 17) c.car.position.x = -17 * Math.sign(c.speed);
      const t = (time - c.hop) / .55;
      c.car.position.y = DECK + .13 + (t > 0 && t < 1 ? Math.sin(t * Math.PI) * .9 : 0);
      c.car.rotation.z = t > 0 && t < 1 ? Math.sin(t * Math.PI * 2) * .16 : 0;
    }
    boats.forEach(({b, x, speed}, i) => {
      b.position.set(x + Math.sin(time * speed + i) * .9, .02 + Math.sin(time * 1.4 + i * 2) * .05, b.position.z);
      b.rotation.z = Math.sin(time * 1.2 + i) * .05;
    });
    return true;
  };
  return view;
}
