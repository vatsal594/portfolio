// About: a miniature Mumbai that follows the real time there, or any time the visitor picks.
import {
  AdditiveBlending, BackSide, BufferAttribute, BufferGeometry, CanvasTexture, Color, ConeGeometry, CylinderGeometry, DoubleSide, Euler, ExtrudeGeometry, Fog, Group,
  InstancedMesh, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, Object3D, Path, PlaneGeometry, PMREMGenerator, PointLight, Points, PointsMaterial, Quaternion,
  Scene, ShaderMaterial, Shape, SphereGeometry, SRGBColorSpace, Vector2, Vector3
} from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { block, calm, clamp, pause, rounded, smooth, stage, studio, toy, tube } from './kit.js';
import { darkroom, grainy, weathered } from './finish.js';

const SHALLOW = new Color('#2fa39a'), DECK = 1.15, WIDE = Math.PI * 2;
// hour, sky top, horizon, sea, light color, light strength, darkness, exposure
const DAY = [
  [0, '#060a1c', '#1b2140', '#050b18', '#8fa6e8', .55, 1, 1.15], [5, '#0d1430', '#3a3658', '#0a1324', '#9aa8e6', .55, .92, 1.15],
  [6.3, '#4f6fa6', '#e8a27c', '#1c3040', '#ffb27a', 2, .3, .85], [8.5, '#1f5fb4', '#9cc3df', '#0f3c4c', '#ffe6c4', 3.6, 0, .72],
  [16, '#1f5db0', '#a6c6da', '#103e4b', '#ffe9cc', 3.7, 0, .72], [18.2, '#37508f', '#f08a50', '#1f2a3e', '#ff9d58', 2.7, .28, .8],
  [19.1, '#16204a', '#7c4f63', '#0e1729', '#a59ad8', .6, .85, 1.05], [20.2, '#070c20', '#232a4c', '#060c1a', '#8fa6e8', .55, 1, 1.1], [24, '#060a1c', '#1b2140', '#050b18', '#8fa6e8', .55, 1, 1.15]
].map(([h, ...rest]) => [h, ...rest.map(v => typeof v === 'string' ? new Color(v) : v)]);
export function weather(hour) {
  const i = Math.max(1, DAY.findIndex(k => k[0] >= hour)), a = DAY[i - 1], b = DAY[i], t = smooth((hour - a[0]) / (b[0] - a[0]));
  return a.slice(1).map((v, n) => v.isColor ? v.clone().lerp(b[n + 1], t) : v + (b[n + 1] - v) * t);
}

// Repeatable "random" numbers keep the city the same on every visit.
let seed = 11;
const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647, pick = list => list[Math.floor(dice() * list.length)];
const dummy = new Object3D();
// Many copies of one shape cost a single draw.
function crowd(shape, material, spots, shadow = true) {
  const mesh = new InstancedMesh(shape, material, spots.length);
  spots.forEach(([at, size = [1, 1, 1], turn = [0, 0, 0], color], i) => {
    dummy.position.set(...at); dummy.scale.set(...size); dummy.rotation.set(...turn); dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    if (color) mesh.setColorAt(i, color);
  });
  mesh.castShadow = mesh.receiveShadow = shadow;
  mesh.frustumCulled = false;
  return mesh;
}
const white = shape => { const g = shape.index ? shape : shape; return g.setAttribute('color', new BufferAttribute(new Float32Array(g.attributes.position.count * 3).fill(1), 3)); };

function rod(from, to, r, color) {
  const a = new Vector3(...from), b = new Vector3(...to), d = b.clone().sub(a);
  const g = new CylinderGeometry(r, r, d.length(), 5);
  const turn = new Euler().setFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), d.normalize()), 'ZYX');
  return [g, color, a.add(b).multiplyScalar(.5).toArray(), [turn.x, turn.y, turn.z]];
}

const CONCRETE = '#b9b4a8';
function bridge(mat, steel) {
  const parts = [[block(64, .2, 1.9), CONCRETE, [0, DECK - .01, 0]], [block(64, .12, 1.3), '#9d988d', [0, DECK - .16, 0]], [block(64, .17, .06), '#cbc6ba', [0, DECK + .18, .92]], [block(64, .17, .06), '#cbc6ba', [0, DECK + .18, -.92]]];
  for (let x = -29; x <= 30; x += 4.9) parts.push([rounded(.55, 2.2, 1.1, .1, 1), CONCRETE, [x, 0, 0]], [rounded(1.3, .3, 1.6, .05, 1), '#8b867b', [x, .03, 0]]);
  for (const x of [1.6, 9.4]) {
    for (const z of [-1, 1]) parts.push(rod([x, -.4, z * 1.5], [x, 4.3, z * .16], .165, '#d4cfc3'));
    parts.push([rounded(.34, 1.9, .46, .06, 1), '#d4cfc3', [x, 5, 0]], [rounded(1.7, .36, 3.7, .08, 1), '#8b867b', [x, .05, 0]]);
  }
  const cables = [];
  for (const x of [1.6, 9.4]) for (const s of [-1, 1]) for (let i = 1; i < 11; i++) for (const z of [-.9, .9]) cables.push(rod([x, 5.85 - i * .12, 0], [x + s * i * .36, DECK + .2, z], .011, '#e9e7e0'));
  const road = [[block(64, .02, 1.66), '#3b3b40', [0, DECK + .1, 0]]];
  for (let x = -30; x <= 30; x += 1.2) road.push([block(.5, .004, .045), '#d8d6cf', [x, DECK + .113, 0]]);
  return [toy(parts, mat), toy(cables, steel), road];
}

function gateway(stone, pierStone) {
  const wall = (w, h, arches) => {
    const face = new Shape();
    face.moveTo(-w, 0); face.lineTo(w, 0); face.lineTo(w, h); face.lineTo(-w, h); face.closePath();
    for (const [x, half, rise] of arches) {
      const p = new Path();
      p.moveTo(x - half, .001); p.lineTo(x - half, rise); p.quadraticCurveTo(x - half, rise + half * .95, x, rise + half * 1.4); p.quadraticCurveTo(x + half, rise + half * .95, x + half, rise); p.lineTo(x + half, .001); p.closePath();
      face.holes.push(p);
    }
    return face;
  };
  const solid = (face, depth) => new ExtrudeGeometry(face, {depth, bevelSize:.015, bevelThickness:.015, bevelSegments:1, curveSegments:12});
  const A = '#c39a63', B = '#d3ad78', C = '#a87f4d', y = .45;
  const parts = [[solid(wall(1.72, 2.3, [[0, .56, 1.15], [-1.22, .25, .82], [1.22, .25, .82]]), 1.2), A, [0, y, -.6]],
    // A deeper frame around the middle arch, then the stepped cornices above it
    [solid(wall(.84, 2.62, [[0, .5, 1.13]]), 1.5), B, [0, y, -.75]],
    [block(3.66, .09, 1.44), B, [0, y + 2.32, 0]], [block(3.56, .07, 1.34), C, [0, y + 2.24, 0]], [block(1.9, .08, 1.74), B, [0, y + 2.68, 0]], [block(1.8, .3, 1.5), A, [0, y + 2.82, 0]], [block(1.94, .07, 1.66), B, [0, y + 3, 0]],
    [block(3.5, .05, 1.26), C, [0, y + 1.66, 0]], [block(1.76, .05, 1.54), C, [0, y + 1.98, 0]]];
  for (let x = -1.66; x < 1.7; x += .166) parts.push([block(.07, .11, 1.38), B, [x, y + 2.41, 0]]);
  for (let x = -.84; x < .9; x += .14) parts.push([block(.06, .1, 1.6), B, [x, y + 3.08, 0]]);
  // Carved screens beside the middle arch
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) parts.push([block(.05, .1, .02), C, [s * (1.08 + j * .14), y + 1.78 + i * .12, .615]]);
  for (const x of [-.8, .8]) for (const z of [-.62, .62]) {
    parts.push([tube(.17, .16, .15, 8), B, [x, y + 3.1, z]], [tube(.125, .62, .12, 8), A, [x, y + 3.42, z]], [tube(.17, .05, .17, 12), B, [x, y + 3.75, z]],
      [new LatheGeometry([[0, .3], [.04, .24], [.13, .13], [.155, .03], [.14, 0], [0, 0]].map(p => new Vector2(...p)), 14), B, [x, y + 3.78, z]], [tube(.012, .2, .004, 5), '#d8b25a', [x, y + 4.16, z]]);
  }
  for (const x of [-1.66, 1.66]) for (const z of [-.56, .56]) parts.push([tube(.13, 2.42, .11, 8), B, [x, y + 1.2, z]], [new SphereGeometry(.12, 12, 8), B, [x, y + 2.46, z]]);
  const pier = [[block(6.2, .8, 3.4), '#8c8271', [0, .02, .1]], [block(6.34, .1, 3.54), '#a99e8a', [0, .42, .1]]];
  for (let i = 0; i < 4; i++) pier.push([block(1.7, .1, .16), '#a99e8a', [0, .3 - i * .1, 1.85 + i * .16]]);
  const rail = [];
  for (let x = -3; x <= 3.01; x += .5) rail.push([tube(.028, .26, .022, 6), '#3a3a3c', [x, .6, 1.74]]);
  rail.push([block(6.1, .02, .02), '#3a3a3c', [0, .71, 1.74]], [block(6.1, .015, .015), '#3a3a3c', [0, .62, 1.74]]);
  return [toy(parts, stone), toy([...pier, ...rail], pierStone)];
}

function frondShape() {
  const g = new PlaneGeometry(1, .46, 8, 2).translate(.5, 0, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setXYZ(i, x * (1 - x * .16), .3 * x - .78 * x * x - Math.abs(y) * .5, y); }
  g.computeVertexNormals();
  return g;
}
function leafMap() {
  const c = document.createElement('canvas'), pen = c.getContext('2d');
  c.width = 256; c.height = 128;
  for (let i = 0; i < 46; i++) for (const s of [-1, 1]) {
    const x = 4 + i * 5.3, long = Math.sin(Math.min(1, (i + 5) / 46) * Math.PI * .93) * 60;
    pen.strokeStyle = `hsl(${88 + (i * 7) % 22} ${34 + i % 9}% ${19 + (i * 5) % 14}%)`;
    pen.lineWidth = 3.1;
    pen.beginPath(); pen.moveTo(x, 64); pen.quadraticCurveTo(x + 12, 64 + s * long * .5, x + 22, 64 + s * long); pen.stroke();
  }
  pen.strokeStyle = '#6d6a3c'; pen.lineWidth = 3; pen.beginPath(); pen.moveTo(0, 64); pen.lineTo(246, 64); pen.stroke();
  const map = new CanvasTexture(c);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

// Apartments, glass towers and the hazy high-rises behind them.
function skyline() {
  const walls = [], glass = [], windows = [], ledges = [], tanks = [], units = [];
  const PAINT = ['#cfc3ab', '#c9b79a', '#b9b2a6', '#d6cdbd', '#b7a58d', '#a9b0ae', '#c7a78b', '#d8d2c6', '#9fa39c', '#c4b6ae'];
  for (const row of [2, 1, 0]) for (let x = -21; x < 21;) {
    const tower = row === 2 || row === 1 && dice() > .6, w = (row === 2 ? .8 : 1) + dice() * .9;
    const h = row === 2 ? 2.6 + dice() * 3.1 : row ? 1.9 + dice() * 2.5 : .9 + dice() * 1.1, z = [-8.3, -10.6, -17][row], front = z + .7, floor = .34;
    if (tower) {
      glass.push([block(w, h, 1.4), pick(['#3c5563', '#46606a', '#54656c', '#39485a']), [x + w / 2, h / 2 + .3, z]]);
      for (let y = .3 + floor; y < h + .3; y += floor) ledges.push([[x + w / 2, y, z], [w + .05, .035, 1.46], , new Color('#b6bcbd')]);
      for (let k = .12; k < w; k += .26) ledges.push([[x + k, h / 2 + .3, front], [.018, h, .03], , new Color('#98a2a6')]);
      walls.push([block(w * .55, .3, .8), '#8f9492', [x + w / 2, h + .45, z]]);
    } else {
      const c = pick(PAINT);
      walls.push([block(w, h, 1.4), c, [x + w / 2, h / 2 + .3, z]], [block(w + .06, .09, 1.46), c, [x + w / 2, h + .32, z]]);
      if (dice() > .3) walls.push([block(.3, .32, .4), c, [x + w * .3, h + .5, z]]);
      if (dice() > .25) tanks.push([[x + w * .68, h + .49, z + .25], [1, 1, 1]], [[x + w * .68 - .22, h + .47, z + .2], [.85, .85, .85]]);
    }
    const balconies = !tower && dice() > .4, wide = tower ? .2 : .15;
    for (let y = .3 + floor * .55; y < h + .1; y += floor) for (let k = .2; k < w - .1; k += .26) {
      const on = dice() > (tower ? .5 : .42), tone = on ? new Color(pick(['#ffbf73', '#ffd59a', '#fff0d0', '#ffb15e', '#dfeaff'])).multiplyScalar(.45 + dice() * .9) : new Color(0, 0, 0);
      windows.push([[x + k, y, front + .004], [wide, .19, .02], , tone]);
      if (balconies && row < 2) {
        ledges.push([[x + k, y - .125, front + .05], [.21, .018, .1], , new Color('#a8a093')]);
        ledges.push([[x + k, y - .08, front + .1], [.21, .07, .01], , new Color(pick(['#77716a', '#8e9a98', '#a39178']))]);
      } else if (!tower && dice() > .72) units.push([[x + k + .06, y - .135, front + .04], [.1, .07, .07]]);
    }
    x += w + (row === 2 ? .2 + dice() * .9 : .05 + dice() * .12);
  }
  return {walls, glass, windows, ledges, tanks, units};
}

const wheels = (xs, z, r, y) => xs.flatMap(x => [-z, z].flatMap(s => [[tube(r, .1, r, 18), '#141416', [x, y, s], [Math.PI / 2, 0, 0]], [tube(r * .55, .104, r * .55, 14), '#b9bcc0', [x, y, s], [Math.PI / 2, 0, 0]]]));
const profile = (points, width, color, bevel = .035) => {
  const s = new Shape(points.map(p => new Vector2(...p)));
  return [new ExtrudeGeometry(s, {depth:width - bevel * 2, bevelSize:bevel, bevelThickness:bevel, bevelSegments:3}), color, [0, 0, -width / 2 + bevel]];
};
// The black and yellow taxi, with its rounded bonnet and chrome.
const taxi = mat => toy([
  profile([[-.66, .2], [.68, .2], [.7, .36], [.6, .45], [.3, .48], [-.34, .5], [-.62, .46], [-.7, .36]], .6, '#101114'),
  profile([[-.4, .47], [.3, .47], [.14, .74], [-.3, .74]], .5, '#26343c', .03), profile([[-.34, .745], [.17, .745], [.1, .79], [-.28, .79]], .52, '#f2b21c', .025),
  ...[-.37, -.07, .2].flatMap(x => [-.262, .262].map(z => [block(.035, .27, .012), '#101114', [x, .6, z], [0, 0, x > .1 ? .48 : 0]])),
  [rounded(.18, .07, .12, .02, 1), '#f4efe0', [-.08, .84, 0]], [rounded(.05, .05, .58, .02, 1), '#d5d8dc', [.71, .25, 0]], [rounded(.05, .05, .58, .02, 1), '#d5d8dc', [-.7, .25, 0]],
  [block(.02, .09, .26), '#c3c6ca', [.7, .36, 0]], ...[-.21, .21].map(z => [tube(.05, .03, .05, 14), '#fff7e0', [.69, .38, z], [0, 0, Math.PI / 2]]), ...[-.24, .24].map(z => [block(.02, .06, .07), '#b3201c', [-.7, .38, z]]), ...wheels([-.41, .42], .27, .14, .16)
], mat);
// A red double-decker with real window bays.
const bus = mat => {
  const parts = [[rounded(2.05, .5, .66, .05, 2), '#b01f1d', [0, .42, 0]], [rounded(2.05, .24, .66, .04, 2), '#b01f1d', [0, .98, 0]], [rounded(2.05, .17, .66, .05, 2), '#b01f1d', [0, 1.47, 0]], [block(2, .9, .6), '#1c262c', [0, .98, 0]],
    [block(2.06, .035, .67), '#eadfc4', [0, .68, 0]], [block(2.06, .03, .67), '#eadfc4', [0, 1.1, 0]], [block(2, .06, .6), '#6d1614', [0, .17, 0]], [block(.02, .13, .4), '#f3e7b8', [1.03, 1.0, 0]], [rounded(.05, .07, .66, .02, 1), '#2a2a2c', [1.03, .24, 0]]];
  for (let i = 0; i < 8; i++) for (const y of [.79, 1.25]) parts.push([block(.045, .3, .655), '#b01f1d', [-1 + i * 2 / 7, y, 0]]);
  for (const z of [-.24, .24]) parts.push([tube(.05, .03, .05, 12), '#fff7e0', [1.03, .36, z], [0, 0, Math.PI / 2]], [block(.02, .1, .07), '#7a1210', [-1.03, .4, z]]);
  return toy([...parts, ...wheels([-.64, .66], .3, .17, .19)], mat);
};
// A Gateway ferry: white hull, painted stripe, striped awning, benches and a string of lanterns.
const ferry = (paint, bulb, stripe) => {
  const plan = (back, wide, nose) => new Shape([[-back, -wide], [nose * .45, -wide - .02], [nose, 0], [nose * .45, wide + .02], [-back, wide]].map(p => new Vector2(...p)));
  const layer = (w, depth, color, y, grow = 1) => [new ExtrudeGeometry(plan(.92 * grow, w, 1.08 * grow), {depth, bevelSize:.03, bevelThickness:.03, bevelSegments:2}).rotateX(-Math.PI / 2), color, [0, y, 0]];
  const parts = [layer(.24, .1, '#8f2f22', -.06, .96), layer(.27, .11, '#f2eee4', .07), layer(.285, .035, stripe, .2, 1.02), [block(1.5, .02, .48), '#a97c50', [-.12, .29, 0]],
    [rounded(.36, .34, .4, .03, 1), '#f2eee4', [.34, .46, 0]], [block(.365, .13, .33), '#1d2c36', [.345, .53, 0]], [tube(.014, .66, .01, 6), '#e8e2d4', [.72, .6, 0]], [block(.01, .11, .19), '#f07a22', [.72, .88, .1]]];
  for (let i = 0; i < 9; i++) parts.push([block(.15, .03, .68), i % 2 ? '#f6f1e6' : stripe, [-.83 + i * .15, .86, 0]], ...[-.34, .34].map(z => [block(.15, .06, .012), i % 2 ? '#f6f1e6' : stripe, [-.83 + i * .15, .825, z]]));
  for (const x of [-.85, -.4, .05, .42]) for (const z of [-.29, .29]) parts.push([tube(.012, .54, .012, 5), '#e8e2d4', [x, .58, z]]);
  for (const x of [-.7, -.42, -.14]) parts.push([block(.1, .08, .42), stripe, [x, .35, 0]]);
  for (const x of [-.6, -.15, .3]) parts.push([tube(.065, .05, .065, 12), '#1a1a1b', [x, .14, .325], [Math.PI / 2, 0, 0]]);
  const lamps = [];
  for (let i = 0; i < 7; i++) lamps.push([[-.8 + i * .2, .765 - Math.sin(i / 6 * Math.PI) * .03, .35]]);
  lamps.push([[.72, .96, 0], [1.3, 1.3, 1.3]], [[1.02, .25, 0], [.9, .9, .9]]);
  const boat = new Group();
  boat.add(toy(parts, paint), crowd(new SphereGeometry(.024, 8, 6), bulb, lamps, false));
  return boat;
};
function softDot() {
  const c = document.createElement('canvas'), pen = c.getContext('2d');
  c.width = c.height = 64;
  const g = pen.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffffff66'); g.addColorStop(1, '#fff0');
  pen.fillStyle = g; pen.fillRect(0, 0, 64, 64);
  return new CanvasTexture(c);
}

// The sky is a real light source: it fills the shade and shows up in the glass, the paint and the sea.
function heavens(grain) {
  return new ShaderMaterial({side:BackSide, depthWrite:false, fog:false, uniforms:{grain:{value:grain}, high:{value:new Color()}, low:{value:new Color()}, glow:{value:new Color()}, sun:{value:new Vector3()}, moon:{value:new Vector3()}, dark:{value:0}, time:{value:0}, disc:{value:1}},
    vertexShader:'varying vec3 way; void main() { way = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader:`uniform sampler2D grain; uniform vec3 high, low, glow, sun, moon; uniform float dark, time, disc; varying vec3 way;
      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5); }
      void main() {
        vec3 d = normalize(way); float up = max(d.y, 0.), s = max(dot(d, sun), 0.), m = max(dot(d, moon), 0.);
        vec3 c = mix(low, high, 1. - exp(-up * 8.5));
        float day = 1. - dark;
        c += glow * (pow(s, 24.) * .1 + pow(s, 160.) * .28 + pow(s, 1400.) * 1.1) * smoothstep(-.12, .05, sun.y);
        vec2 q = d.xz / (up + .16); q.x += time * .004;
        float cloud = texture2D(grain, q * .09).r * .6 + texture2D(grain, q * .23 + .3).g * .4;
        cloud = smoothstep(.5, .86, cloud) * smoothstep(.02, .2, up) * .75;
        c = mix(c, mix(low * 1.12 + glow * (.12 + pow(s, 5.) * .5), high * 2. + .01, dark), cloud * mix(1., .45, dark));
        vec2 g = vec2(atan(d.x, d.z) * 190., d.y * 190.), cell = floor(g); float star = hash(cell);
        c += step(.985, star) * smoothstep(.42, 0., length(fract(g) - .5)) * smoothstep(.06, .3, up) * (1. - cloud) * smoothstep(.5, 1., dark) * (star - .985) * 150.;
        c += glow * disc * smoothstep(.99962, .99978, s) * 16. * step(-.05, sun.y);
        float face = smoothstep(.99968, .99976, m);
        c = mix(c, vec3(1.5, 1.45, 1.3) * (.62 + .5 * texture2D(grain, d.xy * 7.).r), face * disc * dark); c += vec3(.3, .36, .55) * pow(m, 240.) * .35 * dark;
        gl_FragColor = vec4(c, 1.);
      }`});
}
const SWELL = `float swell(vec2 p) { return (sin(p.x * .55 + p.y * 1.15 + time * .95) * .5 + sin(p.x * -.38 + p.y * 1.9 + time * 1.3) * .3 + sin(p.x * 1.3 + p.y * 2.7 + time * 1.7) * .2); }`;
const SEA = {name:'Sea', uniforms:{color:{value:null}, tDiffuse:{value:null}, textureMatrix:{value:null}, grain:{value:null}, deep:{value:new Color()}, shallow:{value:new Color()}, haze:{value:new Color()}, glow:{value:new Color()}, sun:{value:new Vector3()}, time:{value:0}, foam:{value:1}},
  vertexShader:`uniform mat4 textureMatrix; uniform float time; varying vec4 seen; varying vec3 at; varying float lift; ${SWELL}
    void main() { vec3 p = position; vec2 w = (modelMatrix * vec4(p, 1.)).xz; lift = swell(w); p.z += lift * .12 * smoothstep(-6., -1., w.y);
      seen = textureMatrix * vec4(position, 1.); at = (modelMatrix * vec4(p, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.); }`,
  fragmentShader:`uniform sampler2D tDiffuse, grain; uniform vec3 color, deep, shallow, haze, glow, sun; uniform float time, foam; varying vec4 seen; varying vec3 at; varying float lift; ${SWELL}
    void main() {
      vec2 p = at.xz * vec2(.55, 1.); vec3 look = cameraPosition - at; float far = length(look); look /= far;
      vec2 r = texture2D(grain, p * .13 + vec2(time * .012, time * .018)).rg + texture2D(grain, p * .31 - vec2(time * .02, -time * .011)).gr + texture2D(grain, p * .9 + vec2(-time * .03, time * .05)).bb * .5 - 1.25;
      float h = swell(at.xz); vec2 roll = vec2(swell(at.xz + vec2(.12, 0.)) - h, swell(at.xz + vec2(0., .12)) - h) / .12;
      vec3 n = normalize(vec3(r.x * .2 - roll.x * .075, 1., r.y * .2 - roll.y * .075));
      vec2 uv = seen.xy / seen.w + vec2(r.x * .035 + roll.x * .006, r.y * .06 + roll.y * .014);
      // Ripples stretch a reflection towards the viewer.
      vec3 mirror = texture2D(tDiffuse, uv).rgb * .4 + texture2D(tDiffuse, uv + vec2(0., .016)).rgb * .25 + texture2D(tDiffuse, uv - vec2(.002, .016)).rgb * .2 + texture2D(tDiffuse, uv + vec2(.003, .034)).rgb * .15;
      float f = .06 + .94 * pow(1. - max(dot(look, n), 0.), 3.6);
      // Deep color in the troughs, brighter sea green where light shines through a crest
      float patch1 = texture2D(grain, p * .045 + time * .003).r;
      vec3 body = mix(deep, shallow, clamp(.3 + h * .6 + (patch1 - .5) * .9 + r.x * .2, 0., 1.));
      vec3 c = mix(body, min(mirror, vec3(6.)), clamp(f * .85, 0., 1.));
      c += glow * pow(max(dot(reflect(-look, n), sun), 0.), 420.) * .9;
      // Foam on the crests and where the sea meets the rocks
      float lace = texture2D(grain, p * .75 + vec2(time * .02, -time * .03)).b * .55 + texture2D(grain, p * 1.9 - time * .02).g * .45;
      float crest = smoothstep(.42, .9, h + (patch1 - .5) * .5) * smoothstep(.5, .68, lace);
      float shore = smoothstep(.55, 0., abs(at.z + 4.85 + h * .16 + (lace - .5) * .5)) * smoothstep(.36, .6, lace);
      c = mix(c, (haze * .55 + .35) * foam, clamp(crest * .8 + shore * .75, 0., .8));
      gl_FragColor = vec4(mix(c, haze, smoothstep(34., 74., far) * .8), 1.);
    }`};

export async function mumbai(host, panel) {
  const view = stage(host, {fov:22, shadow:12}), {scene, camera, sun, sky} = view, small = innerWidth < 800;
  const grain = grainy();
  await pause();
  const room = darkroom();
  view.film = room.film;
  scene.fog = new Fog('#ffffff', 24, 105);
  sun.shadow.autoUpdate = false;
  sun.shadow.radius = 3;

  const air = heavens(grain), dome = new Mesh(new SphereGeometry(80, 32, 20), air);
  dome.frustumCulled = false;
  const outside = new Scene(), copy = new Mesh(dome.geometry, air);
  outside.add(copy);
  const plaster = weathered(grain, {wear:.62, scale:.55, bump:.02, roughness:.88, ground:.2, rise:.9}), concrete = weathered(grain, {wear:.5, scale:.5, bump:.025, roughness:.82, ground:-.5, rise:1.4});
  const stone = weathered(grain, {wear:.6, scale:.9, bump:.022, blocks:1, roughness:.84, ground:.3, rise:.8}), slabs = weathered(grain, {wear:.7, scale:.7, bump:.03, blocks:1, roughness:.8, ground:-.35, rise:.7});
  const tarmac = weathered(grain, {wear:.4, scale:1.6, bump:.012, roughness:.78, ground:-9, rise:1}), curtain = weathered(grain, {wear:.12, scale:.3, bump:.004, roughness:.14, metalness:.72, ground:.1, rise:1});
  const gloss = weathered(grain, {wear:.14, scale:1.5, bump:.002, roughness:.24, metalness:.12, ground:-9, rise:1}), timber = weathered(grain, {wear:.55, scale:1.3, bump:.02, roughness:.62, ground:-.1, rise:.35});
  const steel = new MeshStandardMaterial({vertexColors:true, roughness:.4, metalness:.3});

  const town = skyline();
  await pause();
  const walls = toy([...town.walls, [block(48, .7, 6), '#8f897d', [0, 0, -9]], [block(48, .16, .3), '#b3ac9f', [0, .42, -6.05]], [block(60, .7, 8), '#6f6d68', [0, -.02, -17]]], plaster);
  const towers = toy(town.glass, curtain);
  await pause();
  // Dark glass by day. After sunset each lit window shows its own warm or cool color.
  const pane = new MeshStandardMaterial({color:'#131a20', roughness:.12, metalness:.5, emissive:'#ffffff', emissiveIntensity:0});
  pane.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <color_fragment>', '').replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= vColor.rgb;'); };
  pane.customProgramCacheKey = () => 'pane';
  const windows = crowd(block(1, 1, 1), pane, town.windows, false);
  const ledges = crowd(white(block(1, 1, 1)), plaster, town.ledges);
  const tanks = crowd(white(mergeGeometries([tube(.1, .2, .1, 12), tube(.1, .05, .04, 12).translate(0, .125, 0)])), new MeshStandardMaterial({color:'#17181a', roughness:.55}), town.tanks);
  const units = crowd(white(block(1, 1, 1)), new MeshStandardMaterial({color:'#c9c8c2', roughness:.6}), town.units);
  await pause();
  // Marine Drive's concrete tetrapods
  const leg = (...turn) => tube(.115, .36, .07, 7).translate(0, .17, 0).rotateX(turn[0]).rotateY(turn[1]);
  const pod = white(mergeGeometries([leg(0, 0), leg(1.91, 0), leg(1.91, WIDE / 3), leg(1.91, -WIDE / 3)]));
  const pods = crowd(pod, concrete, [...Array(small ? 110 : 190)].map(() => { const k = dice(), g = .75 + dice() * .3; return [[-21 + dice() * 42, .3 - k * .42, -5.85 + k * .75], [1.15, 1.15, 1.15], [dice() * 6, dice() * 6, dice() * 6], new Color('#9d998f').multiplyScalar(g)]; }));
  const [span, cables, road] = bridge(concrete, steel), lane = toy(road, tarmac);
  span.position.z = cables.position.z = lane.position.z = -2;
  cables.castShadow = false;
  await pause();

  const pier = new Group();
  pier.add(...gateway(stone, slabs));
  pier.rotation.y = .3;
  pier.position.set(-4.9, 0, .6);
  await pause();
  // Palms: bent trunks, and fronds that sway in the wind
  const trunks = [], fronds = [], palm = (x, y, z, h, lean) => {
    for (let i = 0; i < 8; i++) trunks.push([tube((.075 - i * .005) * (h > 1.2 ? 1 : .6), h / 8 + .02, (.085 - i * .005) * (h > 1.2 ? 1 : .6), 7), i % 2 ? '#7c6a55' : '#8b7963', [x + lean * ((i + .5) / 8) ** 2, y + h * (i + .5) / 8, z]]);
    const long = h > 1.2 ? 1.08 : .62;
    for (let i = 0; i < 11; i++) fronds.push([[x + lean, y + h, z], [long * (.85 + dice() * .3), long, long], [(dice() - .5) * .3, i * WIDE / 11 + dice() * .4, (dice() - .25) * .55]]);
  };
  const place = (x, z) => [x * Math.cos(.3) + z * Math.sin(.3) - 4.9, -x * Math.sin(.3) + z * Math.cos(.3) + .6];
  for (const [x, z, h, lean] of [[2.45, .9, 2.05, .3], [-2.5, 1, 1.6, -.25], [2.7, -.5, 1.7, .2]]) { const [px, pz] = place(x, z); palm(px, .45, pz, h, lean); }
  for (let x = -19; x < 20; x += 1.7) palm(x + dice() * .6, .4, -6.5 - dice() * .3, .8 + dice() * .35, (dice() - .5) * .25);
  const leaf = new MeshStandardMaterial({map:leafMap(), alphaTest:.4, side:DoubleSide, roughness:.6});
  const wind = {value:0};
  leaf.onBeforeCompile = s => { s.uniforms.wind = wind; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float wind;').replace('#include <begin_vertex>', '#include <begin_vertex>\ntransformed.y += sin(wind * 1.7 + instanceMatrix[3].x * 2. + position.x * 2.) * .05 * position.x; transformed.z += sin(wind * 1.1 + instanceMatrix[3].x) * .04 * position.x;'); };
  const leaves = crowd(frondShape(), leaf, fronds);
  const wood = toy(trunks, timber);
  await pause();

  // Street lamps with a soft cone of light, and a warm pool on the road
  const LAMPS = [...Array(15)].map((_, i) => -30.5 + i * 4.3);
  const posts = toy(LAMPS.flatMap(x => [[tube(.02, .95, .014, 6), '#4a4c50', [x, DECK + .55, -2.88]], [block(.02, .02, .34), '#4a4c50', [x, DECK + 1.02, -2.72]]]), steel);
  const bulb = new MeshBasicMaterial({color:'#ffc27a'}), heads = crowd(block(.1, .03, .14), bulb, [...LAMPS.map(x => [[x, DECK + 1, -2.56]]), ...[...Array(24)].map((_, i) => [[-20 + i * 1.75, .86, -6.2], [.7, 2, .5]])], false);
  const fade = new ShaderMaterial({transparent:true, depthWrite:false, side:DoubleSide, blending:AdditiveBlending, fog:false, uniforms:{power:{value:0}, tint:{value:new Color('#ffb566')}},
    vertexShader:'varying vec2 vUv; void main() { vUv = uv; vec4 p = vec4(position, 1.);\n#ifdef USE_INSTANCING\n p = instanceMatrix * p;\n#endif\n gl_Position = projectionMatrix * modelViewMatrix * p; }',
    fragmentShader:'uniform float power; uniform vec3 tint; varying vec2 vUv; void main() { gl_FragColor = vec4(tint * power * pow(max(vUv.y, 0.), 2.2) * .34, 1.); }'});
  const cones = crowd(new ConeGeometry(.5, .95, 20, 1, true).translate(0, -.475, 0), fade, LAMPS.map(x => [[x, DECK + 1, -2.5]]), false);
  const dot = softDot(), pool = new MeshBasicMaterial({map:dot, color:'#ff9c48', transparent:true, blending:AdditiveBlending, depthWrite:false, fog:false});
  const pools = crowd(new PlaneGeometry(2.3, 1.5).rotateX(-Math.PI / 2), pool, LAMPS.map(x => [[x, DECK + .125, -2.1]]), false);
  const uplight = new PointLight('#ffab5c', 0, 7, 1.6);
  uplight.position.set(-3.7, 1.5, 4.2);

  const beam = fade.clone();
  beam.uniforms.tint.value = new Color('#ffe2b0');
  const cars = [[taxi(gloss), 2.1, -1.55, 1, -5, .7], [bus(gloss), 1.35, -2.45, -1, 6, 1.04], [taxi(gloss), 1.9, -1.55, 1, 9, .7]].map(([mesh, speed, z, way, x, nose]) => {
    const car = new Group(), lights = new Group();
    for (const s of [-.22, .22]) {
      const lamp = new Mesh(new SphereGeometry(.045, 10, 8), bulb), ray = new Mesh(new ConeGeometry(.2, 1.5, 16, 1, true).translate(0, -.75, 0).rotateZ(Math.PI / 2 - .05), beam);
      lamp.position.set(nose, .37, s); ray.position.copy(lamp.position);
      lights.add(lamp, ray);
    }
    car.add(mesh, lights);
    car.rotation.y = way < 0 ? Math.PI : 0;
    car.position.set(x, DECK + .11, z);
    scene.add(car);
    return {car, lights, speed:speed * way, hop:-9};
  });
  // Boat paint picks up the glow of its own lanterns after dark.
  const paintwork = weathered(grain, {wear:.3, scale:1.6, bump:.008, roughness:.5, ground:-.15, rise:.35, emissive:'#ffcf9a', emissiveIntensity:0}), wash = paintwork.onBeforeCompile;
  paintwork.onBeforeCompile = s => { wash(s); s.fragmentShader = s.fragmentShader.replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance *= diffuseColor.rgb;'); };
  paintwork.customProgramCacheKey = () => 'boat';
  const boats = [[ferry(paintwork, bulb, '#1f6fb2'), .9, 3.5, .2, 1.45], [ferry(paintwork, bulb, '#e2572b'), 6.6, .9, -.15, 1.3], [ferry(paintwork, bulb, '#1f9a7a'), -5.9, 5.3, .12, 1.25]].map(([b, x, z, speed, size]) => { b.position.set(x, 0, z); b.scale.setScalar(size); if (speed < 0) b.rotation.y = Math.PI; scene.add(b); return {b, x, speed}; });
  await pause();

  // Boids: each gull steers by its neighbors, which is what makes the flock look alive.
  const wing = new BufferGeometry();
  wing.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, .1, .16, .02, .03, 0, 0, -.06, .16, .02, .03, .36, 0, -.07, 0, 0, -.06, 0, 0, .1, 0, 0, -.06, -.16, .02, .03, -.16, .02, .03, 0, 0, -.06, -.36, 0, -.07, 0, .01, .17, .03, .01, -.03, 0, .01, -.17, 0, .01, .17, 0, .01, -.17, -.03, .01, -.03]), 3));
  const feather = new MeshBasicMaterial({side:DoubleSide, color:'#ffffff'}), flap = {value:0};
  feather.onBeforeCompile = s => { s.uniforms.flap = flap; s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform float flap;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat beat = sin(flap * 8. + float(gl_InstanceID) * 1.9) * smoothstep(-.4, .5, sin(flap * .6 + float(gl_InstanceID))); transformed.y += abs(position.x) * beat * .75;'); };
  const birds = [...Array(small ? 12 : 20)].map(() => ({p:new Vector3(dice() * 12 - 8, 4 + dice() * 2, -3 - dice() * 4), v:new Vector3(1 + dice(), 0, dice() - .5)}));
  const flock = new InstancedMesh(wing, feather, birds.length);
  flock.frustumCulled = false;
  const pull = new Vector3(), mid = new Vector3(), flow = new Vector3(), ahead = new Vector3();
  function fly(dt) {
    birds.forEach((b, i) => {
      pull.set(0, 0, 0); mid.set(0, 0, 0); flow.set(0, 0, 0);
      let n = 0;
      for (const o of birds) if (o !== b) {
        const d = o.p.distanceTo(b.p);
        if (d < 2.4) { mid.add(o.p); flow.add(o.v); n++; if (d < .62) pull.add(b.p).sub(o.p); }
      }
      if (n) b.v.addScaledVector(mid.divideScalar(n).sub(b.p), dt * .5).addScaledVector(flow.divideScalar(n).sub(b.v), dt * .8);
      b.v.addScaledVector(pull, dt * 5);
      // Stay above the bay, and circle back at the edges.
      b.v.x += (b.p.x > 9 ? -2.4 : b.p.x < -10 ? 2.4 : 0) * dt;
      b.v.y += ((b.p.y > 6.1 ? -1.6 : b.p.y < 3.9 ? 1.8 : 0) - b.v.y * .8) * dt;
      b.v.z += (b.p.z > .5 ? -2 : b.p.z < -6.5 ? 2 : 0) * dt;
      b.v.clampLength(1.1, 2);
      b.p.addScaledVector(b.v, dt);
      dummy.position.copy(b.p); dummy.scale.setScalar(1); dummy.lookAt(ahead.copy(b.p).add(b.v)); dummy.rotateZ(Math.sin(flap.value * .7 + i) * .25); dummy.updateMatrix();
      flock.setMatrixAt(i, dummy.matrix);
    });
    flock.instanceMatrix.needsUpdate = true;
  }
  dummy.rotation.set(0, 0, 0);

  // Sea mist: a few large soft particles that drift near the shore
  const puffs = new BufferGeometry();
  puffs.setAttribute('position', new BufferAttribute(new Float32Array([...Array(26)].flatMap(() => [-20 + dice() * 40, .15 + dice() * .7, -5.4 + dice() * 1.9])), 3));
  const mistLook = new PointsMaterial({map:dot, size:5.4, transparent:true, opacity:.1, depthWrite:false, fog:false}), mist = new Points(puffs, mistLook);
  mist.frustumCulled = false;

  const sea = new Reflector(new PlaneGeometry(170, 120, small ? 110 : 190, small ? 90 : 150), {shader:SEA, textureWidth:512, textureHeight:256, clipBias:.002, multisample:0});
  sea.rotation.x = -Math.PI / 2;
  sea.position.z = -26;
  const water = sea.material.uniforms;
  water.grain.value = grain;
  // The reflection skips the details that ripples would hide anyway.
  const hidden = [cables, ledges, units, tanks, pods, mist, cones, pools, flock], reflect = sea.onBeforeRender;
  let skip = false;
  sea.onBeforeRender = (...all) => {
    if (skip) return;
    for (const m of hidden) m.visible = false;
    reflect.apply(sea, all);
    for (const m of hidden) m.visible = true;
    night();
  };
  for (const quiet of [dome, cones, pools, mist, heads]) quiet.castShadow = quiet.receiveShadow = false;
  scene.add(dome, sea, walls, towers, windows, ledges, tanks, units, pods, span, cables, lane, pier, wood, leaves, posts, heads, cones, pools, uplight, flock, mist);

  const maker = new PMREMGenerator(studio());
  let shot, lastShot = -9, lastTime = -9, darkness = 0;
  function night() {
    const on = darkness > .03;
    cones.visible = pools.visible = on;
    flock.visible = darkness < .8;
    for (const c of cars) c.lights.visible = on;
  }
  function paint(hour, clock) {
    const [top, low, deep, tint, strength, dark, exposure] = weather(hour);
    darkness = dark;
    host.style.background = `linear-gradient(#${top.getHexString()}, #${low.getHexString()} 62%)`;
    const a = ((hour - 6 + 24) % 24) / 12.8 * Math.PI, m = ((hour - 18.6 + 24) % 24) / 11.6 * Math.PI, wide = Math.min(.37, camera.aspect * .15);
    const day = a < Math.PI, u = air.uniforms;
    u.sun.value.set(-Math.cos(a) * wide, day ? .055 + Math.sin(a) * .2 : -.3, -1).normalize();
    u.moon.value.set(-Math.cos(m) * wide, m < Math.PI ? .045 + Math.sin(m) * .025 : -.5, -1).normalize();
    u.high.value.copy(top); u.low.value.copy(low); u.glow.value.copy(tint); u.dark.value = dark;
    scene.fog.color.copy(low).lerp(top, .18);
    water.deep.value.copy(deep); water.haze.value.copy(low); water.glow.value.copy(tint).multiplyScalar(day ? 1 - dark * .6 : .25); water.sun.value.copy(day ? u.sun.value : u.moon.value);
    sun.color.copy(tint);
    sun.intensity = strength;
    const s = day ? a : m;
    sun.position.set(-Math.cos(s) * 11, 4 + Math.sin(s) * 9, 7.5);
    sky.color.copy(top).lerp(low, .5); sky.groundColor.copy(deep); sky.intensity = .5 + dark * 1.1;
    const lit = smooth(dark * 1.35 - .1);
    pane.emissiveIntensity = lit * 1.15;
    bulb.color.set('#ffc27a').multiplyScalar(.25 + lit * 3);
    fade.uniforms.power.value = lit; beam.uniforms.power.value = lit * .8;
    pool.opacity = lit * .5;
    uplight.intensity = lit * 7;
    paintwork.emissiveIntensity = lit * .34;
    water.shallow.value.copy(deep).lerp(SHALLOW, .5 * (1 - dark) + .1).lerp(tint, .1); water.foam.value = 1 - dark * .72;
    feather.color.set('#f4f3ee').multiplyScalar(.16 + (1 - dark) * .75);
    mistLook.color.copy(low).lerp(tint, .2); mistLook.opacity = .05 + .07 * Math.max(dark * .6, 1 - Math.abs(hour - 6.6) / 1.6);
    const look = room.look, low2 = day ? Math.exp(-(((u.sun.value.y - .055) / .09) ** 2)) : 0;
    look.exposure.value = exposure; look.dark.value = dark; look.warm.value = low2; look.ray.value = low2 * .32; look.glow.value = .5 + dark * .2;
    night();
    // Take a new picture of the sky for reflections when the light has clearly changed.
    if (Math.abs(hour - lastShot) > .35 && clock - lastTime > .25 || lastShot < 0) {
      lastShot = hour; lastTime = clock;
      u.disc.value = 0;
      const next = maker.fromScene(outside, 0, .1, 200, {size:64});
      u.disc.value = 1;
      shot?.dispose();
      scene.environment = (shot = next).texture;
    }
    scene.environmentIntensity = .95;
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
    say.textContent = live ? 'Mumbai now' : 'Mumbai';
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
  let time = 0, count = 0;
  host.addEventListener('click', () => { cars.forEach((c, i) => c.hop = time + i * .12); view.wake(); });
  view.fit = () => {
    const narrow = camera.aspect < 1.5;
    view.far = narrow ? 32 : 25;
    view.at = narrow ? -2.5 : 0;
  };
  const point = new Vector3();
  view.paint = (engine, w, h, frame, quality) => {
    room.size(w, h);
    const half = quality < 1 ? .35 : .5;
    sea.getRenderTarget().setSize(Math.ceil(w * half), Math.ceil(h * half));
    // Shadows and reflections move slowly, so they take turns.
    sun.shadow.needsUpdate = count % 2 === 0;
    skip = count % 2 === 1 && count > 2;
    count++;
    point.copy(air.uniforms.sun.value).multiplyScalar(70).add(camera.position).project(camera);
    room.sun.set(point.x / 2 + .5, point.y / 2 + .5);
    const tone = engine.toneMapping;
    engine.setScissorTest(false);
    engine.setRenderTarget(room.film);
    engine.render(scene, camera);
    room.develop(engine, frame);
    engine.toneMapping = tone;
  };
  view.warm = [() => view.frame(0)];
  view.frame = dt => {
    // The day winds forward to the present when the city first comes into view.
    if (hour === undefined) hour = calm.matches ? goal : Math.max(0, goal - 5);
    hour = calm.matches ? goal : Math.abs(goal - hour) < .002 ? goal : hour + (goal - hour) * Math.min(1, dt * 3.2);
    if (!calm.matches) time += dt;
    lean.x += (lean.to - lean.x) * Math.min(1, dt * 4);
    camera.position.set(view.at + lean.x * 3.4, 4.7, view.far);
    camera.lookAt(view.at + lean.x * .6, camera.aspect < 1.5 ? 1.5 : 1.75, -2);
    camera.updateMatrixWorld();
    dome.position.copy(camera.position);
    paint(hour, time);
    wind.value = flap.value = water.time.value = air.uniforms.time.value = time;
    if (flock.visible) fly(calm.matches ? 0 : dt);
    mist.position.x = Math.sin(time * .05) * 2;
    for (const c of cars) {
      if (!calm.matches) c.car.position.x += c.speed * dt;
      if (Math.abs(c.car.position.x) > 17) c.car.position.x = -17 * Math.sign(c.speed);
      const t = (time - c.hop) / .55;
      c.car.position.y = DECK + .11 + (t > 0 && t < 1 ? Math.sin(t * Math.PI) * .9 : 0);
      c.car.rotation.z = t > 0 && t < 1 ? Math.sin(t * Math.PI * 2) * .16 : 0;
    }
    boats.forEach(({b, x, speed}, i) => {
      b.position.set(x + Math.sin(time * speed + i) * .9, .02 + Math.sin(time * 1.1 + i * 2) * .06, b.position.z);
      b.rotation.z = Math.sin(time * .95 + i) * .05;
      b.rotation.x = Math.sin(time * .8 + i * 1.7) * .04;
    });
    return true;
  };
  return view;
}
