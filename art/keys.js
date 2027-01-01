// Domain keycaps: a few float around the hero, and a neat keyboard of them floats below it.
import { Color, InstancedBufferAttribute, InstancedMesh, MeshStandardMaterial, Object3D, PlaneGeometry } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { calm, CREAM, floor, INK, label, LILAC, MINT, ORANGE, rounded, stage, VIOLET, WHITE, YELLOW } from './kit.js';

const TALL = .56, CELL = 256, COLUMNS = 6;
const LIGHT = new Set([CREAM, WHITE, MINT, LILAC, YELLOW, ORANGE]);

function caps(view, names, colors) {
  const shape = rounded(1, TALL, 1, .13), at = shape.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const k = 1 - .2 * (at.getY(i) / TALL + .5);
    at.setX(i, at.getX(i) * k);
    at.setZ(i, at.getZ(i) * k);
  }
  const rows = Math.ceil(names.length / COLUMNS);
  const sheet = label(COLUMNS * CELL, rows * CELL, pen => names.forEach((name, i) => {
    const x = (i % COLUMNS + .5) * CELL, y = (Math.floor(i / COLUMNS) + .5) * CELL;
    pen.fillStyle = LIGHT.has(colors[i]) ? INK : WHITE;
    if (name === ':)') {
      for (const [a, b, w, h] of [[-62, -52, 26, 48], [36, -52, 26, 48], [-78, 14, 24, 24], [54, 14, 24, 24], [-54, 38, 108, 24]]) pen.fillRect(x + a, y + b, w, h);
      return;
    }
    pen.font = '800 ' + Math.min(104, 400 / name.length) + 'px PlusJakartaSans, Arial';
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.fillText(name, x, y + 4, CELL * .86);
  }));
  sheet.paint();
  const body = new InstancedMesh(shape, new MeshStandardMaterial({roughness:.38}), names.length);
  // The name is on both flat sides, so a key can flip and still be read.
  const face = mergeGeometries([new PlaneGeometry(.74, .74).rotateX(-Math.PI / 2).translate(0, TALL / 2 + .004, 0),
    new PlaneGeometry(.84, .84).rotateX(Math.PI / 2).translate(0, -TALL / 2 - .004, 0)]);
  face.setAttribute('cell', new InstancedBufferAttribute(new Float32Array(names.flatMap((_, i) =>
    [i % COLUMNS / COLUMNS, 1 - (Math.floor(i / COLUMNS) + 1) / rows])), 2));
  const ink = new MeshStandardMaterial({map:sheet.map, transparent:true, roughness:1, envMapIntensity:.35, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2});
  ink.onBeforeCompile = shader => {
    shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute vec2 cell;')
      .replace('#include <uv_vertex>', '#include <uv_vertex>\nvMapUv = uv * vec2(' + (1 / COLUMNS).toFixed(6) + ',' + (1 / rows).toFixed(6) + ') + cell;');
  };
  // Scenes share compiled shaders, so each sheet layout needs its own.
  ink.customProgramCacheKey = () => 'keys-' + rows;
  const text = new InstancedMesh(face, ink, names.length);
  names.forEach((_, i) => body.setColorAt(i, new Color(colors[i])));
  body.castShadow = body.receiveShadow = true;
  body.frustumCulled = text.frustumCulled = false;
  view.scene.add(body, text);
  return {body, text, place(i, matrix) { body.setMatrixAt(i, matrix); text.setMatrixAt(i, matrix); },
    done() { body.instanceMatrix.needsUpdate = text.instanceMatrix.needsUpdate = true; }};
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

// Staggered like a real keyboard. Every key has a home it always floats back to.
const WIDE = [['.com', '.net', '.org', '.in', '.ai', '.io', '.dev', '.app', '.shop'], ['.store', '.online', '.xyz', ':)', '.tech', '.site', '.me', '.cloud']];
const SLIM = [['.com', '.in', '.net', '.org'], ['.ai', ':)', '.io'], ['.dev', '.shop', '.app', '.me']];
const TINT = {'.com':CREAM, '.net':VIOLET, '.org':INK, '.in':YELLOW, '.ai':MINT, '.io':WHITE, '.dev':LILAC, '.app':INK, '.shop':CREAM, '.store':LILAC, '.online':WHITE,
  '.xyz':INK, ':)':INK, '.tech':VIOLET, '.site':MINT, '.me':CREAM, '.cloud':VIOLET};

export function board(host) {
  const rows = innerWidth < 700 ? SLIM : WIDE, names = rows.flat();
  const view = stage(host, {fov:20, shadow:11}), {canvas} = view, unit = 100;
  const set = caps(view, names, names.map(n => n === ':)' && rows === WIDE ? VIOLET : TINT[n]));
  set.body.material.envMapIntensity = .55;
  const back = floor(.24, 60);
  back.rotation.x = 0;
  back.position.z = -.95;
  view.scene.add(back);
  view.sun.position.set(-3, 6, 14);
  const keys = rows.flatMap((row, r) => row.map((_, c) => ({r, c, of:row.length, x:0, y:0, z:0, vx:0, vy:0, vz:0, a:0, b:0, va:0, vb:0, hx:0, hy:0})));
  const mouse = {x:-9999, y:-9999}, roll = () => Math.random() - .5, words = host.parentNode.querySelector('.blurb');
  let size = 1, held = null, clock = 0, began;
  view.fit = () => {
    view.camera.position.z = view.height / unit / 2 / Math.tan(Math.PI / 18);
    // Keep the rows in the free space below the words.
    const most = rows[0].length, free = view.height - words.offsetHeight, pitch = Math.min(view.width * .93 / most, (free + 24) / rows.length);
    size = pitch * .8 / unit;
    for (const k of keys) {
      k.hx = view.width / 2 + (k.c - (k.of - 1) / 2) * pitch;
      k.hy = words.offsetHeight + free / 2 - 14 + (k.r - (rows.length - 1) / 2) * pitch;
    }
  };
  const near = (x, y) => keys.find(k => Math.hypot(k.hx + k.x - x, k.hy + k.y - y) < size * unit * .56);
  const dummy = new Object3D();
  view.frame = (dt, now) => {
    clock = calm.matches ? 0 : now;
    began ??= now;
    let calmed = true;
    keys.forEach((k, i) => {
      const x = k.hx + k.x, y = k.hy + k.y, arrive = calm.matches ? 1 : 1 - Math.exp(-Math.max(0, now - began - i * .045) * 6);
      if (k === held) {
        k.vx = (mouse.x - k.hx - k.x) * 16; k.vy = (mouse.y - k.hy - k.y) * 16;
        k.vz += (1.1 - k.z) * 90 * dt;
      } else {
        const dx = x - mouse.x, dy = y - mouse.y, d = Math.hypot(dx, dy) || 1, reach = size * unit * 1.5;
        const push = !held && d < reach ? (1 - d / reach) ** 2 * 2600 : 0;
        k.vx += (dx / d * push - k.x * 46) * dt;
        k.vy += (dy / d * push - k.y * 46) * dt;
        k.vz -= k.z * 46 * dt;
      }
      // A spring without collisions: cheap, and everything always ends up back in line.
      const drag = Math.exp(-dt * 5.2);
      k.vx *= drag; k.vy *= drag; k.vz *= Math.exp(-dt * 7);
      k.x += k.vx * dt; k.y += k.vy * dt; k.z += k.vz * dt;
      k.va = (k.va - k.a * 40 * dt) * drag; k.vb = (k.vb - k.b * 40 * dt) * drag;
      k.a += k.va * dt; k.b += k.vb * dt;
      if (Math.hypot(k.x, k.y) > 30 || Math.hypot(k.vx, k.vy) > 60) calmed = false;
      const wave = Math.sin(clock * 1.15 - k.c * .55 + k.r * .8), lean = .0011;
      dummy.position.set((k.hx + k.x - view.width / 2) / unit, (view.height / 2 - k.hy - k.y) / unit + wave * .045 - (1 - arrive) * 5, k.z + wave * .07);
      dummy.rotation.set(Math.PI / 2 - .2 + wave * .035 + k.a + k.vy * lean * .5, 0, 0);
      dummy.rotateZ(-.1 + k.b - k.vx * lean * .5);
      dummy.rotateY(k.vx * lean * .18);
      dummy.scale.setScalar(size * 1.06);
      dummy.updateMatrix();
      set.place(i, dummy.matrix);
    });
    set.done();
    host.dataset.moving = !calmed;
    return true;
  };
  const at = e => { const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
  canvas.onpointermove = e => {
    if (e.pointerType !== 'mouse' || calm.matches) return;
    at(e);
    if (!held) canvas.style.cursor = near(mouse.x, mouse.y) ? 'grab' : '';
  };
  canvas.onpointerdown = e => {
    if (calm.matches) return;
    at(e);
    const k = near(mouse.x, mouse.y);
    if (e.pointerType === 'mouse') {
      if (!k) return;
      held = k;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
    } else {
      // A tap flips the key. Touch scrolling stays with the page.
      mouse.x = mouse.y = -9999;
      if (k) { k.vz = 9; k.va = 13; }
    }
  };
  canvas.onpointerup = canvas.onpointercancel = () => {
    if (held) { held.va = roll() * 14; held.vb = roll() * 10; }
    held = null;
    canvas.style.cursor = '';
  };
  canvas.onpointerleave = () => { mouse.x = mouse.y = -9999; };
  view.shake = () => {
    if (calm.matches) return;
    for (const k of keys) {
      k.vx += roll() * 2600; k.vy += roll() * 1500 - 350; k.vz += 3 + Math.random() * 8;
      k.va += roll() * 44; k.vb += roll() * 36;
    }
    view.wake();
  };
  return view;
}
