// The net on the court: posts, a taped cable that sags, knotted mesh and its shadow, seen from a camera that leans over.
import { BufferAttribute, DoubleSide, LatheGeometry, Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, ShaderMaterial, TorusGeometry, Vector2, Group } from 'three';
import { calm, label, ORANGE, rounded, stage, toy, tube } from './kit.js';
import { grainy, weathered } from './finish.js';

// Sizes are in net heights as seen on screen. x runs along the net, z stands up from the court.
const TALL = 1.35, SAG = .13, POST = .058, STEPS = 72, ROWS = 8, RING = 12;
const top = t => TALL * (1 - SAG * (1 - Math.abs(t) ** 1.7));

// Cords are computed per pixel from their true width, so small mesh fades to an even tone instead of moire.
// The shadow uses the same drawing, softer the higher the cord hangs.
const cords = shadow => new ShaderMaterial({
  transparent:true, depthWrite:false, side:DoubleSide,
  uniforms:{cells:{value:new Vector2(10, 10)}, span:{value:3}},
  vertexShader:'attribute vec2 at; varying vec2 vP; void main() { vP = at; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
  fragmentShader:`uniform vec2 cells; uniform float span; varying vec2 vP;
    float band(float d, float a, float w) { return clamp((min(d + w * .5, a) - max(d - w * .5, -a)) / w, 0., 1.); }
    float cord(float x, float w) { return mix(band(fract(x + .5) - .5, .075, w), .15, smoothstep(.6, 1.1, w)); }
    void main() {
      float x = abs(vP.x), y = vP.y, end = span - .13;
      vec2 w = fwidth(vP)${shadow ? ' + vec2(.012 + .055 * y)' : ''}, c = vP * cells, cw = w * cells;
      float up = cord(c.x, cw.x), across = cord(c.y, cw.y), net = max(up, across);
      vec2 k = abs(fract(c + .5) - .5); float far = max(cw.x, cw.y);
      net = max(net, (1. - smoothstep(.13, .13 + far, length(k))) * (1. - smoothstep(.3, .8, far)));
      net = max(net, band(y - .035, .018, w.y)) * step(.018, y);
      net = max(net * band(x, end, w.x), band(x - end, .022, w.x) * step(.01, y));
      // Short laces tie the side hem to the post.
      net = max(net, band(fract(y * 5. + .5) - .5, .07, w.y * 5.) * step(end, x) * step(x, span) * step(.06, y) * step(y, .95));
      ${shadow ? `net = max(net * .8 * (1. - smoothstep(.9, .96, y)), band(y - .95, .055, w.y) * band(x, span, w.x));
      net = max(net, max(band(x - span, ${POST}, w.x), band(x, .035, w.x)) * band(y, 1.01, w.y));
      gl_FragColor = vec4(.09, .06, .27, net * .42);`
      : `float lit = smoothstep(.0, .07, fract(c.y + .5) - .5) * across;
      gl_FragColor = vec4(mix(vec3(.085, .075, .14), vec3(.36, .33, .46), lit * .6), net * .94);`}
    }`
});

export function net(host) {
  const view = stage(host, {fov:20}), {scene, camera, sun, sky} = view, grain = grainy(), rig = new Group(), court = host.closest('.offtime');
  const far = {ground:-9, rise:1};
  const steel = weathered(grain, {wear:.12, scale:1.5, bump:.003, metalness:1, roughness:.36, ...far}), matte = weathered(grain, {wear:.25, scale:2, bump:.006, roughness:.55, ...far});
  const sheet = () => { const g = new PlaneGeometry(1, 1, STEPS, ROWS); g.setAttribute('at', new BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; };
  const mesh = new Mesh(sheet(), cords(false)), shade = new Mesh(sheet(), cords(true));
  shade.renderOrder = -1;
  mesh.renderOrder = 1;
  // White vinyl tape with a weave, two rows of stitches and a seam.
  const {map, paint} = label(128, 128, pen => {
    pen.fillStyle = '#fbfaf6'; pen.fillRect(0, 0, 128, 128);
    pen.fillStyle = '#00000009';
    for (let i = 0; i < 128; i += 4) { pen.fillRect(i, 0, 2, 128); pen.fillRect(0, i, 128, 2); }
    pen.fillStyle = '#a19bb5';
    for (const y of [24, 80]) for (let i = 2; i < 128; i += 16) pen.fillRect(i, y, 10, 8);
  });
  map.wrapS = map.wrapT = RepeatWrapping;
  paint();
  const band = new Mesh(new PlaneGeometry(1, 1, STEPS, RING), new MeshStandardMaterial({map, emissive:'#fff', emissiveMap:map, emissiveIntensity:.16, roughness:.7, side:DoubleSide}));
  const ends = [-1, 1].map(s => {
    const g = new Group(), turn = [Math.PI / 2, 0, 0];
    const pole = new LatheGeometry([[POST, 0], [POST, TALL + .03]].map(p => new Vector2(...p)), 28);
    const metal = [[pole, '#c6c8d4', [0, 0, 0], turn]];
    for (let i = 0; i < 4; i++) metal.push([tube(.016, .02, .014, 6), '#f0f1f6', [Math.cos(i * 1.571 + .785) * .098, Math.sin(i * 1.571 + .785) * .098, .034], turn]);
    const trim = [[tube(.125, .025, .115), '#3a3745', [0, 0, .014], turn], [tube(.085, .05, .07), '#3a3745', [0, 0, .045], turn],
      [new LatheGeometry([[0, .045], [.03, .042], [.058, .02], [.066, -.01], [.066, -.05], [POST, -.05]].map(p => new Vector2(...p)).reverse(), 28), '#26242c', [0, 0, TALL + .03], turn],
      [new TorusGeometry(POST + .002, .01, 8, 28), ORANGE, [0, 0, TALL - .32]]];
    if (s > 0) { // The winch that tightens the cable
      trim.push([rounded(.1, .14, .2, .025), '#26242c', [.01, -.09, TALL * .56]]);
      metal.push([tube(.03, .05), '#d9dbe4', [.01, -.18, TALL * .56], [0, 0, 0]], [rounded(.03, .02, .17, .009), '#d9dbe4', [.01, -.205, TALL * .56 + .06]]);
      trim.push([tube(.02, .08), ORANGE, [.01, -.245, TALL * .56 + .13], [0, 0, 0]]);
    }
    g.add(toy(metal, steel), toy(trim, matte));
    return g;
  });
  const drop = top(0), strap = toy([[rounded(.075, .016, drop, .006), '#f7f5ef', [0, -.045, drop / 2]], [rounded(.1, .03, .06, .012), '#c9cbd6', [0, -.055, drop * .3]], [tube(.05, .02), '#c9cbd6', [0, -.03, .01], [Math.PI / 2, 0, 0]]], matte);
  rig.add(shade, mesh, band, strap, ...ends);
  scene.add(rig);
  sun.position.set(-2.6, 5, 11);
  sun.castShadow = false;
  sun.intensity = 2.3;
  sky.intensity = .5;
  scene.environmentIntensity = .9;

  let long = 3, tall = true, unit = 100, waves = [], clock = 0;
  const slant = new Vector2();
  function pose() {
    const push = (x, v) => {
      let y = 0;
      for (const w of waves) { const t = clock - w.at, d = (x - w.x) / (.45 + t * .7); y += w.force * Math.exp(-t * 2.6 - d * d) * Math.sin(t * 15 - Math.abs(x - w.x) * 2.2); }
      return y * (v * (1 - v) * 3.4 + .12 * v) * Math.min(1, Math.abs(x) * 3, (long - Math.abs(x)) * 2);
    };
    const a = mesh.geometry.attributes, b = shade.geometry.attributes, c = band.geometry.attributes;
    for (let i = 0, j = 0; j <= ROWS; j++) for (let k = 0; k <= STEPS; k++, i++) {
      const t = k / STEPS * 2 - 1, x = t * long, v = j / ROWS, z = v * top(t), y = push(x, v);
      a.position.setXYZ(i, x, y, z); a.at.setXY(i, x, v);
      const sx = t * (long + .25), sv = v * 1.12, sz = sv * top(Math.min(1, Math.abs(sx / long)));
      b.position.setXYZ(i, sx + slant.x * sz, push(Math.max(-long, Math.min(long, sx)), v) + slant.y * sz, .004); b.at.setXY(i, sx, sv);
    }
    for (let i = 0, j = 0; j <= RING; j++) for (let k = 0; k <= STEPS; k++, i++) {
      const t = k / STEPS * 2 - 1, x = t * (long - POST * .6), r = j / RING * Math.PI * 2, s = Math.sin(r), o = Math.cos(r);
      c.position.setXYZ(i, x, push(x, 1) - Math.sign(s) * Math.abs(s) ** .6 * .034, top(t) - .065 + Math.sign(o) * Math.abs(o) ** .6 * .075);
      c.uv.setXY(i, x * 2, j / RING * 2);
    }
    for (const g of [a.position, a.at, b.position, b.at, c.position, c.uv]) g.needsUpdate = true;
    band.geometry.computeVertexNormals();
  }
  view.fit = () => {
    const {width:w, height:h} = view, edge = -(w < h ? host.offsetTop : host.offsetLeft);
    tall = w < h;
    const kitchen = Math.min(w, h) / 2, length = Math.max(w, h) / 2;
    unit = Math.min(150, kitchen * .78);
    long = (length - edge * .62) / unit;
    const rows = Math.max(6, Math.round(unit / 12)), across = Math.round(long * rows) / long;
    for (const m of [mesh, shade]) { m.material.uniforms.cells.value.set(across, rows); m.material.uniforms.span.value = long; }
    rig.rotation.z = tall ? Math.PI / 2 : 0;
    slant.set(...(tall ? [-.3, -.5] : [.3, -.5]));
    // The court keeps its exact size on the page; only what stands up leans out, like a photo taken from the side.
    const away = TALL + long * TALL / Math.max(.03, edge * .2 / unit), shift = (away - TALL) / TALL, near = away * .5, far = away * 1.1, k = near / away;
    camera.position.set(tall ? shift : 0, tall ? 0 : -shift, away);
    const [cx, cy] = [camera.position.x, camera.position.y], x = w / 2 / unit, y = h / 2 / unit;
    camera.projectionMatrix.makePerspective((-x - cx) * k, (x - cx) * k, (y - cy) * k, (-y - cy) * k, near, far);
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    for (const [i, e] of ends.entries()) e.position.x = (i * 2 - 1) * long;
    mesh.frustumCulled = shade.frustumCulled = band.frustumCulled = false;
    pose();
  };
  // The net ripples where the pointer passes through it.
  if (!calm.matches) {
    let last = null;
    const feel = e => {
      const r = host.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / unit, dy = (r.top + r.height / 2 - e.clientY) / unit;
      const side = (tall ? -dx : dy) - .45, x = tall ? dy : dx, was = last;
      last = side;
      const hit = e.type === 'pointerdown' ? Math.abs(side) < .6 : e.pointerType === 'mouse' && was !== null && was * side < 0;
      if (!hit || Math.abs(x) > long) return;
      waves = [...waves.slice(-2), {x, at:clock = performance.now() / 1000, force:Math.sign(side - (was ?? 0) || 1) * .16}];
      view.wake();
    };
    court.addEventListener('pointermove', feel, {passive:true});
    court.addEventListener('pointerdown', feel, {passive:true});
  }
  view.frame = (dt, now) => {
    clock = now;
    const moving = waves.length > 0;
    waves = waves.filter(w => now - w.at < 2.2);
    if (moving) pose();
    return moving;
  };
  return view;
}
