// Domain keycaps: a few float around the hero, and a pile can be thrown about below it.
import { Color, InstancedBufferAttribute, InstancedMesh, MeshStandardMaterial, Object3D, Plane, PlaneGeometry, Raycaster, Vector2, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Body, Box, ContactMaterial, Material, Plane as Ground, PointToPointConstraint, SAPBroadphase, Sphere, Vec3, World } from 'cannon-es';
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
  // The name is on both flat sides, so a key that lands upside down can still be read.
  const face = mergeGeometries([new PlaneGeometry(.74, .74).rotateX(-Math.PI / 2).translate(0, TALL / 2 + .004, 0),
    new PlaneGeometry(.84, .84).rotateX(Math.PI / 2).translate(0, -TALL / 2 - .004, 0)]);
  face.setAttribute('cell', new InstancedBufferAttribute(new Float32Array(names.flatMap((_, i) =>
    [i % COLUMNS / COLUMNS, 1 - (Math.floor(i / COLUMNS) + 1) / rows])), 2));
  const ink = new MeshStandardMaterial({map:sheet.map, transparent:true, roughness:.5, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-2});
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
      // Scrolling drops the keys towards the pile in the next section.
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

const NAMES = ['.com', '.net', '.org', '.in', '.co', '.io', '.ai', '.dev', '.app', '.shop', '.store', '.online', '.xyz', '.tech', '.site', '.me', ':)', '.info',
  '.com', '.asia', '.cloud', '.biz', '.net', '.in', '.blog', '.host', '.org', '.space'];
const COLORS = [CREAM, VIOLET, INK, CREAM, MINT, WHITE, INK, LILAC, CREAM, YELLOW, INK, WHITE, VIOLET, CREAM, MINT, CREAM, INK, LILAC];

export function pile(host) {
  const count = innerWidth < 700 ? 12 : 21, wide = innerWidth >= 700;
  const view = stage(host, {fov:26, shadow:10}), {camera, canvas} = view;
  const names = NAMES.slice(0, count), set = caps(view, names, names.map((_, i) => COLORS[i % COLORS.length]));
  view.scene.add(floor(.3));
  view.sun.position.set(-4, 12, 3);

  const world = new World({gravity:new Vec3(0, -22, 0), allowSleep:true});
  world.broadphase = new SAPBroadphase(world);
  world.solver.iterations = 6;
  const felt = new Material('felt');
  world.defaultContactMaterial = new ContactMaterial(felt, felt, {friction:.32, restitution:.28});
  const wall = turn => { const b = new Body({mass:0, shape:new Ground()}); b.quaternion.setFromEuler(...turn); world.addBody(b); return b; };
  wall([-Math.PI / 2, 0, 0]);
  const left = wall([0, Math.PI / 2, 0]), right = wall([0, -Math.PI / 2, 0]), back = wall([0, 0, 0]), front = wall([0, Math.PI, 0]);
  const size = wide ? 1.4 : 1.24;
  const bodies = names.map(() => {
    const body = new Body({mass:1, shape:new Box(new Vec3(.46 * size, TALL / 2 * size, .46 * size)), linearDamping:.12, angularDamping:.24,
      sleepSpeedLimit:.35, sleepTimeLimit:.5});
    world.addBody(body);
    return body;
  });
  const finger = new Body({mass:0, type:Body.KINEMATIC, shape:new Sphere(.62), position:new Vec3(0, -50, 0)});
  world.addBody(finger);
  const anchor = new Body({mass:0, type:Body.KINEMATIC, position:new Vec3(0, -50, 0), collisionResponse:false});
  world.addBody(anchor);

  const ray = new Raycaster(), spot = new Vector2(), hit = new Vector3(), level = new Plane(new Vector3(0, 1, 0), -.5);
  const cast = (x, y) => { ray.setFromCamera(spot.set(x, y), camera); return ray.ray.intersectPlane(level, hit); };
  let room = {w:8, near:3, far:-4};
  view.fit = () => {
    const across = wide ? 17.5 : 8.4;
    const far = across / 2 / Math.tan(camera.fov * Math.PI / 360) / camera.aspect;
    camera.position.set(0, far * .9, far * .44);
    camera.lookAt(0, 0, 0);
    camera.updateMatrixWorld();
    cast(1, -.94);
    const near = hit.z, edge = hit.x;
    cast(1, wide ? -.02 : .02);
    room = {w:edge - .1, near:near - .1, far:hit.z};
    left.position.x = -room.w;
    right.position.x = room.w;
    back.position.z = room.far;
    front.position.z = room.near;
    for (const b of bodies) b.wakeUp();
    still = 0;
  };

  // A light pull towards lying flat, so most names end up readable.
  const up = new Vec3(), top = new Vec3(0, 1, 0), pull = new Vec3();
  world.addEventListener('preStep', () => {
    for (const b of bodies) {
      if (b.sleepState === Body.SLEEPING || b === held || b.position.y > 2.6) continue;
      b.quaternion.vmult(top, up);
      up.cross(top, pull);
      const side = up.y < -.35 ? -1 : 1;
      if (Math.abs(up.y) < .985) b.torque.vadd(pull.scale(side * 7, pull), b.torque);
    }
  });
  const roll = () => Math.random() - .5;
  function drop() {
    bodies.forEach((b, i) => {
      b.position.set(roll() * room.w * 1.7, 7 + i * .62, room.far + 1 + Math.random() * (room.near - room.far - 2));
      b.velocity.set(roll() * 3, -3, roll() * 3);
      b.angularVelocity.set(roll() * 5, roll() * 5, roll() * 5);
      b.quaternion.setFromEuler(roll() * .7, roll() * 1.3, roll() * .7);
      b.wakeUp();
    });
  }
  function shake() {
    for (const b of bodies) {
      b.wakeUp();
      b.velocity.set(roll() * 11 - b.position.x * .35, 9 + Math.random() * 7, roll() * 8 - b.position.z * .5);
      b.angularVelocity.set(roll() * 14, roll() * 14, roll() * 14);
    }
    settle();
    still = 0;
    view.wake();
  }
  const dummy = new Object3D();
  function settle() {
    if (!calm.matches) return;
    for (let i = 0; i < 260; i++) world.step(1 / 60);
  }
  let started = false, still = 0, held, grip, last = {x:0, z:0}, moved = 0;
  view.frame = dt => {
    if (!started) { started = true; drop(); settle(); }
    if (!calm.matches) world.step(1 / 60, dt, 2);
    bodies.forEach((b, i) => {
      if (b.position.y < -3 || Math.abs(b.position.x) > room.w + 4) { b.position.set(0, 6, 0); b.velocity.setZero(); }
      dummy.position.copy(b.position);
      dummy.quaternion.copy(b.quaternion);
      dummy.scale.setScalar(size);
      dummy.updateMatrix();
      set.place(i, dummy.matrix);
    });
    set.done();
    finger.velocity.scale(.6, finger.velocity);
    // Leaning keys can tremble for a long time. Rest them once nobody has touched the pile for a while.
    still += dt;
    if (still > 5) for (const b of bodies) if (b.velocity.length() < 1) b.sleep();
    const awake = bodies.some(b => b.sleepState !== Body.SLEEPING);
    host.dataset.moving = awake && !calm.matches;
    return awake || held || performance.now() - moved < 300;
  };
  function follow(e) {
    const r = canvas.getBoundingClientRect();
    return cast((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
  }
  const under = () => { set.body.computeBoundingSphere(); return ray.intersectObject(set.body)[0]; };
  canvas.onpointermove = e => {
    if (!follow(e)) return;
    moved = performance.now();
    still = 0;
    if (held) {
      anchor.position.set(hit.x, 2.1, hit.z);
      held.wakeUp();
    } else if (e.pointerType === 'mouse' && !calm.matches) {
      finger.velocity.set(Math.max(-14, Math.min(14, (hit.x - last.x) * 24)), 0, Math.max(-14, Math.min(14, (hit.z - last.z) * 24)));
      finger.position.set(hit.x, .6, hit.z);
      for (const b of bodies) if (b.position.distanceTo(finger.position) < 2) b.wakeUp();
      canvas.style.cursor = under() ? 'grab' : '';
    }
    last = {x:hit.x, z:hit.z};
    view.wake();
  };
  canvas.onpointerdown = e => {
    if (!follow(e) || calm.matches) return;
    const at = under(), b = at && bodies[at.instanceId];
    if (!b) return;
    b.wakeUp();
    still = 0;
    if (e.pointerType !== 'mouse') {
      // A tap flicks the key. Touch scrolling stays with the page.
      b.velocity.set(roll() * 5, 11, roll() * 5 - 1);
      b.angularVelocity.set(roll() * 16, roll() * 8, roll() * 16);
    } else {
      held = b;
      finger.position.y = -50;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = 'grabbing';
      anchor.position.set(hit.x, 1.4, hit.z);
      b.angularDamping = .9;
      grip = new PointToPointConstraint(b, new Vec3(0, .3, 0), anchor, new Vec3(), 90);
      world.addConstraint(grip);
    }
    view.wake();
  };
  const release = () => {
    if (!held) return;
    world.removeConstraint(grip);
    held.angularDamping = .24;
    held = null;
    canvas.style.cursor = '';
  };
  canvas.onpointerup = canvas.onpointercancel = release;
  canvas.onpointerleave = () => { finger.position.y = -50; finger.velocity.setZero(); };
  view.shake = shake;
  return view;
}
