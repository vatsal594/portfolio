// Career: the desk computer rolls past three islands as the page scrolls.
import { CatmullRomCurve3, ExtrudeGeometry, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three';
import { block, clamp, computer, CREAM, floor, GLOW, label, ORANGE, pause, pop, rounded, smooth, stage, sticker, toy, tube } from './kit.js';
import { grainy, weathered } from './finish.js';
import { atlas } from './globe.js';

const GAP = 15.5, flat = [Math.PI / 2, 0, 0];
const ball = (r, d = 24) => new SphereGeometry(r, d, d / 2);
// A turned shape must run from bottom to top, or it comes out inside out.
const spin = (points, sides = 48) => new LatheGeometry((points[0][1] > points.at(-1)[1] ? points.reverse() : points).map(p => new Vector2(...p)), sides);
const cord = (points, r, steps = 24) => new TubeGeometry(new CatmullRomCurve3(points.map(p => new Vector3(...p))), steps, r, 6);

// Real surfaces, shared by all three islands. Each one darkens slightly where it meets the table.
let real;
function surfaces() {
  const make = (o = {}) => weathered(grainy(), {ground:.02, rise:.42, ...o});
  real = {
    cloth:make({wear:.3, scale:5, bump:.014, roughness:.86}), paper:make({wear:.55, scale:3, run:[.05, 7], bump:.012, roughness:.95}), felt:make({wear:.35, scale:6, bump:.02, roughness:1}),
    thread:make({wear:.5, scale:6, run:[3, .2], bump:.01, roughness:.5}), lacquer:make({wear:.1, scale:3, bump:.003, roughness:.3}), glaze:make({wear:.06, scale:2, bump:.002, roughness:.16}),
    oak:weathered(grainy(), {wear:.6, scale:1.1, run:[.1, 2.6], bump:.012, roughness:.55, ground:-9, rise:1}), walnut:make({wear:.6, scale:2, run:[2, .3], bump:.006, roughness:.42}),
    brass:make({wear:.2, scale:2, bump:.003, metalness:1, roughness:.26}), coin:make({wear:.1, scale:3, bump:.0035, blocks:-2, metalness:1, roughness:.3, ground:-.5}), metal:make({wear:.16, scale:3, bump:.005, metalness:.55, roughness:.44}),
    casing:make({wear:.13, scale:5, bump:.006, roughness:.5}), stone:weathered(grainy(), {wear:.4, scale:1.4, bump:.03, roughness:.9, ground:-9, rise:1}), rubber:make({wear:.3, scale:4, bump:.01, roughness:.8}),
    glass:new MeshStandardMaterial({vertexColors:true, roughness:.08, metalness:.2}), light:new MeshBasicMaterial({vertexColors:true, toneMapped:false})
  };
}
const prop = (...meshes) => { const g = new Group(); g.add(...meshes); return g; };

function graduation() {
  const books = [[2.5, .46, 1.8, '#4534a4', .2, .1], [2.25, .4, 1.65, '#c2421d', .66, -.16], [2.1, .44, 1.55, '#2f8763', 1.1, .12]].map(([w, h, d, color, y, turn]) => {
    const boards = [[rounded(w, .05, d, .02), color, [0, h / 2 - .025, 0]], [rounded(w, .05, d, .02), color, [0, .025 - h / 2, 0]], [rounded(.09, h, d, .04, 3), color, [-w / 2 + .03, 0, 0]]];
    const gold = [-.3, -.22, .24].map(z => [block(.012, h * .8, .03), '#e0b45a', [-w / 2 - .016, 0, z * d]]);
    const g = prop(toy(boards, real.cloth), toy([[block(w - .16, h - .1, d - .14), '#efe6d2', [0, 0, 0]]], real.paper), toy(gold, real.brass));
    g.position.y = y + .12;
    g.rotation.y = turn;
    return g;
  });
  // The tassel hangs from a twisted cord and is made of separate threads.
  const threads = [[cord([[0, .54, 0], [.3, .545, .3], [.62, .535, .62], [.7, .47, .7], [.71, .2, .71], [.71, .02, .71]], .022, 40), '#d99a2b']];
  for (let i = 0; i < 26; i++) { const a = i * 2.4, r = .012 + .05 * Math.sqrt(i / 26); threads.push([cord([[.71 + Math.cos(a) * r * .5, .02, .71 + Math.sin(a) * r * .5], [.71 + Math.cos(a) * r * 1.2, -.14, .71 + Math.sin(a) * r * 1.2], [.71 + Math.cos(a) * r * 1.35, -.36 - (i % 3) * .012, .71 + Math.sin(a) * r * 1.35]], .012, 4), i % 3 ? '#e0a43a' : '#c98a22']); }
  const cap = prop(toy([[spin([[0, .44], [.6, .44], [.585, .2], [.62, -.02], [.6, -.03], [.56, .1], [0, .1]]), '#24222b'], [rounded(1.95, .055, 1.95, .022, 2), '#24222b', [0, .485, 0], [0, .75, 0]], [spin([[0, .05], [.05, .04], [.08, 0], [0, 0]], 20), '#24222b', [0, .512, 0]]], real.felt),
    toy([...threads, [spin([[0, .05], [.045, .04], [.055, 0], [.045, -.04], [0, -.05]], 18), '#b97a1a', [.71, .02, .71]]], real.thread));
  cap.position.y = 1.62;
  const pencil = new Group(), body = prop(
    toy([[tube(.115, 1.55, .115, 6), '#e9a21c', [0, .1, 0]]], real.lacquer),
    toy([[tube(.118, .34, .035, 24), '#d9b483', [0, 1.04, 0]], [tube(.036, .1, .006, 16), '#2b2a2e', [0, 1.255, 0]]], real.cloth),
    toy([tube(.122, .2, .122, 28), ...[-.06, -.02, .04].map(y => new TorusGeometry(.122, .01, 6, 28).rotateX(Math.PI / 2).translate(0, y, 0))].map(s => [s, '#c9ccd2', [0, -.76, 0]]), real.metal),
    toy([[spin([[0, -.12], [.08, -.115], [.11, -.08], [.113, .1], [0, .1]], 24), '#d9757a', [0, -.94, 0]]], real.rubber));
  body.rotation.set(0, .52, -Math.PI / 2, 'YXZ');
  pencil.add(body);
  pencil.position.set(1.95, .215, 1.05);
  const mug = prop(toy([[spin([[0, .02], [.27, .02], [.31, .05], [.335, .14], [.345, .68], [.335, .715], [.315, .7], [.305, .6], [0, .6]], 56), '#f1ece2'],
    [cord([[-.33, .58, 0], [-.5, .6, 0], [-.6, .46, 0], [-.57, .28, 0], [-.44, .17, 0], [-.32, .17, 0]], .045, 30), '#f1ece2']], real.glaze), toy([[tube(.306, .01, .306, 48), '#3b2016', [0, .625, 0]], [new TorusGeometry(.292, .012, 6, 48), '#8a5a3a', [0, .63, 0], flat]], real.glass));
  mug.position.set(-1.9, .1, .75);
  return [...books, cap, pencil, mug];
}

const place = (lat, lon, r) => { const a = (lon + 180) * Math.PI / 180, b = (90 - lat) * Math.PI / 180; return new Vector3(-Math.cos(a) * Math.sin(b), Math.cos(b), Math.sin(a) * Math.sin(b)).multiplyScalar(r); };
function partnerships() {
  // A desk globe. Lines run from Mumbai to cities around the world.
  const globe = new Group(), tilt = new Group(), world = new Group();
  const earth = new Mesh(new SphereGeometry(1.2, 64, 40), new MeshStandardMaterial({map:atlas(), color:'#b9b9b9', roughness:.34}));
  earth.castShadow = earth.receiveShadow = true;
  const home = place(19, 73, 1.2), lines = [], pins = [[ball(.055, 16), '#ff6a2e', home.toArray()]];
  for (const [lat, lon] of [[51, 0], [41, -74], [1, 104], [-34, 151], [-1, 37], [25, 55], [36, 140]]) {
    const to = place(lat, lon, 1.2), mid = home.clone().add(to).normalize().multiplyScalar(1.2 + Math.min(.19, home.distanceTo(to) * .12)), q = n => home.clone().lerp(mid, n).normalize().multiplyScalar(1.2 + (mid.length() - 1.2) * (1 - (1 - n) ** 2)), s = n => mid.clone().lerp(to, n).normalize().multiplyScalar(1.2 + (mid.length() - 1.2) * (1 - n ** 2));
    lines.push([new TubeGeometry(new CatmullRomCurve3([home, q(.5), mid, s(.5), to]), 32, .011, 6), '#ffe9c2']);
    pins.push([ball(.036, 12), '#ffd27a', to.toArray()]);
  }
  const net = toy([...lines, ...pins], real.light);
  net.castShadow = net.receiveShadow = false;
  world.add(earth, net);
  world.position.y = 0;
  tilt.add(world, toy([[new TorusGeometry(1.5, .035, 10, 90, Math.PI * 1.08), '#d3a550', [0, 0, 0], [0, 0, Math.PI * .96]], ...[-1, 1].map(s => [tube(.03, .32, .03, 12), '#d3a550', [0, s * 1.34, 0]]), ...[-1, 1].map(s => [ball(.06, 16), '#d3a550', [0, s * 1.5, 0]])], real.brass));
  tilt.position.y = 2;
  tilt.rotation.z = -.41;
  // The ring opens towards the upper left, like the arm of a real globe.
  tilt.children[1].rotation.z = Math.PI / 2;
  globe.add(tilt);
  const stand = prop(toy([[spin([[0, .34], [.1, .34], [.14, .27], [.3, .22], [.62, .19], [.74, .14], [.76, .05], [.74, 0], [0, 0]]), '#6d4227', [0, .1, 0]]], real.walnut), toy([[tube(.07, .16, .045, 24), '#d3a550', [0, .47, 0]], [new TorusGeometry(.63, .012, 6, 60), '#d3a550', [0, .29, 0], flat]], real.brass));
  const racks = [[-2.15, 0, 2.3], [2.25, -.25, 1.75]].map(([x, z, h], n) => {
    const frame = [[rounded(1.15, h, 1, .035, 2), '#3a3b45', [0, h / 2 + .14, 0]]], units = [], dark = [], lamps = [];
    for (const fx of [-.48, .48]) for (const fz of [-.4, .4]) dark.push([tube(.05, .06, .05, 12), '#17171b', [fx, .13, fz]]);
    for (let y = .36; y < h; y += .3) {
      dark.push([block(1, .275, .02), '#121216', [0, y, .5]]);
      units.push([rounded(.97, .25, .05, .015), '#8b8e99', [0, y, .515]], ...[-.43, .43].map(k => [cord([[k, y - .07, .54], [k, y - .06, .585], [k, y + .06, .585], [k, y + .07, .54]], .012, 8), '#c9ccd4']));
      // Drive bays, air slots and status lamps
      for (let i = 0; i < 4; i++) dark.push([block(.1, .15, .012), '#24252c', [-.31 + i * .115, y, .54]]);
      for (let i = 0; i < 7; i++) dark.push([block(.014, .13, .012), '#1a1a20', [.14 + i * .028, y, .54]]);
      lamps.push([ball(.017, 8), '#5dffb0', [.345, y + .04, .545]], [ball(.017, 8), Math.round(y * 10) % 4 === 2 ? '#ffae4a' : '#5dffb0', [.345, y - .04, .545]]);
    }
    const glow = toy(lamps, real.light);
    glow.castShadow = false;
    const r = prop(toy([...frame, ...units], real.metal), toy(dark, real.casing), glow);
    r.position.set(x, 0, z);
    r.rotation.y = n ? -.35 : .35;
    return r;
  });
  globe.spin = world;
  return [stand, globe, ...racks];
}

function pricing() {
  const calculator = new Group(), KEYS = '789÷456×123−C0.=';
  const keys = [], body = [[rounded(2.3, 2.9, .42, .13, 4), '#e4dfd3', [0, 1.5, 0]], [rounded(2, .92, .06, .03, 2), '#b9b3a5', [0, 2.3, .2]]];
  [...KEYS].forEach((k, i) => keys.push([rounded(.38, .31, .16, .055, 3), k === '=' ? '#e2501f' : k === 'C' ? '#2f8763' : i % 4 === 3 ? '#55525f' : '#f7f3ea', [-.72 + i % 4 * .48, 1.56 - Math.floor(i / 4) * .385, .25]]));
  calculator.add(toy(body, real.casing), toy(keys, real.casing), toy([[rounded(1.9, .8, .05, .02), '#1d1a26', [0, 2.3, .225]]], real.glass));
  const caps = label(512, 440, pen => {
    pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.font = '700 52px PlusJakartaSans, Arial';
    [...KEYS].forEach((k, i) => { pen.fillStyle = k === '=' || k === 'C' || i % 4 === 3 ? '#fff' : '#2a2638'; pen.fillText(k, 64 + i % 4 * 128, 55 + Math.floor(i / 4) * 102.7); });
  });
  caps.paint();
  const legends = sticker(1.92, 1.65, caps.map);
  legends.position.set(0, .982, .333);
  calculator.add(legends);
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
  screen.position.set(0, 2.3, .256);
  calculator.add(screen);
  calculator.rotation.x = -.14;
  calculator.position.z = -.1;
  const face = label(128, 128, pen => { pen.fillStyle = '#7d4f12'; pen.font = '700 86px Arial'; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.fillText('₹', 64, 68); });
  face.paint();
  const ink = new MeshStandardMaterial({map:face.map, transparent:true, roughness:.5, metalness:.4, polygonOffset:true, polygonOffsetFactor:-2});
  const coins = [[1.75, .2, 7], [2.15, 1, 4], [1.25, 1.15, 2]].map(([x, z, n]) => {
    const parts = [], top = new Vector3();
    for (let i = 0; i < n; i++) parts.push([spin([[0, -.05], [.34, -.05], [.36, -.035], [.36, .035], [.345, .05], [.3, .05], [.29, .036], [0, .036]], 56), i % 2 ? '#ffd069' : '#f5bd4f', top.set(Math.sin(i * 2.1) * .03, .155 + i * .102, Math.cos(i * 1.7) * .03).toArray()]);
    const mark = sticker(.44, .44, face.map);
    mark.material = ink;
    mark.rotation.set(-Math.PI / 2, 0, .2);
    mark.position.copy(top).y += .038;
    const g = prop(toy(parts, real.coin), mark);
    g.position.set(x, 0, z);
    return g;
  });
  const outline = new Shape(), hole = new Shape();
  outline.moveTo(-.9, .5); outline.lineTo(.5, .5); outline.lineTo(.95, .14); outline.quadraticCurveTo(1, 0, .95, -.14); outline.lineTo(.5, -.5); outline.lineTo(-.9, -.5); outline.closePath();
  hole.absarc(.68, 0, .075, 0, Math.PI * 2);
  outline.holes.push(hole);
  const tag = prop(toy([[new ExtrudeGeometry(outline, {depth:.03, bevelSize:.012, bevelThickness:.012, bevelSegments:2, curveSegments:16}), '#dd5224']], real.casing),
    toy([[new TorusGeometry(.09, .026, 10, 28), '#d3a550', [.68, 0, .04]]], real.brass), toy([[cord([[.68, 0, -.03], [.72, .02, .09], [.92, .2, .1], [1.12, .1, .02], [1.05, -.25, -.03], [.9, -.5, .06], [1.1, -.66, .2]], .016, 50), '#e9dcc0']], real.thread));
  const offer = label(256, 128, pen => { pen.fillStyle = '#fff6e6'; pen.font = '800 96px PlusJakartaSans, Arial'; pen.textAlign = 'center'; pen.fillText('25%', 128, 98); });
  offer.paint();
  const percent = sticker(1.1, .55, offer.map);
  percent.position.set(-.2, 0, .05);
  tag.add(percent);
  tag.position.set(-2, .68, .55);
  tag.rotation.set(-.2, .35, .1);
  let shown;
  calculator.count = minutes => { if (shown !== minutes) text.paint(shown = minutes); };
  calculator.count(12);
  return [calculator, ...coins, tag];
}

export async function journey(host, section) {
  const view = stage(host, {fov:24, shadow:8}), {scene, camera, sun, sky} = view;
  scene.add(floor(.3, 120));
  // Window light from the left, with enough reflection for brass and glaze.
  scene.environmentIntensity = .72;
  sun.intensity = 2.15;
  sky.intensity = .45;
  sun.shadow.radius = 4;
  surfaces();
  const chapters = [...section.querySelectorAll('li')];
  const sets = [];
  for (const build of [graduation, partnerships, pricing]) { sets.push(build()); await pause(); }
  const islands = sets.map((props, i) => {
    const island = new Group();
    const base = toy([[spin([[0, .1], [3.2, .1], [3.27, .08], [3.3, .03], [3.3, -.1], [0, -.1]], 96), '#cfa878']], real.oak);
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
  for (let x = -5.6; x < GAP * 2 + 6; x += .74) if (edge(x) > 3.55) stones.push([rounded(.42, .07, .2, .03), '#efe8da', [x, .03, road(x)], [0, -slope(x), 0]]);
  const path = toy(stones, real.stone);
  path.castShadow = false;
  scene.add(path);
  await pause();
  const robot = computer(real.casing, real.glass, real.rubber);
  robot.scale.setScalar(.82);
  scene.add(robot);

  // How far a point on the road is from the middle of the nearest board
  function edge(x) { return Math.hypot(x - clamp(Math.round(x / GAP), 0, 2) * GAP, road(x)); }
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
  // Warm up, but keep the opening animation for when the section comes into view.
  view.warm = [() => { view.frame(0, 0); view.born = undefined; }];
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
    robot.position.set(bx, .03 + .08 * smooth((3.7 - edge(bx)) / .5) + Math.abs(Math.sin(now * 13)) * .05 * rolling, road(bx));
    robot.rotation.set(0, rolling * Math.sign(speed) * 1.05 * (1 - .15) - slope(bx) * rolling + (1 - rolling) * (.16 + Math.sin(now * 1.1) * .14), -speed * .008);
    islands.forEach(({props}, i) => {
      const near = i ? clamp((at - i + .62) / .55) : clamp((now - (view.born ??= now)) / 1.1);
      props.forEach(prop => {
        const s = pop(clamp(near * 1.9 - prop.order * (.9 / props.length)));
        prop.scale.setScalar(Math.max(.001, s));
      });
    });
    globe.spin.rotation.y = Math.sin(now * .25) * .6 - 3.2;
    const made = clamp((at - 1.55) / .45);
    calculator.count(Math.round(12 - 10 * smooth(made)));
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
