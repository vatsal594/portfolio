// Career: the desk computer rolls past three islands as the page scrolls.
import { CatmullRomCurve3, Group, TorusGeometry, TubeGeometry, Vector3, SphereGeometry, ExtrudeGeometry, Shape, IcosahedronGeometry } from 'three';
import { block, clamp, computer, CREAM, floor, GLOW, GREEN, INK, label, LILAC, MINT, ORANGE, pause, pop, rounded, SAND, smooth, stage, sticker, toy, tube, VIOLET, WHITE, YELLOW } from './kit.js';

const GAP = 15.5;
const ball = (r, d = 24) => new SphereGeometry(r, d, d / 2);

function graduation() {
  const books = [[2.5, .46, 1.8, VIOLET, .2, .1], [2.25, .4, 1.65, ORANGE, .66, -.16], [2.1, .44, 1.55, MINT, 1.1, .12]].map(([w, h, d, color, y, turn]) => {
    const g = toy([
      [rounded(w, h, d, .06), color], [block(w - .1, h - .16, d - .1), WHITE, [.09, 0, .07]], [rounded(.1, h + .02, d, .04), color, [-w / 2 + .05, 0, 0]],
      [block(.36, h + .015, .2), CREAM, [-w / 2 + .5, 0, d / 2 - .09]]
    ]);
    g.position.y = y + .1;
    g.rotation.y = turn;
    return g;
  });
  const cap = toy([
    [tube(.62, .46, .55), INK, [0, .2, 0]], [rounded(1.9, .1, 1.9, .04), INK, [0, .48, 0], [0, .75, 0]], [ball(.09), YELLOW, [0, .56, 0]],
    [block(.05, .035, .95), YELLOW, [.34, .55, .34], [0, .78, 0]], [tube(.035, .6), YELLOW, [.68, .27, .68]], [tube(.1, .26, .05), YELLOW, [.68, -.1, .68]]
  ]);
  cap.position.y = 1.58;
  const pencil = toy([
    [tube(.13, 1.7, .13, 6), YELLOW, [0, .95, 0]], [tube(.13, .3, .02, 6), SAND, [0, 1.95, 0]], [tube(.045, .11, .01, 6), INK, [0, 2.06, 0]],
    [tube(.135, .12), LILAC, [0, .1, 0]], [tube(.13, .18), ORANGE, [0, 0, 0]]
  ]);
  pencil.position.set(1.72, .2, .35);
  pencil.rotation.z = -.16;
  const mug = toy([[tube(.34, .72, .36), WHITE, [0, .36, 0]], [tube(.29, .02), '#5b3a2e', [0, .725, 0]], [new TorusGeometry(.2, .06, 10, 24), WHITE, [-.42, .38, 0]]]);
  mug.position.set(-1.85, .1, .6);
  return [...books, cap, pencil, mug];
}

function partnerships() {
  const globe = new Group();
  const pins = [[.5, .3], [1.5, .75], [2.5, .1], [3.4, .6], [4.5, .25], [5.5, -.15], [0, -.35], [2, -.45]].map(([a, h]) =>
    new Vector3(Math.cos(a) * Math.cos(h), Math.sin(h), Math.sin(a) * Math.cos(h)).multiplyScalar(1.22));
  const parts = [[ball(1.2, 48), VIOLET]];
  for (const y of [-.62, 0, .62]) parts.push([new TorusGeometry(Math.sqrt(1.455 - y * y), .016, 6, 64), LILAC, [0, y, 0], [Math.PI / 2, 0, 0]]);
  for (let i = 0; i < 4; i++) parts.push([new TorusGeometry(1.207, .016, 6, 64), LILAC, [0, 0, 0], [0, i * Math.PI / 4, 0]]);
  pins.forEach((p, i) => {
    parts.push([ball(.1, 16), [ORANGE, YELLOW, MINT][i % 3], p.toArray()]);
    const q = pins[(i + 2) % pins.length], mid = p.clone().add(q).normalize().multiplyScalar(1.3 + p.distanceTo(q) * .24);
    parts.push([new TubeGeometry(new CatmullRomCurve3([p, mid, q]), 24, .022, 6), WHITE]);
  });
  const world = toy(parts);
  globe.add(world);
  world.position.y = 1.72;
  world.rotation.z = -.35;
  const stand = toy([[tube(.72, .16, .6), INK, [0, .18, 0]], [tube(.09, .5), INK, [0, .42, 0]]]);
  const racks = [[-2.15, 0, 2.3], [2.2, -.25, 1.75]].map(([x, z, h], n) => {
    const shelves = [[rounded(1.15, h, 1, .1), n ? WHITE : CREAM, [0, h / 2 + .1, 0]]];
    for (let y = .42; y < h; y += .42) shelves.push([rounded(.92, .3, .05, .04), INK, [0, y, .5]],
      [ball(.045, 10), MINT, [.34, y, .53]], [ball(.045, 10), y > .8 && y < 1.3 ? ORANGE : MINT, [.2, y, .53]], [block(.34, .05, .02), LILAC, [-.2, y, .53]]);
    const r = toy(shelves);
    r.position.set(x, 0, z);
    r.rotation.y = n ? -.35 : .35;
    return r;
  });
  globe.spin = world;
  return [stand, globe, ...racks];
}

function pricing() {
  const calculator = new Group();
  const keys = [[rounded(2.3, 2.9, .5, .18), WHITE, [0, 1.5, 0]], [rounded(1.9, .8, .08, .05), INK, [0, 2.3, .25]]];
  for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) keys.push([rounded(.38, .38, .18, .07), c === 3 ? ORANGE : r === 2 && c === 0 ? GREEN : SAND, [-.72 + c * .48, 1.5 - r * .48, .3]]);
  calculator.add(toy(keys));
  const text = label(512, 216, (pen, minutes) => {
    pen.fillStyle = GLOW;
    pen.textAlign = 'right';
    pen.font = '800 150px PlusJakartaSans, Arial';
    pen.fillText(minutes, 330, 160);
    pen.textAlign = 'left';
    pen.font = '700 62px PlusJakartaSans, Arial';
    pen.fillText('min', 348, 160);
  });
  const screen = sticker(1.82, .77, text.map);
  screen.position.set(0, 2.3, .3);
  calculator.add(screen);
  calculator.rotation.x = -.14;
  calculator.position.z = -.1;
  const coins = [[1.75, .2, 7], [2.15, 1, 4], [1.25, 1.15, 2]].map(([x, z, n]) => {
    const parts = [];
    for (let i = 0; i < n; i++) parts.push([tube(.36, .13), i % 2 ? '#ffd577' : YELLOW, [Math.sin(i * 2.1) * .035, .17 + i * .14, Math.cos(i * 1.7) * .035]]);
    parts.push([new TorusGeometry(.25, .025, 6, 28), '#e69a1e', [0, .17 + (n - 1) * .14 + .07, 0], [Math.PI / 2, 0, 0]]);
    const g = toy(parts);
    g.position.set(x, 0, z);
    return g;
  });
  const outline = new Shape();
  outline.moveTo(-.9, .5); outline.lineTo(.5, .5); outline.lineTo(.95, 0); outline.lineTo(.5, -.5); outline.lineTo(-.9, -.5); outline.closePath();
  const tag = new Group();
  tag.add(toy([[new ExtrudeGeometry(outline, {depth:.1, bevelSize:.05, bevelThickness:.04, bevelSegments:3}), ORANGE], [new TorusGeometry(.1, .035, 8, 24), WHITE, [.58, 0, .15]]]));
  const offer = label(256, 128, pen => { pen.fillStyle = WHITE; pen.font = '800 96px PlusJakartaSans, Arial'; pen.textAlign = 'center'; pen.fillText('25%', 128, 98); });
  offer.paint();
  const percent = sticker(1.1, .55, offer.map);
  percent.position.set(-.22, 0, .16);
  tag.add(percent);
  tag.position.set(-2, .78, .5);
  tag.rotation.set(-.1, .35, .1);
  let shown;
  calculator.count = minutes => { if (shown !== minutes) text.paint(shown = minutes); };
  calculator.count(12);
  return [calculator, ...coins, tag];
}

export async function journey(host, section) {
  const view = stage(host, {fov:24, shadow:8}), {scene, camera, sun} = view;
  scene.add(floor(.2, 120));
  const chapters = [...section.querySelectorAll('li')];
  const sets = [];
  for (const build of [graduation, partnerships, pricing]) { sets.push(build()); await pause(); }
  const islands = sets.map((props, i) => {
    const island = new Group();
    const base = toy([[tube(3.35, .2, 3.25, 72), [WHITE, WHITE, WHITE][i], [0, 0, 0]]]);
    base.castShadow = false;
    island.add(base, ...props);
    island.position.x = i * GAP;
    props.forEach((p, n) => p.order = n);
    scene.add(island);
    return {island, props};
  });
  const globe = islands[1].props[1], calculator = islands[2].props[0];
  // Small stones mark the road between the islands.
  const stones = [];
  for (let x = -5.6; x < GAP * 2 + 6; x += .74) stones.push([rounded(.42, .07, .2, .03), WHITE, [x, .03, road(x)], [0, -slope(x), 0]]);
  const path = toy(stones);
  path.castShadow = false;
  scene.add(path);
  await pause();
  const clouds = [[2.5, 5, -6, 1], [8.5, 5.6, -7, 1.3], [16.5, 5.2, -6, .9], [22, 5.8, -7, 1.2], [29, 5.3, -6, 1]].map(([x, y, z, s]) => {
    const c = toy([[ball(.6), WHITE], [ball(.44), WHITE, [.62, -.1, 0]], [ball(.4), WHITE, [-.6, -.13, 0]], [ball(.36), WHITE, [.1, -.16, .3]]]);
    c.castShadow = false;
    c.position.set(x, y, z);
    c.scale.set(s, s * .72, s);
    c.home = x;
    scene.add(c);
    return c;
  });
  const sparks = toy([[new IcosahedronGeometry(.12), ORANGE, [-1.1, 3.6, .4]], [new IcosahedronGeometry(.09), LILAC, [1.2, 3.9, 0]], [new IcosahedronGeometry(.1), YELLOW, [.3, 4.3, -.4]]]);
  sparks.castShadow = false;
  islands[2].island.add(sparks);
  const robot = computer();
  robot.scale.setScalar(.92);
  scene.add(robot);

  function road(x) { return 2.35 + Math.sin((x / GAP - .5) * Math.PI * 2) * .0 + Math.cos(x / GAP * Math.PI * 2) * .75; }
  function slope(x) { return -Math.sin(x / GAP * Math.PI * 2) * .75 * Math.PI * 2 / GAP; }

  let top = 0, span = 1, at = 0, speed = 0, shown = -1;
  const measure = () => {
    const r = section.getBoundingClientRect();
    top = r.top + scrollY;
    span = Math.max(1, r.height - innerHeight);
  };
  view.fit = () => {
    measure();
    const narrow = view.width < 800;
    const need = narrow ? 7.6 : 15.5;
    const distance = Math.max(need / 2 / Math.tan(camera.fov * Math.PI / 360) / camera.aspect, narrow ? 20 : 17);
    view.near = {narrow, distance};
  };
  view.frame = (dt, now) => {
    const p = clamp((scrollY - top) / span) * 2;
    const leg = Math.min(1, Math.floor(p));
    const target = leg + smooth((p - leg - .22) / .56);
    at += (target - at) * Math.min(1, dt * 9);
    if (Math.abs(target - at) > 1.2) at = target;
    const x = at * GAP, drive = (x - (robot.lastX ?? x)) / Math.max(dt, .001);
    robot.lastX = x;
    speed += (drive - speed) * Math.min(1, dt * 8);
    const rolling = Math.min(1, Math.abs(speed) / 4);
    const bx = x - .2;
    robot.position.set(bx, .03 + Math.abs(Math.sin(now * 13)) * .05 * rolling, road(bx));
    robot.rotation.set(0, rolling * Math.sign(speed) * 1.05 * (1 - .15) - slope(bx) * rolling + (1 - rolling) * (.16 + Math.sin(now * 1.1) * .14), -speed * .008);
    islands.forEach(({props}, i) => {
      const near = i ? clamp((at - i + .62) / .55) : clamp((now - (view.born ??= now)) / 1.1);
      props.forEach(prop => {
        const s = pop(clamp(near * 1.9 - prop.order * (.9 / props.length)));
        prop.scale.setScalar(Math.max(.001, s));
      });
    });
    globe.spin.rotation.y = now * .35;
    const made = clamp((at - 1.55) / .45);
    calculator.count(Math.round(12 - 10 * smooth(made)));
    sparks.visible = made > .95;
    sparks.rotation.y = now * .6;
    for (const c of clouds) c.visible = !view.near.narrow, c.position.x = c.home + Math.sin(now * .12 + c.home) * .8;
    const {narrow, distance} = view.near;
    const side = narrow ? 0 : -3.1;
    camera.position.set(x + side + 1.6, distance * .3 + 1.2, distance * .955);
    camera.lookAt(x + side, narrow ? 3.5 : 1.75, 0);
    sun.position.set(x - 5, 11, 7);
    sun.target.position.set(x, 0, 0);
    const chapter = Math.round(at);
    if (chapter !== shown) {
      shown = chapter;
      section.dataset.chapter = chapter;
    }
    const settled = Math.abs(at - chapter) < .2;
    chapters.forEach((li, i) => li.classList.toggle('now', settled && i === chapter));
    return true;
  };
  // Tabbing to the link in a later chapter brings that chapter into view.
  section.addEventListener('focusin', e => {
    const i = chapters.indexOf(e.target.closest('li'));
    if (i >= 0 && i !== shown && section.classList.contains('pinned')) { measure(); scrollTo({top:top + span * i / 2, behavior:'instant'}); }
  });
  // The corner companion steps aside while its twin is on the road.
  new IntersectionObserver(([e]) => document.documentElement.classList.toggle('riding', e.isIntersecting), {rootMargin:'-45% 0px'}).observe(section);
  new ResizeObserver(measure).observe(document.body);
  return view;
}
