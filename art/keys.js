// Domain keycaps: a few float around the hero, and a neat keyboard of them floats below it.
import { BufferGeometry, CatmullRomCurve3, Color, Float32BufferAttribute, Group, InstancedBufferAttribute, InstancedMesh, MeshDepthMaterial, MeshStandardMaterial, Object3D, PlaneGeometry, TubeGeometry, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { grainy, weathered } from './finish.js';
import { block, calm, clamp, CREAM, floor, INK, label, LILAC, MINT, ORANGE, rounded, stage, toy, tube, VIOLET, WHITE, YELLOW } from './kit.js';

const TALL = .56, CELL = 256, COLUMNS = 6;
const LIGHT = new Set([CREAM, WHITE, MINT, LILAC, YELLOW, ORANGE]);

// With widths, the keys are keyboard keys: wide ones grow in the middle, so corners and letters keep their shape.
function caps(view, names, colors, widths) {
  const shape = widths ? rounded(1, TALL, 1, .1, 3) : rounded(1, TALL, 1, .13), taper = widths ? .17 : .2, ratio = widths ? 1.7 : 1, fine = widths ? .75 : 1, at = shape.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const k = 1 - taper * (at.getY(i) / TALL + .5);
    at.setX(i, at.getX(i) * k);
    at.setZ(i, at.getZ(i) * k);
  }
  const rows = Math.ceil(names.length / COLUMNS);
  const sheet = label(Math.round(COLUMNS * CELL * ratio * fine), rows * CELL * fine, pen => names.forEach((name, i) => {
    pen.setTransform(fine, 0, 0, fine, 0, 0);
    const x = (i % COLUMNS + .5) * CELL * ratio, y = (Math.floor(i / COLUMNS) + .5) * CELL;
    pen.fillStyle = LIGHT.has(colors[i]) ? INK : WHITE;
    if (name === ':)') {
      for (const [a, b, w, h] of [[-62, -52, 26, 48], [36, -52, 26, 48], [-78, 14, 24, 24], [54, 14, 24, 24], [-54, 38, 108, 24]]) pen.fillRect(x + a, y + b, w, h);
      return;
    }
    pen.font = '800 ' + (widths ? Math.min(90, 412 * (widths[i] > 1.3 ? 2 : widths[i] ** .6) / name.length) : Math.min(104, 400 / name.length)) + 'px PlusJakartaSans, Arial';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText(name, x, y + 4, CELL * (widths ? Math.min(1.6, widths[i] * .96) : .86));
  }));
  sheet.paint();
  const body = new InstancedMesh(shape, new MeshStandardMaterial({roughness:widths ? .46 : .38}), names.length);
  if (widths) widen(body, widths);
  // The name is on both flat sides, so a key can flip and still be read.
  const face = mergeGeometries([new PlaneGeometry(.74 * ratio, .74).rotateX(-Math.PI / 2).translate(0, TALL / 2 + .004, 0),
    new PlaneGeometry(.84 * ratio, .84).rotateX(Math.PI / 2).translate(0, -TALL / 2 - .004, 0)]);
  face.setAttribute('cell', new InstancedBufferAttribute(new Float32Array(names.flatMap((_, i) =>
    [i % COLUMNS / COLUMNS, 1 - (Math.floor(i / COLUMNS) + 1) / rows])), 2));
  const ink = new MeshStandardMaterial({map:sheet.map, transparent:true, roughness:1, envMapIntensity:.35, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2});
  ink.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 cell;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = uv * vec2(' + (1 / COLUMNS).toFixed(6) + ',' + (1 / rows).toFixed(6) + ') + cell;');
  };
  // Scenes share compiled shaders, so each sheet layout needs its own.
  ink.customProgramCacheKey = () => 'keys-' + rows + (widths ? 'w' : '');
  const text = new InstancedMesh(face, ink, names.length);
  names.forEach((_, i) => body.setColorAt(i, new Color(colors[i])));
  body.castShadow = body.receiveShadow = true;
  body.frustumCulled = text.frustumCulled = false;
  (view.deck || view.scene).add(body, text);
  return {body, text, place(i, matrix) { body.setMatrixAt(i, matrix); text.setMatrixAt(i, matrix); },
    done() { body.instanceMatrix.needsUpdate = text.instanceMatrix.needsUpdate = true; }};
}

// Push the two halves of each cap apart, in the picture and in its shadow, and dish the top a little.
const SNUG = .94;
function widen(body, widths) {
  const grow = s => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float more; varying vec3 spot;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nspot = vec3(position.x, normal.y, more); transformed.x += sign(position.x) * more;');
  };
  body.geometry.setAttribute('more', new InstancedBufferAttribute(Float32Array.from(widths, w => (w - 1) / SNUG / 2), 1));
  body.material.onBeforeCompile = s => {
    grow(s);
    s.vertexShader = s.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      if (normal.y > .5) objectNormal.x -= sign(position.x) * .17 * smoothstep(.2, .4, abs(position.x));`);
  };
  body.material.customProgramCacheKey = () => 'keycap';
  body.customDepthMaterial = new MeshDepthMaterial();
  body.customDepthMaterial.onBeforeCompile = grow;
  body.customDepthMaterial.customProgramCacheKey = () => 'keycap-shade';
}

// Hero: fractions of the hero box, scale, tilt and distance from the page.
const SPOTS = [
  ['.com', ORANGE, .475, .17, 1.0, [.95, .35, .25], 1], ['.in', VIOLET, .955, .40, .95, [1.0, -.5, -.3], .8],
  [':)', INK, .462, .845, .82, [.85, .3, -.25], 1.3], ['.net', MINT, .725, .085, .68, [1.1, -.2, .3], .5],
  ['.org', YELLOW, .925, .845, .78, [.9, -.4, .28], 1.1], ['.io', LILAC, .028, .62, .8, [1, .5, .3], .9]
];
export function floaters(host) {
  const view = stage(host, {fov:20});
  const set = caps(view, SPOTS.map(s => s[0]), SPOTS.map(s => s[1]));
  const dummy = new Object3D(), mouse = {x:0, y:0, px:-9999, py:-9999}, ease = {x:0, y:0};
  const push = SPOTS.map(() => ({x:0, y:0, spin:0}));
  const unit = 92;
  const PHONE = {0:[.87, .255], 3:[.09, .625]};
  let born, box;
  view.fit = () => {
    view.camera.position.z = view.height / unit / 2 / Math.tan(Math.PI / 18);
    box = host.getBoundingClientRect();
    box = {left:box.left, top:box.top + scrollY};
  };
  if (!calm.matches) addEventListener('pointermove', e => {
    if (!box || e.pointerType !== 'mouse') return;
    mouse.x = e.clientX / innerWidth - .5;
    mouse.y = e.clientY / innerHeight - .5;
    mouse.px = e.clientX - box.left;
    mouse.py = e.clientY + scrollY - box.top;
  }, {passive:true});
  view.frame = (dt, now) => {
    born ??= now;
    ease.x += (mouse.x - ease.x) * Math.min(1, dt * 4);
    ease.y += (mouse.y - ease.y) * Math.min(1, dt * 4);
    SPOTS.forEach(([, , fx, fy, scale, tilt, depth], i) => {
      const small = view.width < 900;
      const age = calm.matches ? 9 : now - born - i * .11, enter = age < 0 ? 0 : 1 - Math.exp(-age * 5) * Math.cos(age * 9);
      const [sx, sy] = small && PHONE[i] || [fx, fy];
      const x = sx * view.width, y = sy * view.height, p = push[i];
      const dx = x - mouse.px, dy = y - mouse.py, near = Math.hypot(dx, dy);
      const force = near < 150 ? (1 - near / 150) * 70 : 0;
      p.x += ((near ? dx / near : 0) * force - p.x) * Math.min(1, dt * 7);
      p.y += ((near ? dy / near : 0) * force - p.y) * Math.min(1, dt * 7);
      p.spin += (force / 45 - p.spin) * Math.min(1, dt * 5);
      // Scrolling drops the keys towards the keyboard in the next section.
      const fall = calm.matches ? 0 : Math.max(0, scrollY) * .34 * depth;
      const bob = calm.matches ? 0 : Math.sin(now * .9 + i * 1.7);
      dummy.position.set((x + p.x - view.width / 2 - ease.x * 46 * depth) / unit, (view.height / 2 - y - p.y - fall + bob * 8 + ease.y * 30 * depth) / unit, 0);
      dummy.rotation.set(tilt[0] + bob * .09 - ease.y * .5 + fall * .004, tilt[1] + ease.x * .8 + p.spin, tilt[2] + Math.cos(now * .7 + i) * .07 + fall * .003);
      dummy.scale.setScalar(Math.max(.001, scale * enter * (small ? .58 : 1) * (small && !PHONE[i] ? 0 : 1)));
      dummy.updateMatrix();
      set.place(i, dummy.matrix);
    });
    set.done();
    return true;
  };
  return view;
}

// A real keyboard: each row is as wide as the others, and wider keys at the ends stagger it. [name, color, width]
const WIDE = [
  [['.in', YELLOW], ['.net'], ['.org'], ['.ai', MINT], ['.io'], ['.dev'], ['.app'], ['.co', LILAC], ['.xyz'], ['.me'], ['.store', VIOLET, 2]],
  [['.online', VIOLET, 1.5], ['.shop'], ['.tech'], ['.site', LILAC], ['.info'], ['.biz'], ['.blog', MINT], ['.pro'], ['.live'], ['.club'], ['.cloud', VIOLET, 1.5]],
  [['.website', VIOLET, 1.75], ['.art'], ['.fun', MINT], ['.host'], ['.news'], ['.link', YELLOW], ['.tv'], ['.so'], ['.wiki'], ['.com', ORANGE, 2.25]],
  [['.uk', VIOLET, 1.25], ['.us', VIOLET, 1.25], ['.agency', VIOLET, 1.25], ['.space', CREAM, 4.5], [':)', YELLOW, 1.25], ['.gg', VIOLET, 1.25], ['.co.in', VIOLET, 1.25]]
];
const SLIM = [
  [['.in', YELLOW], ['.net'], ['.org'], ['.ai', MINT], ['.io']],
  [['.shop', VIOLET, 1.5], ['.dev'], ['.app', LILAC], ['.store', VIOLET, 1.5]],
  [['.online', VIOLET, 1.5], ['.xyz'], ['.me', MINT], ['.com', ORANGE, 1.5]],
  [[':)', YELLOW, 1.25], ['.space', CREAM, 2.5], ['.co', VIOLET, 1.25]]
];

// The case: one outline swept around the keys, from the bottom edge over the rim and down into the well.
function tray(w, d, posts) {
  const line = [[.2, -.34], [.3, -.26], [.33, -.1], [.33, .2], [.3, .27], [.24, .3], [.14, .3], [.09, .28], [.07, .24], [.07, 0]], at = [], index = [], turns = 40, n = line.length;
  for (let i = 0; i < turns; i++) {
    const corner = Math.floor(i / 10), a = (corner + i % 10 / 9) * Math.PI / 2, x = Math.cos(a), z = Math.sin(a);
    const cx = (corner % 3 ? -1 : 1) * (w / 2 - .12), cz = (corner < 2 ? 1 : -1) * (d / 2 - .12);
    line.forEach(([out, y], j) => {
      at.push(cx + x * (out + .12), y, cz + z * (out + .12));
      if (j < n - 1) { const p = i * n + j, q = (i + 1) % turns * n + j; index.push(p, p + 1, q, q, p + 1, q + 1); }
    });
  }
  const rim = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(at, 3));
  rim.setIndex(index);
  rim.computeVertexNormals();
  const mesh = toy([[rim, CREAM], [block(w + .3, .1, d + .3), '#453b63', [0, -.05, 0]],
    ...posts.map(([x, z]) => [rounded(.34, .2, .34, .05, 1), LILAC, [x, .08, z]])], weathered(grainy(), {wear:.1, scale:.5, bump:.004, ground:-99, roughness:.5}));
  mesh.material.envMapIntensity = .6;
  return mesh;
}

// The mouse beside it: a domed shell cut into a palm rest and two buttons, over a dark body that shows in the gaps.
const LONG = 1.32, BROAD = .84, HIGH = .74, BIG = 1.4;
function dome(x, z) {
  const far = Math.min(1, (Math.abs(x / BROAD) ** 2.5 + Math.abs(z / LONG) ** 2.5) ** .4), back = z / LONG;
  return HIGH * Math.sqrt(1 - far ** 3) * (1 + .1 * back - .1 * back * back);
}
function shell(start, turn, dx = 0, dz = 0, drop = 0) {
  const at = [], index = [], rings = 14, steps = Math.round(turn * 12), n = steps + 1;
  for (let i = 0; i <= rings + 1; i++) for (let j = 0; j <= steps; j++) {
    const a = start + turn * j / steps, c = Math.cos(a), s = Math.sin(a), out = i > rings ? .97 : Math.max(.002, Math.sin(i / rings * Math.PI / 2)) * (1 - drop * .5);
    const reach = out / (Math.abs(c / BROAD) ** 2.5 + Math.abs(s / LONG) ** 2.5) ** .4, x = c * reach + dx * (1 - out), z = s * reach + dz * (1 - out);
    at.push(x, i > rings ? -.12 : dome(x, z) - drop, z);
    if (i <= rings && j < steps) { const p = i * n + j; index.push(p, p + 1, p + n, p + n, p + 1, p + n + 1); }
  }
  const part = new BufferGeometry().setAttribute('position', new Float32BufferAttribute(at, 3));
  part.setIndex(index);
  part.computeVertexNormals();
  return part;
}
function pointer(material) {
  const group = new Group(), half = Math.PI / 2, gap = .045, wheel = -.74;
  const cord = new CatmullRomCurve3([[0, .06, -1.25], [-.01, .02, -1.55], [-.16, -.04, -1.86], [-.55, -.1, -1.9], [-.95, -.14, -1.56], [-1.45, -.16, -1.2]].map(p => new Vector3(...p)));
  const body = toy([[shell(0, half * 2, 0, gap), CREAM], [shell(0, half * 4, 0, 0, .12), '#453b63'],
    [rounded(.27, .2, .62, .09, 2), '#453b63', [0, dome(0, wheel) - .07, wheel], [-.3, 0, 0]], [tube(.21, .15).rotateZ(half), ORANGE, [0, dome(0, wheel) - .06, wheel]],
    ...Array.from({length:12}, (_, i) => [block(.16, .03, .03), '#b93f14', [0, dome(0, wheel) - .06 + Math.sin(i * Math.PI / 6) * .21, wheel + Math.cos(i * Math.PI / 6) * .21], [-i * Math.PI / 6, 0, 0]]),
    [tube(.075, .26).rotateX(half), '#453b63', [0, .05, -1.34]], [new TubeGeometry(cord, 40, .045, 8), '#453b63']], material);
  const buttons = [-1, 1].map(s => toy([[shell(half * (s + 5) / 2, half, s * gap, -gap), CREAM]], material));
  group.add(body, ...buttons);
  return {group, buttons};
}

export function board(host) {
  const rows = innerWidth < 700 ? SLIM : WIDE, list = rows.flat(), across = rows[0].reduce((sum, [, , w = 1]) => sum + w, 0), unit = 100, TILT = .34, REST = .36;
  const view = stage(host, {fov:20, shadow:9}), {canvas} = view, deck = view.deck = new Group();
  const set = caps(view, list.map(k => k[0]), list.map(k => k[1] || WHITE), list.map(k => k[2] || 1));
  set.body.material.envMapIntensity = .5;
  // Places are in key widths on the board: x to the right, y up from the board, z towards the spacebar.
  const keys = rows.flatMap((row, r) => {
    let left = -across / 2;
    return row.map(([, , w = 1]) => ({hx:(left += w) - w / 2, hz:r - (rows.length - 1) / 2, w, x:0, y:0, z:0, vx:0, vy:0, vz:0, a:0, b:0, va:0, vb:0}));
  });
  const tub = tray(across, rows.length, keys.map(k => [k.hx, k.hz]));
  deck.add(tub);
  // Phones have no room beside the keys, so the mouse is for wider screens.
  const clicker = rows === WIDE && pointer(tub.material), EXTRA = clicker ? 2.75 : 0, mx = across / 2 + .6 + BROAD * BIG, mz = .05, slide = {x:0, z:0}, press = [0, 0];
  if (clicker) deck.add(clicker.group);
  const back = floor(.3, 60);
  back.position.y = -.95;
  deck.add(back);
  view.scene.add(deck);
  view.sun.position.set(-4, 8, 13);
  const mouse = {x:-99, z:-99}, words = host.parentNode.querySelector('.blurb'), from = new Vector3(), ray = new Vector3(), dummy = new Object3D();
  let held = null, began, shaken = -9, side = 1, asked = false, travel = 0, clicked = -9, pressed = 0;
  view.fit = () => {
    view.camera.position.z = view.height / unit / 2 / Math.tan(Math.PI / 18);
    // Keep the case in the free space below the words.
    const top = words.offsetHeight, free = view.height - top, pitch = Math.min(view.width * (clicker ? .945 : .93) / (across + .9 + EXTRA), free / (rows.length + .9), 124);
    deck.scale.setScalar(pitch / unit);
    deck.position.x = -EXTRA / 2 * pitch / unit;
    deck.position.y = (view.height / 2 - top - free / 2 + (view.width < 700 ? 12 : 26)) / unit;
    deck.rotation.x = Math.PI / 2 - TILT;
  };
  view.frame = (dt, now) => {
    began ??= now;
    view.time = now;
    if (asked) { shaken = now; asked = false; side = -side; }
    let calmed = true;
    const spring = Math.exp(-dt * 9), turn = Math.exp(-dt * 7.5);
    keys.forEach((k, i) => {
      const age = calm.matches ? 9 : Math.max(0, now - began - i * .016), arrive = 1 - Math.exp(-age * 5);
      // A shake is a slow swell that rolls from one end to the other: each key lifts, sways and sinks back.
      const t = (now - shaken - (side * k.hx + across / 2) / across * .6) / 1.45, swell = t > 0 && t < 1 ? Math.sin(t * Math.PI) ** 2 : 0, sway = Math.sin(t * 7 + k.hz * .9);
      let tx = swell * sway * .2, ty = swell * (.8 + .2 * Math.sin(i * 2.4)), tz = swell * Math.cos(t * 6 + i) * .14;
      if (k === held) {
        k.vx = clamp((mouse.x - k.hx - k.x) * 11, -14, 14); k.vz = clamp((mouse.z - k.hz - k.z) * 11, -14, 14);
        ty = .9;
      } else {
        const dx = k.hx + k.x - mouse.x, dz = k.hz + k.z - mouse.z, gap = Math.hypot(Math.max(0, Math.abs(dx) - (k.w - 1) / 2), dz), push = held || gap > 1.5 ? 0 : (1 - gap / 1.5) ** 2;
        // The pointer presses keys down and nudges them aside.
        ty -= push * .2; tx += clamp(dx, -1, 1) * push * .14; tz += clamp(dz, -1, 1) * push * .14;
        k.vx += (tx - k.x) * 42 * dt; k.vz += (tz - k.z) * 42 * dt;
      }
      // Springs without collisions: cheap, and everything always ends up back in line.
      ty += Math.abs(Math.sin(k.a / 2)) * .8;
      k.vy += (ty - k.y) * 60 * dt;
      k.vx *= spring; k.vy *= spring; k.vz *= spring;
      k.x += k.vx * dt; k.y += k.vy * dt; k.z += k.vz * dt;
      k.va = (k.va + (swell * sway * .3 - k.a) * 26 * dt) * turn; k.vb = (k.vb + (swell * Math.cos(t * 6 + i) * .2 / k.w - k.b) * 26 * dt) * turn;
      k.a += k.va * dt; k.b += k.vb * dt;
      if (swell > .02 || Math.hypot(k.x, k.z) > .12 || Math.abs(k.y) > .2 || Math.abs(k.a) > .08) calmed = false;
      const wave = calm.matches ? 0 : Math.sin(now * 1.3 - k.hx * .5 + k.hz * .6);
      dummy.position.set(k.hx + k.x, Math.max(REST - .14, REST + k.y + wave * .03) + (1 - arrive) * 1.6, k.hz + k.z);
      dummy.rotation.set(k.a + clamp(k.vz * .05, -.35, .35), 0, k.b - clamp(k.vx * .05, -.35, .35));
      dummy.scale.setScalar(Math.max(.001, SNUG * arrive));
      dummy.updateMatrix();
      set.place(i, dummy.matrix);
    });
    set.done();
    if (clicker) {
      // It slides a little with the visitor's own pointer, and its button goes down with each click.
      const here = mouse.x > -99 && !calm.matches, ease = Math.min(1, dt * 6), t = (now - shaken) / 1.45, hop = t > 0 && t < 1 ? Math.sin(t * Math.PI) ** 2 : 0;
      slide.x += ((here ? clamp(mouse.x / across, -.6, .6) * .22 : 0) - slide.x) * ease;
      slide.z += ((here ? clamp(mouse.z / 4, -1, 1) * .16 : 0) - slide.z) * ease;
      const age = calm.matches ? 9 : Math.max(0, now - began - .45), arrive = 1 - Math.exp(-age * 5);
      clicker.group.position.set(mx + slide.x, -.2 + hop * .3 + (1 - arrive) * 1.6, mz + slide.z);
      clicker.group.rotation.set(0, -.07 + slide.x * .3, hop * .08);
      clicker.group.scale.setScalar(Math.max(.001, arrive * BIG));
      clicker.buttons.forEach((button, i) => {
        press[i] += ((i === pressed && now - clicked < .18 ? 1 : 0) - press[i]) * Math.min(1, dt * 26);
        button.rotation.x = -press[i] * .08;
      });
    }
    host.dataset.moving = !calmed;
    return true;
  };
  // Where the pointer meets the top of the keys.
  const at = e => {
    const r = canvas.getBoundingClientRect();
    from.copy(view.camera.position);
    ray.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2, .5).unproject(view.camera);
    deck.worldToLocal(from);
    deck.worldToLocal(ray).sub(from);
    const far = (REST + .26 - from.y) / ray.y, x = from.x + ray.x * far, z = from.z + ray.z * far;
    travel += Math.hypot(x - mouse.x, z - mouse.z);
    mouse.x = x; mouse.z = z;
  };
  const near = () => keys.find(k => Math.abs(k.hx + k.x - mouse.x) < k.w / 2 && Math.abs(k.hz + k.z - mouse.z) < .5);
  const over = () => clicker && Math.abs(mouse.x - mx) < BROAD * BIG && Math.abs(mouse.z - mz) < LONG * BIG;
  const away = () => { mouse.x = mouse.z = -99; };
  // A full turn that the spring unwinds, so the key rolls over once and lands the right way up.
  const flip = k => { if (Math.abs(k.a) < 1) k.a -= Math.PI * 2; };
  canvas.onpointermove = e => {
    if (!view.width || e.pointerType !== 'mouse' || calm.matches) return;
    at(e);
    if (!held) canvas.style.cursor = over() ? 'pointer' : near() ? 'grab' : '';
  };
  canvas.onpointerdown = e => {
    if (!view.width || calm.matches) return;
    at(e);
    // Clicking the mouse sends a wave through the keys.
    if (over()) { clicked = view.time; pressed = e.button === 2 || mouse.x > mx ? 1 : 0; view.shake(); return; }
    const k = near();
    if (e.pointerType === 'mouse') {
      if (!k) return;
      held = k;
      travel = 0;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    } else {
      // A tap flips the key. Touch scrolling stays with the page.
      away();
      if (k) flip(k);
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => {
    if (held && travel < .1) flip(held);
    held = null;
    canvas.style.cursor = '';
  };
  canvas.onpointerleave = away;
  // The right button belongs to the mouse only while it is over the model.
  canvas.oncontextmenu = e => { if (over()) e.preventDefault(); };
  view.shake = () => {
    if (calm.matches) return;
    asked = true;
    view.wake();
  };
  return view;
}
