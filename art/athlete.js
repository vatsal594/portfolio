// Beyond work: an athlete who presses the big dumbbell. The body is sculpted from smooth distance shapes and meshed once, while the page is idle.
import { Bone, BufferAttribute, BufferGeometry, Color, Group, Matrix4, Skeleton, SkinnedMesh, Vector3 } from 'three';
import { INK, ORANGE, smooth } from './kit.js';
import { grainy, weathered } from './finish.js';

// Shapes return the distance to their surface. Everything is drawn for the left side and mirrored.
const {abs, atan2, cos, max, min, sin, sqrt} = Math, PI = Math.PI;
const melt = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k / 4; };
const carve = (a, b, k) => -melt(-a, b, k); // a without b
const both = (a, b, k) => -melt(-a, -b, k);
const len = (x, y, z = 0) => sqrt(x * x + y * y + z * z);
// Ready-made shapes, so nothing is worked out twice
const egg = (cx, cy, cz, rx, ry, rz) => {
  const a = 1 / rx, b = 1 / ry, c = 1 / rz;
  return (x, y, z) => {
    const u = (x - cx) * a, v = (y - cy) * b, w = (z - cz) * c, k = sqrt(u * u + v * v + w * w);
    return k < 1e-4 ? -min(rx, ry, rz) : k * (k - 1) / sqrt(u * u * a * a + v * v * b * b + w * w * c * c);
  };
};
// A limb between two points that can swell in the middle
const limb = (ax, ay, az, bx, by, bz, r, q, swell = 0) => {
  const ux = bx - ax, uy = by - ay, uz = bz - az, l = 1 / (ux * ux + uy * uy + uz * uz);
  return (x, y, z) => {
    x -= ax; y -= ay; z -= az;
    const t = min(1, max(0, (x * ux + y * uy + z * uz) * l));
    x -= t * ux; y -= t * uy; z -= t * uz;
    return sqrt(x * x + y * y + z * z) - r - (q - r) * t - swell * 4 * t * (1 - t);
  };
};

// Pieces flow into each other: [shape, softness, 'cut' to take it away]
const merge = (...list) => (x, y, z) => {
  let d = 9;
  for (let i = 0; i < list.length; i++) {
    const p = list[i], n = p[0](x, y, z), k = p[1] || .001;
    d = p[2] ? carve(d, n, k) : melt(d, n, k);
  }
  return d;
};

const unit = (a, b) => { const d = b.map((n, i) => n - a[i]), l = Math.hypot(...d); return d.map(n => n / l); };
const dot = (p, o, d) => (p[0] - o[0]) * d[0] + (p[1] - o[1]) * d[1] + (p[2] - o[2]) * d[2];

// Joints
const UPPER = .63, FORE = .58, THIGH = .97, SHIN = .87, HIP = [.2, 2.03, 0], FOOT = [.43, .2, -.05], GRIP = .42;
// Bar height and distance in front of the body, from the shoulders (0) to locked out (1)
const bar = p => [3.47 + p * 1.09, .5 - .06 * p - .38 * smooth((p - .3) / .7)];
const reach = (a, b, one, two, pole) => {
  const way = b.clone().sub(a), d = min(way.length(), (one + two) * .9985);
  way.normalize();
  const along = (d * d + one * one - two * two) / (2 * d), out = pole.clone().addScaledVector(way, -pole.dot(way)).normalize();
  return a.clone().addScaledVector(way, along).addScaledVector(out, sqrt(max(0, one * one - along * along)));
};
const arm = (p, s, sink = 0) => {
  const [y, z] = bar(p), shoulder = new Vector3(s * (.47 - .05 * p), 3.15 - sink + .13 * p, -.03), wrist = new Vector3(s * (GRIP + .015), y - sink - .17, z - .09);
  return {shoulder, wrist, elbow:reach(shoulder, wrist, UPPER, FORE, new Vector3(s * (.62 + .5 * p), -1 + p * .95, .22))};
};
const MID = .3, rest = arm(MID, 1), S = rest.shoulder.toArray(), E = rest.elbow.toArray(), W = rest.wrist.toArray();
const knee = (hip, s) => reach(hip, new Vector3(s * FOOT[0], FOOT[1], FOOT[2]), THIGH, SHIN, new Vector3(s * .3, 0, 1));
const K = knee(new Vector3(...HIP), 1).toArray();

const mix = (a, b, t, x = 0, y = 0, z = 0) => a.map((n, i) => n + (b[i] - n) * t + [x, y, z][i]);
const trunk = merge([egg(0, 2.86, -.01, .41, .44, .25)], [egg(0, 2.4, .01, .3, .42, .19), .2], [egg(0, 2.08, -.01, .36, .22, .235), .2],
  [egg(.19, 2.96, .15, .22, .15, .12), .07], // Chest
  [egg(.33, 2.8, -.07, .13, .34, .17), .1], [limb(.06, 3.4, -.07, .42, 3.2, -.05, .09, .1), .14]); // Back and neck muscles
const leg = merge([limb(...HIP, ...K, .225, .14, .035)], [egg(.31, 1.6, .09, .15, .36, .14), .1], [egg(.24, 1.27, .1, .075, .13, .08), .08], [egg(.17, 1.98, -.14, .2, .22, .18), .1],
  [egg(K[0], K[1], K[2] + .05, .095, .12, .085), .06], [limb(...K, ...FOOT, .12, .072), .08], [egg(.36, .8, -.045, .125, .25, .125), .08], [egg(.405, .77, -.05, .09, .24, .1), .04]);
const sleeve = merge([egg(S[0] + .07, S[1] + .04, S[2], .19, .175, .18)], [limb(...S, ...E, .13, .088, .02), .1],
  [limb(...mix(S, E, .25, 0, -.03, -.05), ...mix(S, E, .8, 0, -.02, -.03), .085, .07, .03), .06], [limb(...mix(S, E, .25, 0, .03, .05), ...mix(S, E, .75, 0, .03, .03), .07, .055, .04), .06],
  [limb(...E, ...W, .09, .064), .05], [limb(...mix(E, W, .1), ...mix(E, W, .62), .083, .07, .03), .06]);
const skull = egg(0, 3.76, -.03, .215, .245, .26);
const head = merge([skull], [egg(0, 3.6, .06, .155, .19, .175), .12], [egg(0, 3.465, .145, .085, .055, .07), .08], [egg(.1, 3.5, .03, .06, .07, .1), .08],
  [limb(.02, 3.745, .222, .11, 3.745, .185, .022, .02), .05], [egg(.083, 3.69, .25, .05, .032, .05), .05, 'cut'], [egg(.08, 3.69, .188, .038, .028, .03), .015], // Brow and eyelids
  [limb(0, 3.71, .225, 0, 3.625, .262, .018, .03), .035], [egg(0, 3.557, .222, .055, .012, .022), .02], [egg(0, 3.53, .218, .045, .014, .022), .02],
  [merge([egg(.222, 3.67, -.02, .03, .07, .05)], [egg(.255, 3.68, 0, .02, .04, .025), .02, 'cut']), .03], [limb(0, 3.2, -.05, 0, 3.52, -.02, .15, .135), .07]);
const torso = merge([trunk], [sleeve, .11], [head, .09]);
const waist = merge([trunk], [egg(0, 2.3, 0, .34, .4, .24), .12]);
const top = (x, y, z) => {
  let d = waist(x, y, z) - .026 - .007 * (1 + sin(y * 17 + sin(x * 9 + 1) * 1.7 + z * 7)) * smooth((2.75 - y) / .4);
  // Hem, neckline and arm holes
  d = carve(both(d, 2.1 - y, .03), len(x, (y - 3.5) * .62) - .215 + max(0, -z) * .35, .03);
  return carve(d, len(x - .62, (y - 3.16) * .78) - .29, .03);
};
const legs = merge([limb(.2, 1.98, -.02, .33, 1.3, .03, .265, .245)], [egg(0, 2.1, -.01, .37, .24, .25), .1]);
const shorts = (x, y, z) => {
  const d = legs(x, y, z) - .006 * (1 + sin(x * 24 + y * 9 + z * 15)) * smooth((1.95 - y) / .4);
  return both(both(d, y - 2.24, .02), 1.36 + (x - .3) * .12 - y, .025);
};
// Shoes turn out a little.
const turnout = shape => (x, y, z) => { x -= FOOT[0]; return shape(x * .97 - z * .24, y, x * .24 + z * .97); };
const shoe = merge([egg(0, .12, .2, .115, .1, .24)], [egg(0, .15, -.06, .1, .14, .15), .12], [limb(0, .2, -.05, 0, .1, .28, .09, .07), .06]);
const upper = turnout((x, y, z) => both(both(shoe(x, y, z), .07 - y, .01), y - .27 - z * .1, .02));
const sole = turnout((x, y, z) => {
  const t = min(1, max(0, (z + .1) / .38));
  return both(len(x - .008 * t, z + .1 - t * .38) - .108 - .022 * t, abs(y - .05) - .05, .035);
});
const ankle = limb(FOOT[0], .1, FOOT[2], FOOT[0] - .025, .48, FOOT[2] + .01, .088, .094);
const sock = (x, y, z) => both(ankle(x, y, z), y - .42, .03);
// Short at the sides, longer and messy on top, with a hairline that runs up from the ears.
const hair = (x, y, z) => {
  const high = smooth((y - 3.8) / .16), wave = sin(x * 34 + sin(z * 17) * 2) * sin(z * 27 + x * 9);
  const line = z > .03 ? 3.64 + (z - .03) * 1.55 - .2 * max(0, z - .15) : 3.64 + (z - .03) * .5;
  return both(skull(x, y, z) - .01 - high * (.045 + .12 * max(0, z) + .014 * wave), min(line, 3.875 + x * .1) - y, .02);
};
// Four fingers come over the bar, the thumb comes from below.
const THICK = .1;
const palm = merge([egg(0, -.075, -.115, .13, .125, .062)], [limb(.01, -.1, -.1, .015, -.2, -.1, .075, .07), .08], [limb(-.1, -.1, -.07, -.06, -.13, .05, .045, .034), .05]);
const [BY, BZ] = bar(MID);
const hand = (x, y, z) => {
  x -= GRIP; y -= BY; z -= BZ;
  let d = 9, a = atan2(y, z);
  if (a < -PI / 2) a += 2 * PI;
  for (let i = 0; i < 4; i++) {
    const b = min(3.5, max([-.5, -.65, -.6, -.3][i], a));
    d = melt(d, len(x - (i - 1.5) * .064, y - sin(b) * (THICK + .034), z - cos(b) * (THICK + .034)) - .034 + (i === 3) * .004, .012);
  }
  return carve(melt(d, palm(x, y, z), .035), len(y, z) - THICK, .01);
};
const band = limb(...mix(E, W, .72), ...mix(E, W, 1.1), .078, .084), DF = unit(E, W);
const wrap = (x, y, z) => both(band(x, y, z), abs(dot([x, y, z], W, DF) + .05) - .085, .02);

// Turn a shape into a smooth mesh: one point per surface cell, and exact normals from the shape itself.
function sculpt(shape, [x0, y0, z0], [x1, y1, z1], cell, color, kind, shade, out) {
  const f = (x, y, z) => shape(abs(x), y, z), B = 4;
  const [nx, ny, nz] = [x1 - x0, y1 - y0, z1 - z0].map(n => Math.ceil(n / cell / B) * B), X = nx + 1, XY = X * (ny + 1);
  const field = new Float32Array(XY * (nz + 1)).fill(9), blocks = [], reachable = cell * B * 1.25;
  for (let k = 0; k < nz; k += B) for (let j = 0; j < ny; j += B) for (let i = 0; i < nx; i += B) {
    if (abs(f(x0 + (i + 2) * cell, y0 + (j + 2) * cell, z0 + (k + 2) * cell)) > reachable) continue;
    blocks.push([i, j, k]);
    for (let c = k; c <= k + B; c++) for (let b = j; b <= j + B; b++) for (let a = i; a <= i + B; a++) {
      const at = c * XY + b * X + a;
      if (field[at] === 9) field[at] = f(x0 + a * cell, y0 + b * cell, z0 + c * cell);
    }
  }
  const index = new Map(), tint = new Color(color), e = .004;
  const corner = [0, 1, X, X + 1, XY, XY + 1, XY + X, XY + X + 1], edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (const [i, j, k] of blocks) for (let c = k; c < k + B; c++) for (let b = j; b < j + B; b++) for (let a = i; a < i + B; a++) {
    const at = c * XY + b * X + a;
    let inside = 0;
    for (const o of corner) inside += field[at + o] < 0;
    if (!inside || inside === 8) continue;
    let px = 0, py = 0, pz = 0, n = 0;
    for (const [p, q] of edges) {
      const u = field[at + corner[p]], v = field[at + corner[q]];
      if (u < 0 === v < 0) continue;
      const t = u / (u - v);
      px += (p & 1) + t * ((q & 1) - (p & 1)); py += (p >> 1 & 1) + t * ((q >> 1 & 1) - (p >> 1 & 1)); pz += (p >> 2) + t * ((q >> 2) - (p >> 2));
      n++;
    }
    let x = x0 + (a + px / n) * cell, y = y0 + (b + py / n) * cell, z = z0 + (c + pz / n) * cell, gx, gy, gz;
    for (let turn = 0; turn < 2; turn++) {
      const d = f(x, y, z);
      gx = f(x + e, y, z) - d; gy = f(x, y + e, z) - d; gz = f(x, y, z + e) - d;
      const l = len(gx, gy, gz) || 1;
      gx /= l; gy /= l; gz /= l;
      if (!turn) { const step = max(-.5 * cell, min(.5 * cell, d)); x -= gx * step; y -= gy * step; z -= gz * step; }
    }
    index.set(at, out.at.length / 3);
    out.at.push(x, y, z);
    out.normal.push(gx, gy, gz);
    // Soft shade where parts of the body meet
    const open = .5 + .5 * smooth(shade(abs(x + gx * .09), y + gy * .09, z + gz * .09) / .085);
    out.color.push(tint.r * open, tint.g * open, tint.b * open);
    weigh(x, y, z, kind, out);
  }
  for (const at of index.keys()) for (const [way, u, v] of [[1, X, XY], [X, XY, 1], [XY, 1, X]]) {
    const p = field[at] < 0, q = field[at + way] < 0;
    if (p === q) continue;
    const a = index.get(at), b = index.get(at - u), c = index.get(at - u - v), d = index.get(at - v);
    if (b === undefined || c === undefined || d === undefined) continue;
    if (p) out.index.push(a, b, c, a, c, d); else out.index.push(a, c, b, a, d, c);
  }
}
// Bones: 0 trunk, 1 ground, then upper arm, forearm, hand, thigh and shin for each side.
const DU = unit(S, E), DE = unit([0, 0, 0], DU.map((n, i) => n + DF[i]));
function weigh(x, y, z, kind, out) {
  const side = x < 0 ? 7 : 2, p = [abs(x), y, z];
  let list;
  if (kind === 'hand') list = [[side + 2, 1]];
  else if (kind === 'shoe') list = [[1, 1]];
  else if (y < 2.35) {
    const hip = smooth((2.2 - y) / .42) * smooth(p[0] / .09 + .25), low = smooth((K[1] + .12 - y) / .24), foot = smooth((.3 - y) / .16);
    list = [[0, 1 - hip], [side + 3, hip * (1 - low)], [side + 4, hip * low * (1 - foot)], [1, foot]];
  } else {
    // The shirt follows the shoulder only a little.
    const past = p[0] > .29 ? smooth(dot(p, E, DE) / .24 + .5) : 0;
    const from = max(past, smooth((dot(p, S, DU) + .06) / .34) * smooth((p[0] - .22) / .2) * max(smooth((p[0] - .5) / .14), smooth((y - 2.82) / .25))) * (kind === 'shirt' ? .4 : 1);
    list = [[0, 1 - from], [side, from * (1 - past)], [side + 1, from * past]];
  }
  const sum = list.reduce((n, [, w]) => n + w, 0) || 1;
  for (let i = 0; i < 4; i++) { out.bone.push(list[i]?.[0] || 0); out.weight.push((list[i]?.[1] || 0) / sum); }
}

export function athlete(fine = 1) {
  const g = new Group(), out = {at:[], normal:[], color:[], bone:[], weight:[], index:[]}, c = .046 / fine, skin = '#9a6340';
  const low = (x, y, z) => min(leg(x, y, z), shorts(x, y, z)), high = (x, y, z) => min(torso(x, y, z), top(x, y, z)), none = () => 1;
  const bones = Array.from({length:12}, () => new Bone());
  const basis = new Matrix4(), side = new Vector3(), up = new Vector3(), dir = new Vector3();
  const aim = (bone, from, to, hint) => {
    dir.copy(to).sub(from).normalize();
    side.crossVectors(dir, hint).normalize();
    up.crossVectors(side, dir);
    bone.position.copy(from);
    bone.quaternion.setFromRotationMatrix(basis.makeBasis(dir, up, side));
  };
  const hint = new Vector3();
  // p lifts the bar, sink bends the knees.
  g.pose = (p, sink = 0) => {
    bones[0].position.set(0, -sink, 0);
    for (const s of [1, -1]) {
      const at = s > 0 ? 2 : 7, {shoulder, elbow, wrist} = arm(p, s, sink), [y, z] = bar(p);
      hint.copy(wrist).sub(shoulder);
      aim(bones[at], shoulder, elbow, hint);
      aim(bones[at + 1], elbow, wrist, hint.copy(shoulder).sub(wrist));
      bones[at + 2].position.set(s * GRIP, y - sink, z);
      const hip = new Vector3(s * HIP[0], HIP[1] - sink, HIP[2]), bend = knee(hip, s);
      aim(bones[at + 3], hip, bend, hint.set(0, 0, 1));
      aim(bones[at + 4], bend, new Vector3(s * FOOT[0], FOOT[1], FOOT[2]), hint);
    }
    const [y, z] = bar(p);
    return [y - sink, z];
  };
  // Each step is short enough to run between two frames.
  const part = (...args) => () => sculpt(...args, out);
  g.steps = [
    part(leg, [.1, .3, -.3], [.62, 1.5, .4], c, skin, 'skin', low),
    part(leg, [-.62, .3, -.3], [-.1, 1.5, .4], c, skin, 'skin', low),
    part(torso, [-1.24, 2.62, -.4], [-.2, 3.5, .74], c, skin, 'skin', high),
    part(torso, [-.2, 2.9, -.4], [.2, 3.5, .5], c, skin, 'skin', high),
    part(torso, [.2, 2.62, -.4], [1.24, 3.5, .74], c, skin, 'skin', high),
    part(head, [-.3, 3.4, -.34], [.3, 4.05, .34], .026 / fine, skin, 'skin', head),
    part(top, [-.6, 2, -.4], [.6, 3.5, .4], c, '#e2491b', 'shirt', high),
    part(shorts, [-.7, 1.25, -.44], [.7, 2.34, .44], c, INK, 'skin', low),
    part(hair, [-.3, 3.4, -.36], [.3, 4.15, .36], .026 / fine, '#1d1715', 'skin', none),
    part(upper, [-.8, 0, -.4], [.8, .4, .6], .034 / fine, '#f4f1ea', 'shoe', none),
    part(sole, [-.8, -.06, -.4], [.8, .18, .6], .034 / fine, ORANGE, 'shoe', none),
    part(sock, [-.6, .05, -.24], [.6, .48, .16], .034 / fine, '#f4f1ea', 'shoe', none),
    part(hand, [-.62, BY - .34, BZ - .26], [.62, BY + .22, BZ + .22], .026 / fine, skin, 'hand', hand),
    part(wrap, [-.9, W[1] - .3, W[2] - .25], [.9, W[1] + .2, W[2] + .2], .034 / fine, INK, 'hand', none),
    () => {
      const shape = new BufferGeometry(), put = (name, list, size, Kind = Float32Array) => shape.setAttribute(name, new BufferAttribute(new Kind(list), size));
      put('position', out.at, 3); put('normal', out.normal, 3); put('color', out.color, 3);
      put('skinIndex', out.bone, 4, Uint8Array); put('skinWeight', out.weight, 4);
      shape.setIndex(out.index);
      const mesh = new SkinnedMesh(shape, weathered(grainy(), {wear:.1, scale:2.2, bump:.0025, roughness:.8, ground:-9, rise:1}));
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      g.pose(MID);
      g.add(mesh, ...bones);
      g.updateMatrixWorld(true);
      mesh.bind(new Skeleton(bones));
      g.triangles = out.index.length / 3;
    }
  ];
  return g;
}
