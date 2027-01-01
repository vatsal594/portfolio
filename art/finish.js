// Realistic surfaces and the last pass over the picture: weathered materials, bloom, light shafts and color grading.
import { DataTexture, HalfFloatType, LinearFilter, LinearMipmapLinearFilter, MeshStandardMaterial, RepeatWrapping, ShaderMaterial, Vector2, WebGLRenderTarget } from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';

// One small tiling noise texture feeds the stains, grain, bumps, clouds and ripples.
export function noise(size = 256) {
  let seed = 7;
  const dice = () => (seed = seed * 16807 % 2147483647) / 2147483647, data = new Uint8Array(size * size * 4);
  for (let c = 0; c < 3; c++) {
    const sum = new Float32Array(size * size);
    for (let cells = c === 2 ? 64 : 4, weight = .5; cells <= 128; cells *= 2, weight *= .55) {
      const grid = Float32Array.from({length:cells * cells}, dice), step = size / cells;
      for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
        const gx = x / step, gy = y / step, x0 = gx | 0, y0 = gy | 0, x1 = (x0 + 1) % cells, y1 = (y0 + 1) % cells;
        let u = gx - x0, v = gy - y0;
        u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v);
        sum[y * size + x] += weight * ((grid[y0 * cells + x0] * (1 - u) + grid[y0 * cells + x1] * u) * (1 - v) + (grid[y1 * cells + x0] * (1 - u) + grid[y1 * cells + x1] * u) * v);
      }
    }
    let low = 9, high = -9;
    for (const n of sum) { low = Math.min(low, n); high = Math.max(high, n); }
    sum.forEach((n, i) => data[i * 4 + c] = (n - low) / (high - low) * 255);
  }
  for (let i = 3; i < data.length; i += 4) data[i] = 255;
  const map = new DataTexture(data, size, size);
  map.wrapS = map.wrapT = RepeatWrapping;
  map.magFilter = LinearFilter;
  map.minFilter = LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.anisotropy = 4;
  map.needsUpdate = true;
  return map;
}

let shared;
export const grainy = () => shared ||= noise();

// Stains, grain, small bumps, uneven gloss and dark creases near the ground, without any image downloads.
export function weathered(grain, {wear = .5, scale = .6, bump = .02, blocks = 0, run = [1, 1], ground = -.2, rise = 1.2, ...rest}) {
  const material = new MeshStandardMaterial({vertexColors:true, ...rest});
  material.onBeforeCompile = s => {
    Object.assign(s.uniforms, {grain:{value:grain}, look:{value:[wear, scale, bump, blocks]}, base:{value:new Vector2(ground, rise)}, run:{value:new Vector2(...run)}});
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vL, vLn; varying float vH;')
      .replace('#include <project_vertex>', `#include <project_vertex>
        vL = position; vLn = normal; vec4 wp = vec4(transformed, 1.);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vH = (modelMatrix * wp).y;`);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', `#include <common>
        uniform sampler2D grain; uniform float look[4]; uniform vec2 base, run; varying vec3 vL, vLn; varying float vH;`)
      .replace('#include <color_fragment>', `#include <color_fragment>
        vec3 an = abs(vLn); vec2 tuv = an.y > .6 ? vL.xz : an.x > .6 ? vL.zy : vL.xy;
        vec4 g1 = texture2D(grain, tuv * run * look[1]), g2 = texture2D(grain, tuv * run * look[1] * .19);
        float streak = texture2D(grain, vec2(tuv.x * .9, tuv.y * .05)).g * (1. - step(.6, an.y));
        float height = g1.r * .7 + g1.b * .3, joint = 0.;
        if (look[3] > 0.) {
          vec2 b = vec2(tuv.x / .2, tuv.y / .1); b.x += step(1., mod(b.y, 2.)) * .5;
          vec2 e = min(fract(b), 1. - fract(b)) * vec2(.2, .1), w = fwidth(tuv) + .002;
          joint = 1. - min(smoothstep(0., w.x + .004, e.x), smoothstep(0., w.y + .004, e.y));
          float shade = texture2D(grain, floor(b) * .137).r; diffuseColor.rgb *= 1. + (shade - .5) * .26 * look[3]; height -= joint * .3;
        }
        // Diamond knurling around a steel grip that lies along x
        if (look[3] < -1.5) height += abs(sin(atan(vL.x, vL.z) * 34.)) * 2. * (1. - step(.5, an.y)); // Ridges on a coin's edge
        else if (look[3] < 0.) { float a = atan(vL.z, vL.y) * 18., x = vL.x * 62., k = max(abs(sin((a + x) * .5)), abs(sin((a - x) * .5))) * (1. - smoothstep(.46, .5, abs(vL.x))); height += k * 1.6; diffuseColor.rgb *= 1. - .45 * smoothstep(.93, 1., k); }
        diffuseColor.rgb *= 1. + look[0] * ((g1.r + g2.r) * .75 - .78);
        diffuseColor.rgb *= 1. - look[0] * .5 * smoothstep(.5, .9, streak) - joint * .13 * look[3];
        diffuseColor.rgb *= mix(.45, 1., smoothstep(base.x, base.x + base.y, vH));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (g1.g - .5) * .7 * look[0], .06, 1.);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition), r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
          vec2 dh = vec2(dFdx(height), dFdy(height)) * look[2]; normal = normalize(abs(det) * normal - sign(det) * (dh.x * r1 + dh.y * r2)); }`);
  };
  material.customProgramCacheKey = () => 'weathered';
  return material;
}

const quad = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }';
const pass = (uniforms, fragmentShader) => new FullScreenQuad(new ShaderMaterial({uniforms, vertexShader:quad, fragmentShader:'varying vec2 vUv;\n' + fragmentShader, depthTest:false, depthWrite:false, toneMapped:false}));

export function darkroom() {
  const sheet = (samples = 0) => new WebGLRenderTarget(4, 4, {type:HalfFloatType, samples, depthBuffer:samples > 0});
  const film = sheet(4), near = [sheet(), sheet()], far = [sheet(), sheet()], rays = sheet();
  const bright = pass({map:{value:null}}, `uniform sampler2D map; void main() { vec3 c = min(texture2D(map, vUv).rgb, vec3(9.)); float l = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(c * smoothstep(.95, 1.9, l), 1.); }`);
  const blur = pass({map:{value:null}, way:{value:new Vector2()}}, `uniform sampler2D map; uniform vec2 way; void main() {
    gl_FragColor = texture2D(map, vUv) * .227 + (texture2D(map, vUv + way * 1.385) + texture2D(map, vUv - way * 1.385)) * .316 + (texture2D(map, vUv + way * 3.231) + texture2D(map, vUv - way * 3.231)) * .0703; }`);
  // Light shafts: bright sky smeared away from the sun, cut by whatever stands in front of it.
  const shafts = pass({map:{value:null}, sun:{value:new Vector2()}}, `uniform sampler2D map; uniform vec2 sun; void main() { vec2 p = vUv, d = (sun - vUv) / 18.; vec3 c = vec3(0.); float w = 1.;
    for (int i = 0; i < 16; i++) { p += d; c += texture2D(map, p).rgb * w; w *= .93; } gl_FragColor = vec4(c / 11., 1.); }`);
  const print = pass({map:{value:film.texture}, near:{value:near[0].texture}, far:{value:far[0].texture}, rays:{value:rays.texture}, glow:{value:1}, ray:{value:0}, exposure:{value:1}, warm:{value:0}, dark:{value:0}},
    `uniform sampler2D map, near, far, rays; uniform float glow, ray, exposure, warm, dark;
    vec3 curve(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
    void main() {
      vec3 c = texture2D(map, vUv).rgb + (texture2D(near, vUv).rgb * .5 + texture2D(far, vUv).rgb * .75) * glow + texture2D(rays, vUv).rgb * ray;
      c = curve(c * exposure);
      // Grade: warm light with teal shade by day, deeper blue shade at night.
      float l = dot(c, vec3(.2126, .7152, .0722));
      c += mix(vec3(-.012, .004, .022), vec3(.004, .005, .014), dark) * (1. - l) + vec3(.03, .008, -.03) * l * (.5 + warm);
      c = mix(vec3(l), c, mix(1.1, .84, dark));
      vec2 v = vUv - .5; c *= 1. - dot(v, v) * .42;
      c = mix(c * 12.92, 1.055 * pow(max(c, 0.), vec3(1. / 2.4)) - .055, step(.0031308, c));
      gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.99, 78.23))) * 43758.5) - .5) / 255., 1.);
    }`);
  let width = 0, height = 0;
  const run = (engine, p, from, to) => { p.material.uniforms.map.value = from.texture; engine.setRenderTarget(to); p.render(engine); };
  return {film, look:print.material.uniforms, sun:shafts.material.uniforms.sun.value,
    size(w, h) {
      if (w === width && h === height) return;
      [width, height] = [w, h];
      film.setSize(w, h);
      for (const t of [...near, rays]) t.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
      for (const t of far) t.setSize(Math.ceil(w / 10), Math.ceil(h / 10));
    },
    develop(engine, finish) {
      run(engine, bright, film, near[0]);
      if (print.material.uniforms.ray.value > .01) run(engine, shafts, near[0], rays);
      const smear = (pair, from, w, h) => {
        blur.material.uniforms.way.value.set(1 / w, 0); run(engine, blur, from, pair[1]);
        blur.material.uniforms.way.value.set(0, 1 / h); run(engine, blur, pair[1], pair[0]);
      };
      smear(near, near[0], near[0].width, near[0].height);
      smear(far, near[0], far[0].width, far[0].height);
      engine.setRenderTarget(null);
      finish();
      print.render(engine);
    }};
}
