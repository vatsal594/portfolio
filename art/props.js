// Real objects for the project covers: a gift bag, a clay lamp, a card tag, flowers and a small desk chart.
import {
  BufferGeometry, CatmullRomCurve3, CircleGeometry, ExtrudeGeometry, Float32BufferAttribute, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  Path, PlaneGeometry, PointLight, ShaderMaterial, Shape, SphereGeometry, TorusGeometry, TubeGeometry, Vector2, Vector3
} from 'three';
import { block, clamp, label, rounded, smooth, toy, tube } from './kit.js';
import { grainy, weathered } from './finish.js';

const TAU = Math.PI * 2, GOLD = '#dba94f', flat = [Math.PI / 2, 0, 0];
const make = (o = {}) => weathered(grainy(), {ground:.0, rise:.5, ...o});
// A turned shape runs from bottom to top, or it comes out inside out.
const spin = (points, sides = 48) => new LatheGeometry(points.map(p => new Vector2(...p)), sides);
const curve = points => new CatmullRomCurve3(points.map(p => new Vector3(...p)));
const cord = (points, r, steps = 24, sides = 6) => new TubeGeometry(curve(points), steps, r, sides);
const prop = (...meshes) => { const g = new Group(); g.add(...meshes); return g; };
const paint = (w, h, draw) => { const l = label(w, h, draw); l.paint(); return l.map; };
const decal = (shape, map, o = {}) => { const m = new Mesh(shape, new MeshStandardMaterial({map, transparent:true, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2, ...o})); m.receiveShadow = true; return m; };

// A sheet bent by a function of two numbers from 0 to 1. Shade darkens its color later.
function sheet(at, across, along, {flip = false, shade, sharp = false} = {}) {
  const points = [], uv = [], dark = [], index = [];
  for (let j = 0; j <= along; j++) for (let i = 0; i <= across; i++) { const u = i / across, v = j / along; points.push(...at(u, v)); uv.push(u, v); if (shade) dark.push(shade(u, v)); }
  for (let j = 0; j < along; j++) for (let i = 0; i < across; i++) { const a = j * (across + 1) + i, b = a + 1, c = a + across + 1, d = c + 1; index.push(...flip ? [a, c, b, b, c, d] : [a, b, c, b, d, c]); }
  let g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(points, 3));
  g.setAttribute('uv', new Float32BufferAttribute(uv, 2));
  if (shade) g.setAttribute('shade', new Float32BufferAttribute(dark, 1));
  g.setIndex(index);
  if (sharp) g = g.toNonIndexed();
  g.computeVertexNormals();
  return g;
}
// Multiply the color of every point, for soot, folds and deep petals.
function tint(mesh, how) {
  const {position:p, color:c, shade} = mesh.geometry.attributes;
  for (let i = 0; i < p.count; i++) { const k = how ? how(p.getX(i), p.getY(i), p.getZ(i)) : shade.getX(i); c.setXYZ(i, c.getX(i) * (shade ? k ** .35 : k), c.getY(i) * k, c.getZ(i) * k); }
  if (shade) mesh.geometry.deleteAttribute('shade');
  return mesh;
}
// Strands twisted around a line, like real rope.
function rope(points, r, turns, color, steps = 90, strands = 3) {
  const line = curve(points), {normals, binormals} = line.computeFrenetFrames(steps), spots = line.getSpacedPoints(steps);
  return [...Array(strands)].map((_, s) => [new TubeGeometry(new CatmullRomCurve3(spots.map((p, i) => {
    const a = i / steps * turns * TAU + s * TAU / strands;
    return p.clone().addScaledVector(normals[i], Math.cos(a) * r * .54).addScaledVector(binormals[i], Math.sin(a) * r * .54);
  })), steps, r * .56, 5), color]);
}
const ring = (r, thick) => spin([[r, -thick], [r + .035, -thick], [r + .055, 0], [r + .035, thick], [r + .008, thick], [r - .012, 0], [r, -thick]], 32);

// A paper bag with folded sides, an open top, rope handles through eyelets and a foil print.
export function giftBag() {
  const H = 2.7, paper = make({wear:.16, scale:2.2, bump:.004, roughness:.5}), brass = make({wear:.15, scale:2, bump:.002, metalness:1, roughness:.28}), thread = make({wear:.4, scale:6, bump:.01, roughness:.7});
  const wide = y => 1.25 * (1 - .025 * y / H), deep = y => .5 - .17 * (y / H) ** 1.4, tuck = y => .36 * clamp((y - .42) / (H - .42));
  const front = (u, v, off = 0) => {
    const x = u * 2 - 1, y = v * H, edge = 1 - x ** 6;
    return [x * (wide(y) - Math.abs(off)), y, deep(y) + off + edge * (.045 * Math.sin(v * Math.PI) * (1 - x * x) + .013 * Math.sin(x * 3.1 + v * 5) * Math.sin(v * 6.5 + 1) - .016 * Math.exp(-(((y - .56) / .03) ** 2)))];
  };
  const back = (u, v, off = 0) => { const [x, y, z] = front(u, v, off); return [-x, y, -z]; };
  // Each side folds inwards along its middle.
  const side = (s, b) => (u, v, off = 0) => { const y = v * H, k = b ? 1 - u : u, x = wide(y) + off - tuck(y) * (b ? 1 - u : u) - .012 * Math.sin(u * Math.PI) * Math.sin(v * 5); return [s * x, y, s * (b ? -1 : 1) * (1 - k) * (deep(y) + off) * s]; };
  const walls = [[front, 1], [back, 1], [side(1, 0), 1], [side(1, 1), 1], [side(-1, 0), 0], [side(-1, 1), 0]], parts = [];
  for (const [at, out] of walls) {
    const n = at === front || at === back ? 16 : 5;
    parts.push([sheet((u, v) => at(u, v), n, 50, {flip:!out}), '#6e1330'], [sheet((u, v) => at(u, .7 + v * .3, -.022), n, 6, {flip:!!out}), '#4d0f26'],
      [sheet((u, v) => at(u, 1, -.022 * v), n, 1, {flip:!out}), '#9c3a55']);
  }
  // Folded edges catch the light.
  for (const [s, b] of [[1, 0], [-1, 0], [1, 1], [-1, 1]]) parts.push([cord([...Array(9)].map((_, i) => side(s, b)(b, i / 8)), .011, 24, 5), '#7c1a39']);
  const skin = tint(toy(parts, paper), (x, y, z) => Math.abs(x) > .8 ? 1 - .42 * smooth((wide(y) - Math.abs(x)) / .3) * (Math.abs(z) < deep(y) - .03 ? 1 : 0) : 1);
  const foil = decal(sheet((u, v) => front(u, v, .005), 16, 50), paint(1000, 1080, pen => {
    const shine = pen.createLinearGradient(0, 200, 1000, 900);
    for (const [at, c] of [[0, '#e8b04e'], [.22, '#ffe9ae'], [.4, '#d99a38'], [.55, '#fff0c0'], [.75, '#dda040'], [1, '#ffe3a0']]) shine.addColorStop(at, c);
    pen.fillStyle = pen.strokeStyle = shine; pen.textAlign = 'center';
    pen.lineWidth = 7; pen.strokeRect(46, 46, 908, 988); pen.lineWidth = 2.5; pen.strokeRect(62, 62, 876, 956);
    pen.font = 'italic bold 232px Georgia, serif'; pen.letterSpacing = '-7px'; pen.fillText('Diwali', 496, 545);
    // A row of lotus petals above the name and half a mandala below it
    for (let x = 90; x < 880; x += 41) { pen.beginPath(); pen.moveTo(x, 262); pen.quadraticCurveTo(x + 2, 232, x + 20, 214); pen.quadraticCurveTo(x + 38, 232, x + 40, 262); pen.stroke(); pen.beginPath(); pen.arc(x + 20, 247, 4.5, 0, 7); pen.fill(); }
    pen.fillRect(84, 270, 832, 5); pen.fillRect(84, 282, 832, 2);
    for (const [r, n, l] of [[88, 9, 62], [164, 13, 68], [246, 17, 74]]) for (let i = 0; i <= n; i++) {
      pen.save(); pen.translate(500, 1018); pen.rotate((i / n - .5) * Math.PI); pen.lineWidth = 3.5; pen.beginPath(); pen.moveTo(0, -r); const w = r * 1.5 / n + 5;
      pen.bezierCurveTo(-w * 1.6, -r - l * .4, -w, -r - l * .7, 0, -r - l); pen.bezierCurveTo(w, -r - l * .7, w * 1.6, -r - l * .4, 0, -r); pen.stroke(); pen.beginPath(); pen.arc(0, -r - l * .42, 4, 0, 7); pen.fill(); pen.restore();
    }
    for (const r of [80, 156, 238]) { pen.lineWidth = 2.5; pen.beginPath(); pen.arc(500, 1018, r, Math.PI, 0); pen.stroke(); }
  }), {metalness:.65, roughness:.34, emissive:'#fff', emissiveIntensity:.22});
  foil.material.emissiveMap = foil.material.map;
  const eyes = [], holes = [], ropes = [], y = 2.45;
  for (const s of [1, -1]) {
    const z = deep(y) + .012;
    for (const x of [-.5, .5]) { eyes.push([ring(.055, .02), GOLD, [x, y, s * z], [s * Math.PI / 2, 0, 0]]); holes.push([tube(.056, .01, .056, 20), '#2a0a16', [x, y, s * (z - .004)], flat]); }
    const lean = s > 0 ? .1 : -.02;
    ropes.push(...rope([[-.5, y, s * z - s * .05], [-.5, y + .02, s * z + s * .06], [-.51, y + .22, s * z + s * .05], [-.4, y + .58, z * s + lean], [-.14, y + .78, z * s + lean * 1.2], [.14, y + .78, z * s + lean * 1.2], [.4, y + .58, z * s + lean], [.51, y + .22, s * z + s * .05], [.5, y + .02, s * z + s * .06], [.5, y, s * z - s * .05]], .05, 17, '#e3b45c', 120));
  }
  // Crumpled tissue paper
  let seed = 11;
  const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647, leaves = [];
  for (const [z, high, color] of [[-.2, .36, '#f4d3b4'], [-.02, .3, '#fff3e2'], [.15, .2, '#fbe3c8']]) {
    const bend = [...Array(24)].map(() => [dice(), dice(), dice()]), shift = dice();
    leaves.push([sheet((u, v) => {
      const k = Math.round(u * 22), [a, b, c] = bend[k], peak = Math.abs((u * 3.3 + shift) % 1 - .5) * 2;
      return [(u * 2 - 1) * (.78 + .22 * v * v) + (a - .5) * .06 * v, 2.3 + v * (.42 + high * peak + b * .06), z + (k % 2 ? .05 : -.05) * (.5 + v) + (c - .5) * .2 * v + (Math.sin(v * 9 + k) * .02)];
    }, 22, 5, {sharp:true, shade:(u, v) => .38 + .62 * smooth(v * 1.35)}), color]);
  }
  return prop(skin, foil, toy(eyes, brass), toy([...ropes, ...holes], thread), tint(toy(leaves, make({side:2, wear:.15, scale:3, bump:.006, roughness:.8}))));
}

// A hand-made clay lamp. Everything on it follows the pinched spout.
function pinch(g) {
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.abs(Math.atan2(z, -x)), h = smooth((y - .12) / .5), k = Math.exp(-((a / .36) ** 2)) * h;
    const r = (1 + .27 * k - .075 * Math.exp(-(((a - .8) / .32) ** 2)) * h) * (1 + .009 * Math.sin(a * 3 + z * 2));
    p.setXYZ(i, x * r, y + .07 * k + .01 * Math.sin(a * 2.4 + 1) * h, z * r);
  }
  g.computeVertexNormals();
  // Close the seam where a turned shape meets itself.
  const {points, segments} = g.parameters, n = g.attributes.normal;
  if (points) points.forEach((_, i) => { const j = points.length * segments + i, [x, y, z] = ['getX', 'getY', 'getZ'].map(k => (n[k](i) + n[k](j)) / 2); n.setXYZ(i, x, y, z); n.setXYZ(j, x, y, z); });
  return g;
}
export function clayLamp() {
  const clay = make({wear:.55, scale:1.3, bump:.022, roughness:.86, rise:.3});
  const profile = curve([[0, 0], [.46, 0], [.5, .035], [.49, .1], [.62, .17], [.86, .34], [.985, .53], [1.03, .645], [1.012, .69], [.95, .675], [.885, .55], [.72, .38], [.4, .28], [0, .26]].map(p => [...p, 0])).getSpacedPoints(64);
  // Finger marks from the potter's wheel run around the outside.
  const body = pinch(spin(profile.map(({x, y}, i) => [Math.max(0, x + (i > 15 && i < 36 ? .0065 * Math.sin(i * 2.05) : 0)), y]), 88).rotateY(Math.PI));
  const bowl = tint(toy([[body, '#c8613a']], clay), (x, y, z) => {
    const r = Math.hypot(x, z), soot = Math.exp(-(((x + 1.24) / .2) ** 2) - (z / .2) ** 2) * smooth((y - .5) / .2), wet = r < 1 && y > .25 && y < .6 && (x > -1 ? r < .93 : 1) && y < .58 ? .45 : 0;
    return (1 - soot * .82) * (1 - wet);
  });
  const dabs = [];
  for (let i = 0; i < 26; i++) { const a = (i + .5) * TAU / 26; dabs.push([pinch(new SphereGeometry(.036, 10, 8).scale(1, 1, .7).rotateY(Math.PI / 2 - a).translate(Math.cos(a) * .955, .51, Math.sin(a) * .955)), i % 2 ? '#f2b53c' : '#f6ead2']); }
  for (const [r, y] of [[.9, .385], [1.016, .61]]) dabs.push([pinch(new TorusGeometry(r, .0125, 6, 88).rotateX(Math.PI / 2).translate(0, y, 0)), '#f6ead2']);
  const pool = pinch(spin([[.9, .575], [.4, .575], [0, .575]], 72).rotateY(Math.PI)), amber = new MeshStandardMaterial({vertexColors:true, roughness:.16, metalness:.6, emissive:'#8a3a08', emissiveIntensity:.12});
  { const {position:p, normal:n} = pool.attributes; for (let i = 0; i < p.count; i++) { p.setY(i, .575); n.setXYZ(i, p.getX(i) * .3, 1, p.getZ(i) * .3); } }
  // Light that leaves the oil has passed through it, so even the reflections turn amber.
  amber.onBeforeCompile = s => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'outgoingLight *= vec3(.7, .31, .1);\n#include <opaque_fragment>'); };
  amber.customProgramCacheKey = () => 'oil';
  const oil = toy([[pool, '#8a4210']], amber);
  oil.castShadow = false;
  const wick = tint(toy(rope([[-.3, .55, .16], [-.6, .59, .1], [-.95, .66, .02], [-1.16, .78, 0], [-1.28, .87, 0], [-1.3, .95, 0]], .05, 9, '#f4ead6', 60), make({wear:.3, scale:8, bump:.01, roughness:1, ground:-9})), x => 1 - .93 * smooth((-x - 1.17) / .12));
  const fire = new ShaderMaterial({transparent:true, depthWrite:false, depthTest:false, uniforms:{time:{value:0}}, vertexShader:'varying vec2 p; void main() { p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
    fragmentShader:`varying vec2 p; uniform float time; void main() {
      float t = p.y / 1.16, s = clamp(t, 0., 1.), x = p.x - .05 * sin(time * 2.3) * s * s - .016 * sin(time * 9. - s * 7.) * s;
      float w = .35 * pow(s, .5) * pow(1. - s, .78) + .012, d = abs(x) / w, body = (1. - smoothstep(.42, 1.08, d)) * smoothstep(-.03, .07, t) * (1. - smoothstep(.86, 1., t));
      vec3 c = mix(vec3(1., .5, .07), vec3(1., .8, .3), smoothstep(1., .55, d)); c = mix(c, vec3(1., .975, .84), smoothstep(.8, .2, d) * smoothstep(.98, .55, t) * smoothstep(.02, .3, t));
      float low = 1. - smoothstep(.02, .2, t); c = mix(c, vec3(.62, .5, .75), low * .55); body *= 1. - low * .45;
      float l = length(p - vec2(0., .46)), halo = .62 * exp(-l * l * 9.) + .34 * exp(-l * l * 1.9) * smoothstep(1.45, .7, l);
      float a = body + halo * (1. - body); gl_FragColor = vec4(mix(vec3(1., .84, .46), c, body / max(a, .001)), a); }`});
  const flame = prop(new Mesh(new PlaneGeometry(3, 3).translate(0, .46, 0), fire)), lamp = new PointLight('#ff9a3c', 5, 6, 1.7);
  flame.renderOrder = 5; flame.children[0].renderOrder = 5;
  flame.position.set(-1.3, .87, 0);
  lamp.position.set(-1.2, 1.5, .15);
  const g = prop(bowl, toy(dabs, make({wear:.25, scale:4, bump:.006, roughness:.7})), oil, wick, lamp, flame);
  return Object.assign(g, {flame, glow:lamp, fire:fire.uniforms});
}

// A thick matte card with a foil edge, an eyelet and a cotton string.
export function cardTag() {
  const edge = new Shape(), hole = new Path(), outline = (pen, k) => { pen.moveTo(-1.25 + k, -.5 + k); pen.lineTo(.95 - k * .4, -.5 + k); pen.lineTo(1.4 - k * 1.3, 0); pen.lineTo(.95 - k * .4, .5 - k); pen.lineTo(-1.25 + k, .5 - k); pen.closePath(); };
  outline(edge, 0);
  hole.absarc(1.06, 0, .075, 0, TAU, true);
  edge.holes.push(hole);
  const card = toy([[new ExtrudeGeometry(edge, {depth:.036, bevelSize:.012, bevelThickness:.012, bevelSegments:2, curveSegments:20}), '#0f0e12']], make({wear:.14, scale:4, bump:.003, roughness:.88, rise:.3}));
  const words = decal(new PlaneGeometry(2.7, 1), paint(1080, 400, pen => {
    pen.save(); pen.translate(520, 200); pen.scale(400, 400); pen.strokeStyle = '#e0b05a'; pen.lineWidth = .011; pen.beginPath(); outline(pen, .06); pen.stroke(); pen.lineWidth = .004; pen.beginPath(); outline(pen, .082); pen.stroke(); pen.restore();
    pen.fillStyle = '#fff4d8'; pen.textAlign = 'center'; pen.font = '800 122px PlusJakartaSans, Arial'; pen.letterSpacing = '-6px'; pen.fillText('Black Friday', 446, 243);
  }), {roughness:.42, metalness:.25, emissive:'#fff', emissiveIntensity:.14});
  words.material.emissiveMap = words.material.map;
  words.position.set(.05, 0, .0495);
  const string = rope([[1.06, 0, -.05], [1.05, .0, .1], [1.13, .05, .15], [1.27, .1, .1], [1.34, .02, .07], [1.2, -.05, .13], [1.3, -.16, .17], [1.48, -.34, .2], [1.66, -.58, .3], [1.95, -.74, .5], [2.15, -.75, .8]], .021, 26, '#efe2c6', 110);
  string.push(...rope([[1.24, .0, .12], [1.36, -.1, .2], [1.42, -.3, .3], [1.45, -.58, .45], [1.6, -.72, .7], [1.5, -.72, 1]], .021, 20, '#efe2c6', 80), [new SphereGeometry(.045, 12, 10), '#e6d6b4', [1.24, .0, .125]]);
  return prop(card, words, toy([[ring(.07, .035), GOLD, [1.06, 0, .03], flat]], make({wear:.12, scale:2, bump:.002, metalness:1, roughness:.24})), toy(string, make({wear:.3, scale:8, bump:.008, roughness:.9, ground:-9})));
}

// Marigolds: rings of ruffled petals that stand up towards the middle, and a few loose ones.
export function marigolds(spots, loose) {
  const parts = [];
  let seed = 5;
  const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const petal = (r, lift, long, wide, turn, [cx, cy, cz], color, core) => {
    const c = Math.cos(turn), s = Math.sin(turn), wave = dice() * 6;
    parts.push([sheet((u, v) => {
      const x = (u - .5) * wide * (.45 + .75 * Math.sin(v * 2.1)), e = lift - v * .55, out = r + Math.cos(e) * v * long, up = Math.sin(e + .2) * v * long + .05 * long * Math.sin(u * 9 + wave) * v;
      return [cx + c * out - s * x, cy + up, cz + s * out + c * x];
    }, 4, 3, {flip:true, shade:(u, v) => core + (1 - core) * smooth(v * 1.15)}), color]);
  };
  for (const [x, y, z, size, tones] of spots) [[17, .36, -.25, .48, .2], [17, .36, .05, .5, .28], [17, .32, .35, .48, .35], [16, .26, .65, .44, .42], [13, .19, .95, .38, .48], [10, .11, 1.2, .32, .52], [6, .04, 1.45, .25, .55]].forEach(([n, r, lift, long, high], row) => {
    for (let i = 0; i < n; i++) petal(r * size, lift + dice() * .3, long * size * (1.1 + dice() * .3), size * .36, (i + row * .5 + dice() * .3) * TAU / n, [x, y + (high + dice() * .09) * size, z], tones[(i + row) % tones.length], .3);
  });
  for (const [x, z, turn, color] of loose) petal(0, .5, .24, .17, turn, [x, .015, z], color, .8);
  return tint(toy(parts, make({side:2, wear:.2, scale:5, bump:.004, roughness:.72, rise:.16})));
}

// Soft dark contact under the props, and the warm pool of light around a flame.
export function ground(w, h, spots) {
  const m = new Mesh(new PlaneGeometry(w, h).rotateX(-Math.PI / 2), new MeshBasicMaterial({transparent:true, depthWrite:false, toneMapped:false, map:paint(512, Math.round(512 * h / w), pen => {
    for (const [x, z, rx, rz, turn, color, power] of spots) {
      pen.save(); pen.scale(512 / w, 512 / w); pen.translate(x + w / 2, z + h / 2); pen.rotate(-turn); pen.scale(rx, rz);
      const g = pen.createRadialGradient(0, 0, 0, 0, 0, 1);
      for (const [stop, k] of [[0, 1], [.5, .85], [.7, .5], [.85, .17], [1, 0]]) g.addColorStop(stop, `rgba(${color},${k * power})`);
      pen.fillStyle = g; pen.fillRect(-1, -1, 2, 2); pen.restore();
    }
  })}));
  m.position.y = .006;
  m.renderOrder = -1;
  return m;
}

// The week's chart: anodized metal and frosted acrylic bars in brass seats on a walnut board.
export function chartBoard(week) {
  const walnut = make({wear:.62, scale:1.1, run:[3, .12], bump:.006, roughness:.42, ground:-.1, rise:.35}), brass = make({wear:.15, scale:2, bump:.002, metalness:1, roughness:.27, ground:-9});
  const metal = make({wear:.03, scale:5, run:[6, .05], bump:.0012, metalness:.72, roughness:.3, ground:.2, rise:.6}), acrylic = make({wear:.05, scale:3, bump:.002, roughness:.24, ground:.2, rise:.5, transparent:true, opacity:.88, emissive:'#1c7a55', emissiveIntensity:.22});
  const inlay = [...[-.98, .98].map(z => [block(5.56, .012, .022), GOLD, [0, .301, z]]), ...[-2.78, 2.78].map(x => [block(.022, .012, 1.98), GOLD, [x, .301, 0]])];
  const bars = [], g = new Group();
  week.forEach(([visits, people], i) => {
    const x = -2.4 + i * .8;
    inlay.push([block(.014, .012, .1), GOLD, [x, .301, .9]]);
    for (const [h, z] of [[visits, -.32], [people, .42]]) {
      inlay.push([rounded(.6, .05, .6, .018, 2), GOLD, [x, .322, z]]);
      // Polished edges gather light.
      const bar = tint(toy([[rounded(.5, h, .5, .045, 3), z < 0 ? '#8b72ff' : '#8fe0b8', [0, h / 2, 0]]], z < 0 ? metal : acrylic), (x, y, z) => .74 + .36 * y / h + (Math.abs(x) + Math.abs(z) > .465 || y > h - .015 ? .3 : 0));
      bar.position.set(x, .34, z);
      bar.delay = i * .08 + (z > 0 ? .2 : 0);
      bars.push(bar);
    }
  });
  // The board lies on its side here, so the grain follows its length.
  const board = toy([[rounded(.3, 6, 2.5, .045, 4), '#6f4023']], walnut);
  board.rotation.z = Math.PI / 2;
  board.position.y = .15;
  g.add(board, toy(inlay, brass), ...bars);
  return {group:g, bars};
}

// A magnifying glass with a brass rim and a turned handle. The lens is only painted light, so it costs nothing.
export function magnifier() {
  const brass = make({wear:.14, scale:2, bump:.002, metalness:1, roughness:.2, ground:-9}), wood = make({wear:.5, scale:1.6, run:[2.6, .14], bump:.004, roughness:.3, ground:-9});
  const rim = spin([[.575, -.05], [.6, -.085], [.66, -.085], [.675, -.06], [.668, -.03], [.69, 0], [.668, .03], [.675, .06], [.66, .085], [.6, .085], [.575, .05], [.585, 0], [.575, -.05]], 72);
  const neck = spin([[.05, 0], [.09, 0], [.1, .02], [.1, .07], [.08, .09], [.075, .2], [.095, .22], [.095, .25], [.06, .27], [.05, .34], [0, .34]], 28), cap = spin([[0, 0], [.06, .005], [.085, .03], [.085, .06], [.07, .075], [0, .075]], 28);
  const grip = spin([[0, 0], [.07, 0], [.1, .03], [.118, .1], [.122, .2], [.112, .36], [.092, .58], [.078, .78], [.082, .84], [.1, .87], [.1, .91], [.08, .94], [0, .94]], 32);
  const shaft = prop(toy([[neck, GOLD, [0, -.98, 0]], [cap, GOLD, [0, -1.96, 0]]], brass), toy([[grip, '#6e2a1a', [0, -1.9, 0]]], wood));
  shaft.rotation.z = Math.PI / 4;
  const lens = new Mesh(new CircleGeometry(.585, 56), new MeshBasicMaterial({transparent:true, depthWrite:false, toneMapped:false, map:paint(384, 384, pen => {
    const fill = (stops, x = 192, y = 192, r = 192) => { const g = pen.createRadialGradient(x, y, 0, 192, 192, r); stops.forEach(([at, c]) => g.addColorStop(at, c)); pen.fillStyle = g; pen.fillRect(0, 0, 384, 384); };
    fill([[0, '#ffffff12'], [.6, '#f4f2ff1c'], [.82, '#e6e2ff3a'], [.92, '#4b3f7a50'], [.97, '#ffffff70'], [1, '#2a204860']]);
    // Window light on the curved glass
    pen.filter = 'blur(7px)';
    pen.lineCap = 'round';
    for (const [r, from, to, w, c] of [[146, 3.45, 4.45, 24, '#ffffff80'], [146, 4.58, 4.78, 24, '#ffffff60'], [158, .45, 1.15, 9, '#ffffff50']]) { pen.lineCap = 'butt'; pen.strokeStyle = c; pen.lineWidth = w; pen.beginPath(); pen.arc(192, 192, r, from, to); pen.stroke(); }
  })}));
  lens.position.z = .02;
  lens.renderOrder = 3;
  return prop(toy([[rim, GOLD, [0, 0, 0], flat]], brass), shaft, lens);
}
