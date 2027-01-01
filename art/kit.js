// Shared pieces for the toy scenes: palette, merged shapes and a stage that only draws when needed.
import {
  BufferAttribute, BoxGeometry, CanvasTexture, Color, CylinderGeometry, DirectionalLight, Group, HemisphereLight, Mesh,
  MeshBasicMaterial, MeshStandardMaterial, NeutralToneMapping, PCFShadowMap, PerspectiveCamera, PlaneGeometry, PMREMGenerator,
  Scene, ShadowMaterial, SRGBColorSpace, WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const INK = '#2a2638', CREAM = '#f3e9d8', SAND = '#d9cbb3', ORANGE = '#f35b26', VIOLET = '#6a55d4',
  LILAC = '#c5b8ff', MINT = '#8fd6b1', GREEN = '#1f8a61', YELLOW = '#ffc34d', WHITE = '#fffdf8', GLOW = '#ff894d';
export const calm = matchMedia('(prefers-reduced-motion: reduce)');
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = x => (x = clamp(x), x * x * (3 - 2 * x));
export const pop = x => { x = clamp(x); return x === 0 ? 0 : 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2; };

export const plastic = new MeshStandardMaterial({vertexColors:true, roughness:.42, metalness:0});
// Small or distant boxes get fewer edge steps; nobody can see the difference, but every visitor would wait for it.
export const rounded = (w, h, d, r = .08, steps = Math.max(w, h, d) < .7 ? 1 : 2) => new RoundedBoxGeometry(w, h, d, steps, r);
// Long builds pause here, so scrolling and clicks are handled in between.
const spare = () => new Promise(done => window.requestIdleCallback ? requestIdleCallback(done, {timeout:900}) : setTimeout(done, 120));
let scrolled = -1e4, patience = 3000;
addEventListener('scroll', () => { scrolled = performance.now(); }, {passive:true});
// The gaps between scrolling frames look idle too, so building waits for the page to rest.
// Opening scenes share three seconds of patience. The last desk has a still picture and can wait longer.
export async function pause() {
  const since = performance.now(), limit = pace.ready ? 4000 : patience;
  await spare();
  while (performance.now() - scrolled < 180 && performance.now() - since < limit) {
    await new Promise(done => setTimeout(done, 90));
    await spare();
    if (!pace.ready) patience -= 90;
  }
}
export const tube = (r, h, top = r, sides = 36) => new CylinderGeometry(top, r, h, sides);
export const block = (w, h, d) => new BoxGeometry(w, h, d);

// Join many colored shapes into one mesh, so a whole prop costs one draw.
export function toy(parts, material = plastic) {
  const mesh = new Mesh(mergeGeometries(parts.map(([shape, color, at = [0, 0, 0], turn = [0, 0, 0]]) => {
    const g = shape;
    if (!g.index) g.setIndex([...Array(g.attributes.position.count).keys()]);
    g.deleteAttribute('uv');
    g.rotateX(turn[0]).rotateY(turn[1]).rotateZ(turn[2]).translate(...at);
    const c = new Color(color), n = g.attributes.position.count, rgb = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(rgb, i * 3);
    return g.setAttribute('color', new BufferAttribute(rgb, 3));
  })), material);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

export function label(width, height, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext('2d');
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  const paint = (...args) => { pen.clearRect(0, 0, width, height); draw(pen, ...args); map.needsUpdate = true; };
  return {map, paint};
}
export function sticker(w, h, map) {
  return new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({map, transparent:true, toneMapped:false}));
}

export const FACE = ['.X....X.', '.X....X.', 'X......X', '.X....X.', '..XXXX..'];
export function computer(shell = plastic, glass = plastic, rubber = plastic) {
  const pixel = new MeshBasicMaterial({vertexColors:true, toneMapped:false});
  const group = new Group();
  const cells = [];
  FACE.forEach((row, y) => [...row].forEach((c, x) => {
    if (c === 'X') cells.push([block(.082, .082, .02), GLOW, [(x - 3.5) * .082, .69 - y * .082, .416]]);
  }));
  group.add(toy([
    [rounded(1.06, .98, .8, .13), CREAM, [0, .58, 0]],
    [rounded(.16, .05, .04, .02), ORANGE, [-.3, .19, .39]]
  ], shell), toy([[rounded(.84, .66, .06, .06), INK, [0, .62, .385]]], glass), toy([
    [tube(.15, .2), INK, [-.34, .1, .24], [0, 0, Math.PI / 2]], [tube(.15, .2), INK, [.34, .1, .24], [0, 0, Math.PI / 2]],
    [tube(.15, .2), INK, [-.34, .1, -.24], [0, 0, Math.PI / 2]], [tube(.15, .2), INK, [.34, .1, -.24], [0, 0, Math.PI / 2]]
  ], rubber), toy(cells, pixel));
  group.children.at(-1).castShadow = false;
  return group;
}

// Every scene shares one graphics engine and copies its picture to its own canvas.
// That keeps one set of shaders, lights and buffers in memory instead of five.
let engine, glow, wideEdge = 0, tallEdge = 0;
const pace = {ready:false, quality:0};
export const settled = () => { pace.ready = true; };
export function power() {
  engine = new WebGLRenderer({alpha:true, antialias:true, powerPreference:'high-performance'});
  engine.toneMapping = NeutralToneMapping;
  engine.toneMappingExposure = 1.05;
  engine.shadowMap.enabled = true;
  engine.shadowMap.type = PCFShadowMap;
  engine.setPixelRatio(1);
  pace.quality = pace.best = Math.min(devicePixelRatio, innerWidth < 800 ? 1.3 : 1.5);
  engine.domElement.addEventListener('webglcontextlost', () => {
    engine = null;
    document.querySelectorAll('.drawn').forEach(host => host.classList.remove('drawn'));
    document.querySelector('.road').classList.remove('pinned');
    document.documentElement.classList.add('flat');
  });
}
export function light() {
  const room = new PMREMGenerator(engine);
  glow = room.fromScene(new RoomEnvironment(), .04, .1, 100, {size:64}).texture;
  room.dispose();
}

// The table tennis game gets the graphics chip to itself.
const busy = () => document.documentElement.classList.contains('gaming');

export const studio = () => engine;

// A stage draws only while it is on screen, the tab is open and something is moving.
export function stage(host, {fov = 30, shadow = 0, sharp = false} = {}) {
  const scene = new Scene(), camera = new PerspectiveCamera(fov, 1, .1, 120);
  scene.environment = glow;
  scene.environmentIntensity = .55;
  const sun = new DirectionalLight('#fff3e2', 2.1);
  sun.position.set(-5, 10, 6);
  const sky = new HemisphereLight('#ffffff', '#b9a8e6', .7);
  scene.add(sun, sun.target, sky);
  sun.castShadow = true;
  const detail = shadow ? innerWidth < 800 ? 512 : 1024 : 16, reach = shadow || 1;
  sun.shadow.mapSize.set(detail, detail);
  Object.assign(sun.shadow.camera, {left:-reach, right:reach, top:reach, bottom:-reach, near:1, far:34});
  sun.shadow.bias = -.0006;
  sun.shadow.normalBias = .03;
  sun.shadow.radius = 5;
  if (!shadow) sun.shadow.autoUpdate = false;
  const canvas = document.createElement('canvas'), pen = canvas.getContext('2d');
  canvas.setAttribute('aria-hidden', 'true');
  host.append(canvas);

  const view = {host, canvas, scene, camera, sun, sky, width:0, height:0, frame:() => false, fit:() => {}};
  let visible = false, looping = false, last = 0, slow = 0, count = 0, drawn = 0;
  function size() {
    view.width = host.clientWidth;
    view.height = host.clientHeight;
    if (!view.width || !view.height) return;
    camera.aspect = view.width / view.height;
    camera.updateProjectionMatrix();
    view.fit();
    wake();
  }
  function draw() {
    // A scene that rests most of the time can afford a finer picture.
    const fine = sharp ? pace.quality / pace.best * Math.min(2, Math.max(1.5, devicePixelRatio)) : pace.quality;
    const w = Math.round(view.width * fine), h = Math.round(view.height * fine);
    if (w > wideEdge || h > tallEdge) engine.setSize(wideEdge = Math.max(w, wideEdge), tallEdge = Math.max(h, tallEdge), false);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    else pen.clearRect(0, 0, w, h);
    const frame = () => {
      engine.setViewport(0, 0, w, h);
      engine.setScissor(0, 0, w, h);
      engine.setScissorTest(true);
    };
    // A scene can develop its own picture, for example with bloom and grading.
    if (view.paint) view.paint(engine, w, h, frame, fine);
    else { frame(); engine.render(scene, camera); }
    pen.drawImage(engine.domElement, 0, tallEdge - h, w, h, 0, 0, w, h);
  }
  function tick(now) {
    if (busy() || !visible || document.hidden || !engine || !view.width) { looping = false; return; }
    const gap = now - last;
    last = now;
    // Trade sharpness for smoothness when this device falls behind.
    if (pace.ready && gap < 200 && ++count > 30) {
      slow = gap > 22 ? slow + 1 : Math.max(0, slow - .3);
      if (slow > 16 && pace.quality > .85) { pace.quality = Math.max(.8, pace.quality - .2); slow = count = 0; }
    }
    const moving = view.frame(Math.min(gap, 50) / 1000, now / 1000);
    draw();
    if (drawn !== pace.quality) host.dataset.quality = (drawn = pace.quality).toFixed(2);
    if (moving && !calm.matches) requestAnimationFrame(tick);
    else looping = false;
  }
  function wake() {
    if (looping || busy() || !visible || document.hidden) return;
    looping = true;
    count = 0;
    last = performance.now();
    requestAnimationFrame(tick);
  }
  view.wake = wake;
  view.begin = async () => {
    size();
    engine.setRenderTarget(view.film || null);
    const compiled = engine.compileAsync(scene, camera);
    engine.setRenderTarget(null);
    await compiled;
    // Heavy scenes draw once while the page is idle, so arriving at them is smooth.
    // A hidden scene has no size yet, so it has nothing to draw.
    const warm = view.width ? view.warm : null;
    for (const step of warm || []) { await pause(); step(); }
    if (view.width) { await pause(); draw(); }
    new ResizeObserver(size).observe(host);
    new IntersectionObserver(all => { visible = all.at(-1).isIntersecting; wake(); }).observe(host);
    document.addEventListener('visibilitychange', wake);
    addEventListener('game-over', wake);
    host.classList.add('drawn');
  };
  return view;
}

export function floor(opacity, size = 80) {
  const mesh = new Mesh(new PlaneGeometry(size, size), new ShadowMaterial({color:'#2a1638', opacity}));
  mesh.rotation.x = -Math.PI / 2;
  mesh.receiveShadow = true;
  return mesh;
}
