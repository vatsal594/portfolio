// Let's talk: a desk by a Mumbai window. The lamp turns day into evening, the keys write a note and Enter sends the paper plane.
import { AdditiveBlending, BufferGeometry, CatmullRomCurve3, Box3, DoubleSide, ExtrudeGeometry, Float32BufferAttribute, Group, LatheGeometry, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, Ray, Raycaster, Shape, ShapeGeometry, SphereGeometry, SpotLight, Sprite, SpriteMaterial, TorusGeometry, TubeGeometry, Vector2, Vector3 } from 'three';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';
import { block, calm, clamp, CREAM, FACE, GLOW, INK, label, ORANGE, pause, pop, rounded, smooth, stage, studio, toy, tube, VIOLET } from './kit.js';
import { grainy, weathered } from './finish.js';

const NOTE = 'Hi Vatsal, let’s talk!', UNIT = .2, lay = Math.PI / 2;
const mix = (a, b, t) => a + (b - a) * t, v = (...p) => new Vector3(...p);
const spin = (points, sides = 40) => new LatheGeometry((points[0][1] > points.at(-1)[1] ? points.reverse() : points).map(p => new Vector2(...p)), sides);
const cord = (points, r, steps = 24, sides = 6) => new TubeGeometry(new CatmullRomCurve3(points.map(p => v(...p))), steps, r, sides);
const prop = (...parts) => { const g = new Group(); g.add(...parts); return g; };

function surfaces() {
  const make = (o = {}) => weathered(grainy(), {ground:-.06, rise:.34, ...o}), far = {ground:-9, rise:1};
  return {
    wood:make({wear:.6, scale:.8, run:[.12, 2.6], bump:.007, roughness:.44, ...far}), plaster:make({wear:.1, scale:.6, bump:.02, roughness:.95, ground:-1.2, rise:4.5}), linen:make({wear:.1, scale:4, run:[2, 2], bump:.004, roughness:1, side:DoubleSide, emissive:'#ffe2bd', emissiveIntensity:0, ...far}),
    enamel:make({wear:.08, scale:2, bump:.002, roughness:.24, ...far}), steel:make({wear:.15, scale:3, bump:.003, metalness:1, roughness:.28}), brass:make({wear:.2, scale:2, bump:.003, metalness:1, roughness:.28}),
    casing:make({wear:.14, scale:5, bump:.005, roughness:.5}), caps:make({wear:.14, scale:7, bump:.006, roughness:.58}), rubber:make({wear:.2, scale:4, bump:.006, roughness:.7}), paper:make({wear:.14, scale:3, bump:.006, roughness:.9, side:DoubleSide, emissive:'#fff1dc', emissiveIntensity:.16, ...far}),
    satin:make({wear:.06, scale:3, bump:.0015, roughness:.33, ...far}), smoke:new MeshStandardMaterial({vertexColors:true, roughness:.1, envMapIntensity:2.2, transparent:true, opacity:.34, depthWrite:false}), cream:make({wear:.08, scale:5, bump:.004, roughness:.42, ...far}), polish:make({wear:.04, scale:2, bump:.001, metalness:1, roughness:.16, ...far}),
    gloss:new MeshStandardMaterial({vertexColors:true, roughness:.07, metalness:.1})
  };
}

// The view outside is out of focus, like in a photograph: a small drawing enlarged, with soft discs of light on top.
function outside(night) {
  const W = 768, H = 512, small = document.createElement('canvas'), s = small.getContext('2d');
  small.width = 192; small.height = 128; s.scale(2, 2);
  let seed = 11;
  const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const sky = s.createLinearGradient(0, 0, 0, 46);
  (night ? ['#101a3c', '#2b2f63', '#8a4f6d'] : ['#8fb7da', '#cfdfe9', '#f6e4cd']).forEach((c, i) => sky.addColorStop(i / 2, c));
  s.fillStyle = sky; s.fillRect(0, 0, 96, 64);
  [[night ? '#343358' : '#bccad4', 20, 15], [night ? '#1d1e3c' : '#98aab8', 12, 19]].forEach(([c, tall, base], n) => {
    s.fillStyle = c;
    for (let x = -2; x < 98;) { const w = 3 + dice() * 6, h = base - 9 + dice() * tall * (x < 50 ? .22 : 1); s.fillRect(x, 46 - h, w - (n ? .6 : 0), h);
      if (!night) { s.fillStyle = '#ffffff30'; for (let y = 47 - h; y < 45; y += 1.5) s.fillRect(x + .4, y, w - 1.4, .55); s.fillStyle = c; }
      x += w; }
  });
  s.fillStyle = night ? '#1a2146' : '#8fb0bd'; s.fillRect(0, 45, 96, 19);
  // Light on the water
  s.fillStyle = night ? '#d98f5a30' : '#ffffff48';
  for (let i = 0; i < 90; i++) { const y = 46 + dice() ** 1.6 * 18; s.fillRect(dice() * 96, y, 1.5 + dice() * (y - 42) * .5, .35); }
  // The Sea Link, just recognizable
  s.strokeStyle = night ? '#d9a06a' : '#f4f1ea'; s.lineWidth = .8;
  s.beginPath(); s.moveTo(0, 44); s.lineTo(62, 44); s.moveTo(23, 45); s.lineTo(25, 20); s.lineTo(27, 45); s.stroke();
  s.lineWidth = .35; s.beginPath();
  for (let i = 1; i < 7; i++) for (const k of [-1, 1]) { s.moveTo(25, 20 + i); s.lineTo(25 + k * i * 3, 44); }
  s.stroke();
  const sheet = label(W, H, pen => {
    pen.imageSmoothingQuality = 'high'; pen.drawImage(small, 0, 0, W, H);
    pen.globalCompositeOperation = 'screen';
    for (let i = 0; night && i < 120; i++) {
      pen.globalAlpha = .2 + dice() * .5;
      pen.fillStyle = ['#ffb35c', '#ffd9a0', '#ff7d4a', '#9db8ff', '#ffc87a'][i % 5];
      pen.beginPath(); pen.arc(dice() * W, H * (.4 + dice() * .36), 4 + dice() * 9, 0, 7); pen.fill();
    }
  });
  sheet.paint();
  return sheet.map;
}

function lampParts(real) {
  const shoulder = v(0, .42, 0), elbow = v(.72, 2.02, 0), wrist = v(-.78, 3.3, 0);
  const rod = (a, b, off, r = .032) => cord([a, b].map(p => [p.x, p.y, p.z + off]), r, 1, 10);
  const coil = (a, b, off) => { const d = b.clone().sub(a), n = v(-d.y, d.x, 0).normalize(), p = []; for (let i = 0; i <= 112; i++) { const t = i * Math.PI / 4; p.push(a.clone().addScaledVector(d, i / 112).addScaledVector(n, Math.cos(t) * .055).add(v(0, 0, off + Math.sin(t) * .055)).toArray()); } return cord(p, .0125, 200, 4); };
  const pin = (p, r, w, c = '#d8dae0') => [tube(r, w, r, 24), c, p.toArray(), [lay, 0, 0]];
  const frame = prop(
    toy([[spin([[0, .15], [.6, .15], [.68, .125], [.7, .07], [.7, 0], [0, 0]], 56), ORANGE], [spin([[0, .44], [.1, .42], [.13, .3], [.13, .2], [.2, .15], [0, .15]], 28), ORANGE]], real.enamel),
    toy([[rod(shoulder, elbow, .1), '#dfe1e6'], [rod(shoulder, elbow, -.1), '#dfe1e6'], [rod(elbow, wrist, .07), '#dfe1e6'], [rod(elbow, wrist, -.07), '#dfe1e6'],
      [coil(v(.08, .6, 0), v(.4, 1.3, 0), .17), '#c6c9d1'], [coil(v(.08, .6, 0), v(.4, 1.3, 0), -.17), '#c6c9d1'],
      pin(shoulder, .085, .44), pin(elbow, .1, .34), pin(wrist, .07, .2), pin(v(.4, 1.3, 0), .03, .42), pin(v(.08, .6, 0), .03, .42)], real.steel));
  // The flex leaves the base and disappears behind the desk.
  frame.add(toy([[cord([[.5, .05, -.3], [.9, .03, -.5], [1.4, .03, -.35], [2.4, .03, -.9]], .03, 24), '#2b2830']], real.rubber));
  const head = new Group(), skin = [[0, .2], [.11, .19], [.15, .12], [.155, -.1], [.2, -.16], [.36, -.3], [.54, -.55], [.63, -.82], [.645, -.83]];
  const inner = new MeshStandardMaterial({color:'#fff4df', roughness:.6, side:DoubleSide, emissive:'#ffb765', emissiveIntensity:0});
  const lining = new Mesh(spin([[.16, -.14], [.345, -.31], [.525, -.56], [.632, -.826]], 48), inner), bulb = new Mesh(new SphereGeometry(.15, 24, 16), new MeshBasicMaterial({color:'#fff', toneMapped:false}));
  bulb.position.y = -.52;
  const shade = toy([[spin(skin, 56), ORANGE], [new TorusGeometry(.64, .016, 8, 56), ORANGE, [0, -.826, 0], [lay, 0, 0]]], real.enamel);
  // A brass pull chain: the obvious thing to click.
  const chain = new Group(), beads = [];
  for (let i = 0; i < 17; i++) beads.push([new SphereGeometry(.018, 6, 5), '#e0b45a', [0, -i * .041, 0]]);
  beads.push([spin([[0, 0], [.03, -.02], [.05, -.12], [.045, -.17], [0, -.19]], 16), '#e0b45a', [0, -.69, 0]]);
  chain.add(toy(beads, real.brass));
  chain.children[0].castShadow = false;
  chain.position.set(-.3, -.72, .28);
  head.add(shade, lining, bulb, chain);
  head.position.copy(wrist);
  const lamp = prop(frame, head);
  return Object.assign(lamp, {head, chain, inner, bulb});
}

// Sixty-two caps in one mesh. Pressing one moves only its own points.
function keyboard(real) {
  const ROWS = [[...Array(13).fill(1), 2], [1.5, ...Array(12).fill(1), 1.5], [1.75, ...Array(11).fill(1), 2.25], [2.25, ...Array(10).fill(1), 1.75, 1], [1.25, 1.25, 1.25, 6.25, 1.25, 1.25, 1.25, 1.25]];
  const keys = [], parts = [];
  let start = 0;
  ROWS.forEach((row, r) => {
    let x = -7.5;
    row.forEach((w, n) => {
      const g = rounded(w * UNIT - .018, .13, UNIT - .018, .028, 2), at = g.attributes.position, cx = (x + w / 2) * UNIT, cz = (r - 2) * UNIT, enter = r === 2 && n === row.length - 1;
      for (let i = 0; i < at.count; i++) if (at.getY(i) > 0) { at.setX(i, at.getX(i) - Math.sign(at.getX(i)) * .02); at.setZ(i, at.getZ(i) * .8 - .006); }
      parts.push([g, enter || (!r && !n) ? ORANGE : w > 1 && w < 6 || r === 4 && n !== 3 || n === row.length - 1 ? '#8a82b8' : '#eae3d5', [cx, .2, cz]]);
      keys.push({cx, cz, w:w * UNIT, start, count:at.count, enter, down:0, to:0});
      start += at.count;
      x += w;
    });
  });
  const caps = toy(parts, real.caps), rest = caps.geometry.attributes.position.array.slice();
  const sign = label(64, 64, pen => { pen.strokeStyle = '#fff'; pen.lineWidth = 6; pen.lineJoin = pen.lineCap = 'round'; pen.beginPath(); pen.moveTo(50, 16); pen.lineTo(50, 36); pen.lineTo(14, 36); pen.moveTo(26, 24); pen.lineTo(14, 36); pen.lineTo(26, 48); pen.stroke(); });
  sign.paint();
  const enter = keys.find(k => k.enter), mark = new Mesh(new PlaneGeometry(.13, .13).rotateX(-lay), new MeshStandardMaterial({map:sign.map, transparent:true, roughness:.6, polygonOffset:true, polygonOffsetFactor:-2}));
  mark.position.set(enter.cx, .267, enter.cz);
  const board = prop(toy([[rounded(3.14, .17, 1.14, .05, 3), '#e6dfd0', [0, .085, 0]]], real.casing), toy([[block(3.02, .02, 1.02), '#3a3545', [0, .172, 0]]], real.rubber), caps, mark);
  const cable = toy([[cord([[.9, .08, -.56], [.95, .05, -.85], [.5, .035, -1.5], [.2, .035, -2.4], [.1, .035, -3.6]], .03, 24), ORANGE]], real.rubber);
  board.add(cable);
  board.rotation.x = .045;
  board.position.y = .03;
  return Object.assign(board, {keys, move(k) {
    const at = caps.geometry.attributes.position;
    for (let i = k.start; i < k.start + k.count; i++) at.array[i * 3 + 1] = rest[i * 3 + 1] - k.down * .062;
    at.needsUpdate = true;
    if (k.enter) mark.position.y = .267 - k.down * .062;
  }});
}

// An outline whose corners ease into the sides, like on a modern phone, instead of starting abruptly.
function soft(w, h, corner) {
  const path = new Shape(), x = w / 2 - corner, y = h / 2 - corner, n = .8;
  for (const [a, b, flip] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 0], [1, -1, 1]]) for (let i = 0; i <= 20; i++) {
    const t = (flip ? 20 - i : i) / 20 * lay, px = a * (x + corner * Math.cos(t) ** n), py = b * (y + corner * Math.sin(t) ** n);
    path[path.curves.length || path.started ? 'lineTo' : 'moveTo'](px, py); path.started = true;
  }
  path.closePath();
  return path;
}

function phoneParts(real) {
  const clock = new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hourCycle:'h23'}), W = 1.06, H = 2.2, CORNER = .245, EDGE = .038;
  const screen = label(640, 1381, (pen, {chat, text, sent, away}) => {
    pen.setTransform(2, 0, 0, 2, 0, 0);
    const back = pen.createLinearGradient(0, 0, 320, 690);
    (chat ? ['#f6f1ff', '#efe7f8'] : ['#33277a', '#7a4aa8', '#e9734a']).forEach((c, i, all) => back.addColorStop(i / (all.length - 1), c));
    pen.fillStyle = back; pen.fillRect(0, 0, 320, 691);
    const pill = (x, y, w, h, r, c) => { pen.fillStyle = c; pen.beginPath(); pen.roundRect(x, y, w, h, r); pen.fill(); };
    pill(112, 17, 96, 28, 14, '#08070b'); pill(183, 24, 14, 14, 7, '#1b2036');
    const face = (x, y, s) => { pen.fillStyle = GLOW; FACE.forEach((row, r) => [...row].forEach((k, i) => { if (k === 'X') pen.fillRect(x + i * s, y + r * s, s + .5, s + .5); })); };
    const say = (words, size, x, y, width, c) => { pen.font = '700 ' + size + 'px PlusJakartaSans, Arial'; pen.fillStyle = c; let line = ''; for (const w of words.split(' ')) { if (pen.measureText(line + w).width > width) { pen.fillText(line, x, y); y += size * 1.18; line = ''; } line += w + ' '; } pen.fillText(line, x, y); };
    pill(116, 674, 88, 5, 3, chat ? '#2a263866' : '#ffffffb0');
    if (!chat) {
      pen.textAlign = 'center'; pen.fillStyle = '#fff'; pen.font = '650 29px PlusJakartaSans, Arial'; pen.fillText('Mumbai', 160, 112);
      pen.font = '780 96px PlusJakartaSans, Arial'; pen.fillText(clock.format(new Date()), 160, 202);
      pill(65, 292, 190, 136, 42, '#211f2b');
      if (!away) face(105, 326, 13.75);
      pill(26, 548, 268, 86, 43, '#fffffff2');
      pen.fillStyle = INK; pen.font = '750 39px PlusJakartaSans, Arial'; pen.fillText('Say hi', 160, 605);
      return;
    }
    pen.textAlign = 'left';
    pill(24, 74, 78, 62, 20, '#211f2b'); if (!away) face(39, 90, 6);
    pen.font = '800 32px PlusJakartaSans, Arial'; pen.fillStyle = INK; pen.fillText('Say hi', 118, 116);
    pill(20, 166, 236, 116, [34, 34, 34, 10], '#fff'); say('What’s on your mind?', 36, 42, 216, 205, INK);
    if (text) { pill(56, 308, 246, text.length > 10 ? 148 : 90, [38, 38, 10, 38], VIOLET); say(text, 43, 80, 366, 210, '#fff'); }
    pill(22, 574, 276, 76, 38, sent ? '#d9f2e4' : '#fff');
    pen.textAlign = 'center'; pen.font = '750 31px PlusJakartaSans, Arial'; pen.fillStyle = sent ? '#176b4a' : '#6d677c'; pen.fillText(sent ? 'Now for real' : text.length < NOTE.length ? 'Tap the keys' : 'Press Enter', 160, 623);
  });
  screen.map.anisotropy = 8;
  const flat = (o, z) => new ShapeGeometry(soft(W - o * 2, H - o * 2, CORNER - o)).translate(0, H / 2, z);
  const glass = new MeshBasicMaterial({map:screen.map, toneMapped:false}), face = new Mesh(flat(EDGE, .076), glass), at = face.geometry.attributes.position, uv = face.geometry.attributes.uv;
  for (let i = 0; i < at.count; i++) uv.setXY(i, at.getX(i) / (W - EDGE * 2) + .5, (at.getY(i) - EDGE) / (H - EDGE * 2));
  // A polished band with a rounded edge, and black glass that reaches almost to it
  const band = toCreasedNormals(new ExtrudeGeometry(soft(W, H, CORNER), {depth:.07, bevelSize:.026, bevelOffset:-.026, bevelThickness:.03, bevelSegments:5}).translate(0, H / 2, -.03), .9);
  const keys = [[-1, 1.62, .1], [-1, 1.4, .17], [-1, 1.18, .17], [1, 1.45, .28]].map(([s, y, h]) => [rounded(.03, h, .045, .014, 3), '#c9c7d4', [s * (W / 2 + .002), y, .005]]);
  const body = prop(toy([[band, '#c9c7d4'], ...keys], real.polish), toy([[flat(.012, .0715), '#060509']], real.gloss), face);
  for (const part of body.children) part.receiveShadow = false;
  body.position.set(0, .13, .02);
  body.rotation.x = -.24;
  const stand = toy([[rounded(.8, .17, .56, .06, 4), '#8d5f38', [0, .085, -.06]]], real.wood), rest = toy([[cord([[-.25, .12, -.2], [-.25, .75, -.42], [0, .98, -.47], [.25, .75, -.42], [.25, .12, -.2]], .025, 30, 8), '#d3a550']], real.brass);
  return Object.assign(prop(stand, rest, body), {glass, body, paint:screen.paint});
}

// A gym shaker: smoky cup, chocolate shake with foam, screw lid, flip cap and a carry loop.
function shaker(real) {
  const wall = y => .3 + y * .075, lid = '#5f4bcf', g = new Group();
  const cup = toy([[spin([[0, .02], [.27, .02], [.3, .05], [wall(.3), .3], [wall(1.2), 1.2], [wall(1.2) - .02, 1.2], [.285, .09], [0, .09]], 56), '#aeb4cc']], real.smoke);
  cup.castShadow = false; cup.renderOrder = 2;
  const shake = toy([[spin([[0, .095], [.27, .095], [.285, .13], [wall(.86) - .032, .86], [wall(.86) - .032, .9], [0, .9]], 48), '#a8734b'], [spin([[wall(.88) - .03, .885], [wall(.93) - .03, .93], [wall(.94) - .05, .955], [.18, .945], [0, .95]], 48), '#e3c7a6']], real.cream);
  const body = spin([[0, 1.16], [.4, 1.16], [.418, 1.18], [.418, 1.36], [.4, 1.395], [.3, 1.43], [0, 1.44]], 64), rp = body.attributes.position;
  // Grip ridges around the lid
  for (let i = 0; i < rp.count; i++) { const y = rp.getY(i), a = Math.atan2(rp.getZ(i), rp.getX(i)), k = y > 1.17 && y < 1.37 ? 1 + .016 * Math.cos(a * 32) : 1; rp.setX(i, rp.getX(i) * k); rp.setZ(i, rp.getZ(i) * k); }
  // Raised measure lines, long and short, on the side that faces the room
  const lines = [.26, .36, .46, .56, .66, .76].map((y, i) => [new TorusGeometry(wall(y) + .003, .007, 5, 14, i % 2 ? .28 : .5).rotateX(lay).rotateY(-1.3).translate(0, y, 0), '#f4efe8']);
  const top = toy([...lines, [body, lid], [spin([[0, 1.43], [.13, 1.43], [.125, 1.53], [.11, 1.55], [0, 1.55]], 32), '#4836ab', [-.13, 0, .1]],
    [rounded(.17, .06, .46, .028, 3), ORANGE, [-.13, 1.575, .02]], [tube(.045, .2, .045, 16), '#4836ab', [-.13, 1.5, -.2], [0, 0, lay]],
    [cord([[.16, 1.42, .2], [.2, 1.6, .2], [.24, 1.72, .08], [.24, 1.72, -.08], [.2, 1.6, -.2], [.16, 1.42, -.2]], .034, 36, 10), lid]], real.satin);
  g.add(shake, cup, top);
  const at = shake.geometry.attributes.position, rest = at.array.slice();
  g.slosh = (x, z) => { for (let i = 0; i < at.count; i++) if (rest[i * 3 + 1] > .8) at.array[i * 3 + 1] = rest[i * 3 + 1] + rest[i * 3] * x + rest[i * 3 + 2] * z; at.needsUpdate = true; };
  return g;
}

// A dart folded from one sheet: two wings and a keel.
function dart(real) {
  const nose = [0, .02, -.72], wing = s => [[...nose, s * .05, .2, .5, s * .5, .3, .5]], keel = s => [[...nose, s * .05, .2, .5, 0, -.08, .5]];
  const g = new BufferGeometry(), points = [wing(1), wing(-1), keel(1), keel(-1)].flat(2);
  g.setAttribute('position', new Float32BufferAttribute(points, 3));
  g.setAttribute('uv', new Float32BufferAttribute(new Float32Array(24), 2));
  g.computeVertexNormals();
  const mesh = toy([[g, '#fffaf0']], real.paper);
  return prop(mesh);
}

// Short sounds made on the spot, only after a click.
let audio, hiss;
function sound(kind) {
  if (!window.AudioContext) return;
  try {
    audio ||= new AudioContext();
    audio.resume();
    if (!hiss) { hiss = audio.createBuffer(1, audio.sampleRate, audio.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const now = audio.currentTime + .004, vary = .92 + Math.random() * .16;
    const burst = (time, pitch, level, length, attack = .002, to = pitch) => {
      const s = audio.createBufferSource(), f = audio.createBiquadFilter(), g = audio.createGain();
      s.buffer = hiss; f.type = 'bandpass'; f.frequency.setValueAtTime(pitch, time); f.frequency.exponentialRampToValueAtTime(to, time + length);
      g.gain.setValueAtTime(.0001, time); g.gain.linearRampToValueAtTime(level, time + attack); g.gain.exponentialRampToValueAtTime(.0001, time + length);
      s.connect(f).connect(g).connect(audio.destination); s.start(time, Math.random() * .4); s.stop(time + length);
    };
    const tone = (time, pitch, level, length, type = 'sine') => {
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = type; o.frequency.setValueAtTime(pitch * 1.4, time); o.frequency.exponentialRampToValueAtTime(pitch, time + .02);
      g.gain.setValueAtTime(.0001, time); g.gain.linearRampToValueAtTime(level, time + .002); g.gain.exponentialRampToValueAtTime(.0001, time + length);
      o.connect(g).connect(audio.destination); o.start(time); o.stop(time + length);
    };
    if (kind === 'key' || kind === 'deep') { const k = kind === 'deep' ? .72 : 1; tone(now, 205 * k * vary, .2, .09 / k); burst(now, 2100 * k * vary, .3, .035); burst(now + .07, 3000 * k * vary, .09, .025); }
    if (kind === 'lamp') { burst(now, 3400, .3, .018); tone(now, 620, .05, .03, 'triangle'); burst(now + .055, 2300, .36, .026); tone(now + .055, 380, .09, .05, 'triangle'); }
    if (kind === 'ball') [0, .3, .52, .68, .79].forEach((t, i) => { tone(now + t, 880 * vary, .2 * .62 ** i, .05); burst(now + t, 4200, .1 * .62 ** i, .012); });
    if (kind === 'shake') for (let i = 0; i < 9; i++) { const t = now + .1 + i * .117; burst(t, 900 * vary, .1, .08, .02); burst(t + .03, 3600 + (i % 3) * 500, .07, .02); tone(t + .03, 1500 + (i % 3) * 260, .018, .035); }
    if (kind === 'plane') burst(now, 500, .16, .9, .25, 1500);
  } catch {}
}

export async function talk(host) {
  const view = stage(host, {fov:27, shadow:5.4, sharp:true}), {scene, camera, sun, sky} = view, real = surfaces(), root = document.documentElement;
  const state = {lamp:root.classList.contains('night'), chat:false, text:'', sent:false, away:root.classList.contains('buddy-away')};
  // Room: a wide window with the city behind it, a linen curtain and a plaster wall.
  const day = new Mesh(new PlaneGeometry(20, 13.4), new MeshBasicMaterial({map:outside(false), toneMapped:false})), night = new Mesh(day.geometry, new MeshBasicMaterial({map:outside(true), transparent:true, toneMapped:false}));
  day.position.set(2, 2.3, -18); night.position.set(2, 2.3, -17.9);
  scene.add(day, night);
  await pause();
  const desk = [];
  for (let i = 0; i < 5; i++) desk.push([rounded(16, .3, 1.66, .012, 1), ['#8a6342', '#7f5a3b', '#936b49', '#84603f', '#8d6645'][i], [0, -.15, -1.9 + i * 1.665]]);
  const wood = toy(desk, real.wood), W = '#ece6dc';
  const frame = toy([[rounded(12, .2, .5, .03), W, [-2.4, .2, -2.95]], [block(.16, 8, .2), W, [-.62, 4.2, -2.98]], [block(.16, 8, .16), W, [-5.2, 4.2, -2.98]], [block(.09, 8, .12), '#cfc8bd', [-.5, 4.2, -2.9]]], real.enamel);
  const wall = toy([[block(7, 12, .3), '#cfc3dc', [6.1, 4, -3]], [block(16, 1.6, .3), '#cfc3dc', [-2, -.7, -3]]], real.plaster);
  const cloth = new PlaneGeometry(1.9, 9, 96, 1), at = cloth.attributes.position;
  for (let i = 0; i < at.count; i++) at.setZ(i, Math.sin(at.getX(i) * 15) * .1 + Math.sin(at.getX(i) * 6.3 + 1) * .09);
  cloth.computeVertexNormals();
  const curtain = toy([[cloth, '#efe3d2', [2.55, 4.3, -2.4]]], real.linen);
  scene.add(wood, frame, wall, curtain);
  await pause();

  const lamp = lampParts(real);
  await pause();
  const board = keyboard(real);
  await pause();
  const phone = phoneParts(real), plane = dart(real);
  lamp.position.set(1.72, 0, -1.15); lamp.rotation.y = .42; lamp.head.rotation.set(-.34, 0, -.3);
  board.position.set(.12, .03, .72); board.rotation.y = .1;
  phone.position.set(-1.95, 0, .35); phone.rotation.y = .12;
  await pause();
  const bottle = shaker(real), SPOT = v(-.86, 0, -.62);
  bottle.position.copy(SPOT); bottle.rotation.y = .1;
  // A table tennis bat with its ball
  const blade = new Shape(), cut = (shape, depth, y) => toCreasedNormals(new ExtrudeGeometry(shape, {depth, bevelSize:.006, bevelOffset:-.006, bevelThickness:.006, bevelSegments:2, curveSegments:24}).rotateX(-lay).translate(0, y, 0), .6);
  blade.moveTo(-.12, -.6); blade.bezierCurveTo(-.16, -.44, -.4, -.42, -.55, -.2); blade.bezierCurveTo(-.78, .14, -.7, .95, 0, .97); blade.bezierCurveTo(.7, .95, .78, .14, .55, -.2); blade.bezierCurveTo(.4, -.42, .16, -.44, .12, -.6);
  const bat = prop(toy([[cut(blade, .05, .05), '#d9b98a'], [rounded(.25, .17, .86, .07, 3), '#8a5530', [0, .085, .86]]], real.wood), toy([[cut(blade, .03, .1), '#c01f17']], real.rubber));
  bat.position.set(2.5, 0, .55); bat.rotation.y = .5;
  const ball = toy([[new SphereGeometry(.2, 32, 20), '#fbf7ee']], real.casing), HOME = v(2.33, .33, .35);
  const nest = v(1.75, .1, 1.95);
  plane.rotation.order = 'YXZ';
  // One loose keycap from the domain keyboard further up the page
  const top = rounded(.46, .27, .46, .06, 4), tp = top.attributes.position;
  for (let i = 0; i < tp.count; i++) { const k = 1 - .2 * (tp.getY(i) / .27 + .5); tp.setX(i, tp.getX(i) * k); tp.setZ(i, tp.getZ(i) * k); }
  const name = label(128, 128, pen => { pen.fillStyle = '#fff'; pen.font = '800 40px PlusJakartaSans, Arial'; pen.textAlign = 'center'; pen.textBaseline = 'middle'; pen.fillText('.com', 62, 66); });
  name.paint();
  const word = new Mesh(new PlaneGeometry(.36, .36).rotateX(-lay).translate(0, .274, 0), new MeshStandardMaterial({map:name.map, transparent:true, roughness:.6, polygonOffset:true, polygonOffsetFactor:-2})), cap = prop(toy([[top, ORANGE, [0, .136, 0]]], real.satin), word);
  cap.rotation.order = 'YXZ'; cap.position.set(-1.72, .08, 1.62); cap.rotation.set(.5, -.42, 0); cap.scale.setScalar(.88);
  // Soft dark contact where things stand on the desk, drawn once
  const dark = label(512, 420, pen => {
    const at = (x, z, turn, draw) => { pen.setTransform(64, 0, 0, 64, 256, 180); pen.translate(x, z); pen.rotate(-turn); pen.beginPath(); draw(); pen.fill(); };
    pen.fillStyle = '#1c0f0a';
    for (const [blur, alpha] of [[5, .75], [20, .5]]) {
      pen.globalAlpha = alpha; pen.filter = 'blur(' + blur + 'px)';
      at(.12, .74, .1, () => pen.roundRect(-1.57, -.57, 3.14, 1.14, .08)); at(-1.95, .3, .12, () => pen.roundRect(-.4, -.28, .8, .56, .08));
      at(1.72, -1.15, 0, () => pen.arc(0, 0, .69, 0, 7)); at(SPOT.x, SPOT.z, 0, () => pen.arc(0, 0, .29, 0, 7)); at(2.5, .55, .5, () => { pen.arc(0, -.32, .6, 0, 7); pen.rect(-.12, .2, .24, 1.05); }); at(-1.72, 1.65, -.42, () => pen.roundRect(-.2, -.18, .4, .4, .06));
    }
  });
  dark.paint();
  const contact = new Mesh(new PlaneGeometry(8, 6.5625).rotateX(-lay), new MeshBasicMaterial({map:dark.map, transparent:true, depthWrite:false, toneMapped:false, polygonOffset:true, polygonOffsetFactor:-1}));
  contact.position.set(0, .003, .46875);
  scene.add(contact);
  scene.add(lamp, board, phone, plane, bottle, bat, ball, cap);

  // Window light by day, moonlight at night, and one real lamp.
  sun.position.set(-6.5, 8, -5.2); sun.target.position.set(0, 0, .3);
  sun.shadow.radius = 2.6; sun.shadow.autoUpdate = false;
  const beam = new SpotLight('#ffc98f', 0, 14, .92, .75, 1.7);
  lamp.updateMatrixWorld();
  beam.position.copy(lamp.head.localToWorld(v(0, -.45, 0)));
  beam.target.position.copy(lamp.head.localToWorld(v(.02, -4, -.5)));
  beam.castShadow = true; beam.shadow.autoUpdate = false;
  beam.shadow.mapSize.set(1024, 1024); sun.shadow.mapSize.set(1024, 1024); beam.shadow.camera.near = .6; beam.shadow.bias = -.0008; beam.shadow.normalBias = .02; beam.shadow.radius = 2.6;
  const soft = label(128, 128, pen => { const g = pen.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#ffd59a'); g.addColorStop(.25, '#ff9c4a66'); g.addColorStop(1, '#ff8a3000'); pen.fillStyle = g; pen.fillRect(0, 0, 128, 128); });
  soft.paint();
  const halo = new Sprite(new SpriteMaterial({map:soft.map, blending:AdditiveBlending, transparent:true, depthWrite:false, toneMapped:false, opacity:0}));
  halo.scale.setScalar(3.4); halo.position.copy(lamp.head.localToWorld(v(0, -.72, 0))).add(v(-.25, 0, .95));
  scene.add(beam, beam.target, halo);

  let on = state.lamp ? 1 : 0, dusk = on, lit = 0, pull = 9, fly = 9, hop = 9, buzz = 9, mixing = 9, solid = 2, over = '', turn = 0;
  const lean = {x:0, y:0, tx:0, ty:0};
  const [lampButton, typeButton, sendButton] = host.parentNode.querySelectorAll('button'), status = host.parentNode.querySelector('[role=status]');
  const show = () => lampButton.setAttribute('aria-pressed', state.lamp);
  const redraw = () => phone.paint(state), wake = () => view.wake();
  const press = k => { k.to = 1; k.hold = .09; wake(); };
  const open = () => { if (!state.chat) { state.chat = true; buzz = 0; } };
  const letters = board.keys.slice(14, 54).filter(k => k.w === UNIT);
  // Every action is also available to ordinary buttons on the page.
  view.lamp = () => { state.lamp = !state.lamp; pull = 0; solid = 2; sound('lamp'); show(); wake(); };
  view.type = (key) => {
    const k = key || letters[turn = (turn + 11) % letters.length];
    if (k.enter) return view.send();
    press(k); open();
    sound(k.w > .3 ? 'deep' : 'key');
    if (state.sent) Object.assign(state, {sent:false, text:''});
    state.text = NOTE.slice(0, state.text.length + 2);
    status.textContent = state.text === NOTE ? 'Your note is ready. Send the plane.' : '';
    redraw();
  };
  view.send = () => {
    press(board.keys.find(k => k.enter)); open();
    sound('deep');
    if (fly > 3) sound('plane');
    state.text = NOTE; state.sent = true;
    if (fly > 3) fly = 0;
    status.textContent = 'Off it goes. For a real reply, pick a link.';
    // The links nod, because they are where a real message starts.
    if (!calm.matches) document.querySelectorAll('.contacts a').forEach((a, i) => a.animate([{}, {transform:'translateY(-6px)'}, {}], {duration:420, delay:500 + i * 90, easing:'ease-in-out'}));
    redraw();
  };
  view.phone = () => { if (state.chat) Object.assign(state, {chat:false, text:'', sent:false}); else open(); sound('key'); redraw(); wake(); };
  view.ball = () => { hop = 0; if (!calm.matches) sound('ball'); wake(); };

  lampButton.onclick = view.lamp; typeButton.onclick = () => view.type(); sendButton.onclick = view.send;
  show();

  view.shake = () => { if (mixing > 1.3) { mixing = 0; sound('shake'); } wake(); };

  // What is under the pointer: a few boxes, and a grid lookup for the keys.
  const ray = new Raycaster(), ndc = new Vector2(), spot = v(), boxes = {};
  const find = e => {
    const r = host.getBoundingClientRect();
    ray.setFromCamera(ndc.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
    let best = '', near = 99;
    for (const [name, list] of Object.entries(boxes)) for (const b of list) if (ray.ray.intersectBox(b, spot)) { const d = spot.distanceTo(camera.position); if (d < near) { near = d; best = name; } }
    if (best !== 'keys') return [best];
    const local = new Ray().copy(ray.ray).applyMatrix4(board.matrixWorld.clone().invert()), t = (.24 - local.origin.y) / local.direction.y, p = local.at(t, v());
    let key, gap = 9;
    for (const k of board.keys) { const d = Math.max(0, Math.abs(p.x - k.cx) - k.w / 2) + Math.max(0, Math.abs(p.z - k.cz) - UNIT / 2); if (d < gap) { gap = d; key = k; } }
    return ['keys', key];
  };
  host.addEventListener('click', e => {
    if (e.target !== view.canvas) return;
    const [what, key] = find(e);
    if (what === 'lamp') view.lamp();
    if (what === 'keys') view.type(key);
    if (what === 'phone') view.phone();
    if (what === 'plane') view.send();
    if (what === 'ball') view.ball();
    if (what === 'bottle') view.shake();
  });
  host.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const r = host.getBoundingClientRect(), [what] = e.target === view.canvas ? find(e) : [''];
    lean.tx = (e.clientX - r.left) / r.width - .5; lean.ty = (e.clientY - r.top) / r.height - .5;
    if (what !== over) { over = what; view.canvas.style.cursor = what && !(calm.matches && (what === 'ball' || what === 'bottle')) ? 'pointer' : ''; }
    wake();
  }, {passive:true});
  host.addEventListener('pointerleave', () => { lean.tx = lean.ty = 0; over = ''; wake(); });
  new MutationObserver(() => { const n = root.classList.contains('night'); if (n !== view.night) { view.night = n; if (state.lamp !== n) { state.lamp = n; solid = 2; show(); } wake(); }
    // While the companion is out, its place on the phone is empty.
    const away = root.classList.contains('buddy-away'); if (away !== state.away) { state.away = away; redraw(); wake(); } }).observe(root, {attributeFilter:['class']});
  view.night = state.lamp;

  const path = new CatmullRomCurve3([nest, v(1.5, .5, 1.1), v(.7, 1.5, .1), v(-.9, 2.5, -.6), v(-2.3, 3.1, -1.4), v(-3.9, 4.9, -1.9)]), ahead = v();
  const eye = v(), look = v();
  view.fit = () => {
    const narrow = camera.aspect < 1.12, need = narrow ? 5.5 : 6.5;
    const far = Math.max(need / 2 / Math.tan(camera.fov * Math.PI / 360) / camera.aspect, narrow ? 10.2 : 9.6);
    look.set(narrow ? -.12 : .2, narrow ? 1.42 : 1.46, 0);
    eye.copy(look).add(v(-.27, .2, .94).normalize().multiplyScalar(far));
    camera.position.copy(eye); camera.lookAt(look); camera.updateMatrixWorld();
    // The page can send its companion to the phone's screen.
    nest.set(narrow ? 1.12 : 1.75, .1, narrow ? 1.98 : 1.95);
    path.updateArcLengths();
    boxes.plane = [new Box3().setFromCenterAndSize(nest.clone().setY(.2), v(1.1, .45, .9))];
    scene.updateMatrixWorld();
    const p = phone.body.localToWorld(v(0, 1.05, .08)).project(camera), edge = phone.body.localToWorld(v(.29, 1.05, .08)).project(camera);
    for (const [name, n] of [['x', p.x * 50 + 50], ['y', 50 - p.y * 50], ['w', (edge.x - p.x) * 100]]) host.style.setProperty('--phone-' + name, n.toFixed(1) + '%');
  };
  // Pictures go to the graphics chip one at a time, before the first full draw.
  view.warm = [...[day, night, phone.glass].map(o => () => studio().initTexture((o.material || o).map)), () => view.frame(0, 0)];
  view.frame = (dt, now) => {
    const still = calm.matches, go = (from, to, speed) => still ? to : Math.abs(to - from) < .002 ? to : from + (to - from) * (1 - Math.exp(-dt * speed));
    const was = on + dusk + lit + lean.x + lean.y;
    on = go(on, state.lamp ? 1 : 0, state.lamp ? 11 : 16);
    dusk = go(dusk, state.lamp || view.night ? 1 : 0, 3.2);
    lit = go(lit, state.chat ? 1 : .0, 9);
    lean.x = still ? 0 : go(lean.x, lean.tx, 4); lean.y = still ? 0 : go(lean.y, lean.ty, 4);
    let busy = was !== on + dusk + lit + lean.x + lean.y;
    if (still) { pull = fly = hop = buzz = mixing = 9; }
    // A filament flickers once before it settles.
    const glow = on * (pull < .3 && state.lamp ? .55 + .45 * Math.sin(pull * 62) ** 2 : 1);
    if (pull < 2.4) { pull += dt; busy = true; }
    const tug = pull < .22 ? Math.sin(pull / .22 * Math.PI) : 0, sway = pull < 2.4 ? Math.exp(-pull * 2.2) * Math.sin(pull * 9) : 0;
    lamp.chain.position.y = -.72 - tug * .13; lamp.chain.rotation.set(sway * .1, 0, .3 + sway * .3);
    lamp.head.rotation.z = -.3 + tug * .045 + sway * .015;
    beam.intensity = glow * 84; lamp.inner.emissiveIntensity = glow * 1.5; halo.material.opacity = glow * .62;
    lamp.bulb.material.color.setRGB(1, mix(.97, .93, glow), mix(.92, .74, glow)).multiplyScalar(mix(mix(.82, .34, dusk), 1, glow));
    night.material.opacity = dusk; night.visible = dusk > 0;
    sun.intensity = mix(3.5, .5, dusk); sun.color.setRGB(mix(1, .42, dusk), mix(.89, .55, dusk), mix(.72, 1, dusk));
    sky.intensity = mix(.5, .2, dusk) + glow * .08; sky.color.setRGB(mix(1, .5, dusk), mix(1, .55, dusk), 1); sky.groundColor.setRGB(mix(.72, .3, dusk) + glow * .5, mix(.55, .2, dusk) + glow * .25, mix(.5, .3, dusk));
    scene.environmentIntensity = mix(.54, .1, dusk) + glow * .07;
    real.linen.emissiveIntensity = mix(.3, 0, dusk);
    for (const k of board.keys) if (k.to || k.down) {
      if (still) k.to = k.down = 0;
      else { k.down = clamp(k.down + (k.to ? dt * 26 : -dt * 11)); if (k.to && (k.hold -= dt) < 0) k.to = 0; busy = true; }
      board.move(k);
    }
    phone.glass.color.setScalar(mix(mix(.86, .6, dusk), 1, lit));
    if (buzz < .5) { buzz += dt; busy = true; }
    phone.body.rotation.z = buzz < .5 ? Math.sin(buzz * 90) * .012 * (1 - buzz * 2) : 0;
    if (fly < 4) { fly += dt; busy = true; solid = fly < 4 ? 1 : 2; }
    if (fly < 2.1) {
      const t = smooth(fly / 2.1) ** 1.15;
      path.getPoint(t, plane.position); path.getPoint(Math.min(1, t + .02), ahead);
      if (t < .97) plane.lookAt(ahead.sub(plane.position).negate().add(plane.position));
      plane.rotateZ(Math.sin(fly * 4.2) * .35 * smooth(fly));
      plane.scale.setScalar(1);
    } else {
      plane.position.copy(nest); plane.rotation.set(.06, .55, .12);
      plane.scale.setScalar(Math.max(.001, pop((fly - 2.8) / .6)));
    }
    if (hop < 1.1) { hop += dt; busy = true; solid = Math.max(solid, 1); }
    ball.position.copy(HOME);
    for (const [from, to, high] of [[0, .3, .9], [.3, .52, .5], [.52, .68, .26], [.68, .79, .12]]) if (hop > from && hop < to) { const t = (hop - from) / (to - from); ball.position.y += 4 * t * (1 - t) * high; }
    if (mixing < 2.6) {
      mixing += dt; busy = true; solid = Math.max(solid, 1);
      const held = smooth(mixing / .2) * smooth((1.2 - mixing) / .25), swing = Math.sin(mixing * 27), settle = mixing > .1 && mixing < 2.5 ? Math.exp(-Math.max(0, mixing - 1) * 2.6) : 0;
      bottle.position.set(SPOT.x + held * .05, held * (.42 + swing * .15), SPOT.z + held * .12);
      bottle.rotation.set(0, .1, held * (-.2 + swing * .07));
      bottle.slosh(settle * Math.sin(mixing * 15) * .34, settle * Math.cos(mixing * 12) * .2);
    }
    camera.position.copy(eye).add(ahead.set(lean.x * .7, -lean.y * .35, 0)); camera.lookAt(look);
    // Shadows are redrawn only when something moved, and only for the light that matters now.
    if (solid) { sun.shadow.needsUpdate = solid > 1 || on < .5; beam.shadow.needsUpdate = solid > 1 || on > .01; solid = 0; }
    return busy;
  };
  redraw();
  scene.updateMatrixWorld();
  const box = (o, grow = .03) => new Box3().setFromObject(o).expandByScalar(grow);
  Object.assign(boxes, {lamp:[box(lamp.head, .05), box(lamp.children[0].children[0]), new Box3(v(1.6, .4, -1.9), v(2.7, 2.3, -.9))], keys:[new Box3().setFromObject(board.children[0]).expandByScalar(.09)], phone:[box(phone)], bottle:[box(bottle)], ball:[new Box3().setFromCenterAndSize(HOME, v(.55, .55, .55))]});
  return view;
}
