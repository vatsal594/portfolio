// On-demand viewer of the same Blender scene used for the hero image.
import { Renderer, Camera, Geometry, Mesh, Program, Raycast, Texture, Vec3 } from 'ogl';
import { projects, paint } from './screen.js';

const vertex = `
attribute vec3 position, normal, color;
uniform mat4 modelViewMatrix, projectionMatrix;
varying vec3 world, N, rgb;
void main(){
  world = position / 2048.;
  N = normal;
  rgb = color;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world,1.);
}`;

const fragment = `
precision highp float;
varying vec3 world, N, rgb;
uniform vec3 cameraPosition;
// horizontal gaze, eyelid opening, radio meter phase (negative when silent)
uniform vec3 expression;
uniform float night;
// project visibility, static amount, static seed
uniform vec3 screen;
uniform sampler2D tScreen;
float spot(vec2 center, vec2 radius) {
  vec2 p=(world.xy-center)/radius;
  return exp(-dot(p,p));
}
void main(){
  if(rgb.r==0.){
    float shade = .43*spot(vec2(.04,.2),vec2(1.8,1.25))
       +.26*spot(vec2(-.22,-2.47),vec2(1.65,.5))
       +.25*spot(vec2(1.74,-2.17),vec2(.38,.46))
       +.35*spot(vec2(2.93,-.26),vec2(.88,.48))
       +.32*spot(vec2(-2.58,-.50),vec2(.64,.57));
    gl_FragColor=vec4(.17,.09,.23,shade);
    return;
  }
  vec3 n=normalize(N);
  vec3 view=normalize(cameraPosition-world);
  vec3 key=normalize(vec3(-.6,-.75,1.));
  float diff=max(dot(n,key),0.);
  float edge=pow(1.-max(dot(n,view),0.),3.);
  float spec=pow(max(0.,dot(n,normalize(key+view))),26.);
  vec3 c=rgb*(.76+.32*diff+.10*n.z)+vec3(.17*spec+.09*edge);
  c *= .79+.21*smoothstep(0.,.34,world.z);
  // Draw the pixel face on the CRT glass in model coordinates.
  if(world.y < -1.196 && world.z>1.1 && abs(world.x)<1.26 && rgb.b<.15){
    vec2 p=vec2(abs(world.x),world.z-2.12);
    c=vec3(.13,.12,.16)+.10*edge+.04*diff;
    float lid=world.x>0. ? expression.y : 1.;
    bool eye=abs(abs(world.x-expression.x)-.39)<.08 && abs(p.y-.22)<.15*lid;
    bool smile=(p.x<.36 && abs(p.y+.35)<.06)
      || (abs(p.x-.42)<.065 && abs(p.y+.27)<.075)
      || (abs(p.x-.53)<.06 && abs(p.y+.16)<.085);
    bool lit=eye||smile;
    if(expression.z>=0.) {
      float bar=floor((world.x+.09)/.18);
      float h=.26+.17*sin(bar*2.2+expression.z);
      lit=abs(bar)<4. && abs(world.x-.18*bar)<.065 && abs(p.y)<h;
    }
    vec3 amber=vec3(1.,.37,.05);
    vec3 face=amber*(lit ? .92 : .1*exp(-dot(p,p)*1.7));
    float ink=texture2D(tScreen,vec2((world.x+1.26)/2.52,(world.z-1.17)/1.9)).r;
    vec3 project=mix(amber,vec3(1.,.66,.34),smoothstep(.7,1.,ink))*ink+amber*.06;
    c+=mix(face,project,expression.z>=0. ? 0. : screen.x);
    float dust=fract(sin(dot(floor(world.xz*24.),vec2(12.99,78.23))+screen.z)*43758.5);
    c+=vec3(1.,.5,.2)*dust*screen.y;
    c*=.96+.04*cos(145.*p.y);
  }
  else {
    // After dark the lamp dims and the screen lights the keyboard.
    vec3 glow=vec3(1.,.42,.14)*spot(vec2(-.1,-2.1),vec2(1.9,1.2))*max(.25,n.z)*.34;
    c=mix(c,c*vec3(.50,.46,.66)+glow,night);
  }
  gl_FragColor=vec4(c,1.);
}`;

async function geometry(gl, signal) {
  const res = await fetch(new URL('desk.bin',import.meta.url), {signal});
  if (!res.ok) throw new Error('Missing geometry');
  const buffer = await new Response(res.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  const n = new DataView(buffer).getUint32(0,true);
  return new Geometry(gl,{
    position:{size:3,type:gl.SHORT,data:new Int16Array(buffer,4,n*3)},
    normal:{size:3,type:gl.BYTE,normalized:true,data:new Int8Array(buffer,4+n*6,n*3)},
    color:{size:3,type:gl.UNSIGNED_BYTE,normalized:true,data:new Uint8Array(buffer,4+n*9,n*3)},
    index:{data:new Uint16Array(buffer,4+n*12)}
  });
}

export async function start(desk, stop, signal) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const renderer = new Renderer({canvas, alpha:true, antialias:true, dpr:Math.min(devicePixelRatio,2), powerPreference:'low-power'});
  const gl = renderer.gl;
  const styles = new Promise((done,fail)=>{
    if (document.querySelector('link[href="extras.css"]')) return done();
    const link=document.createElement('link');
    Object.assign(link,{rel:'stylesheet',href:'extras.css',onload:done,onerror:fail});
    document.head.append(link);
  });
  const data = await geometry(gl,signal);
  const camera = new Camera(gl,{left:-4.4,right:4.4,bottom:-3.432,top:3.432});
  camera.up.set(0,0,1);
  const expression = new Vec3(0,1,-1);
  const night = {value:0};
  const picture = Object.assign(document.createElement('canvas'),{width:512,height:384});
  const texture = new Texture(gl,{image:picture,generateMipmaps:false,minFilter:gl.LINEAR});
  const screen = new Vec3();
  const program = new Program(gl,{vertex,fragment,cullFace:null,uniforms:{expression:{value:expression},night,screen:{value:screen},tScreen:{value:texture}}});
  if (!gl.getProgramParameter(program.program, gl.LINK_STATUS)) throw new Error('Shader unavailable');
  const mesh = new Mesh(gl,{geometry:data,program,frustumCulled:false});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const home = {yaw:.406,pitch:.409,zoom:1,x:.3,y:-.70,z:1.39};
  const origin = [home.x,home.y,home.z];
  let yaw=home.yaw, pitch=home.pitch, zoom=1, frame=0, drag;
  const render=()=>{
    camera.orthographic({zoom});
    const r=16*Math.cos(pitch);
    camera.position.set(origin[0]+r*Math.sin(yaw),origin[1]-r*Math.cos(yaw),origin[2]+16*Math.sin(pitch));
    camera.lookAt(origin);
    expression.x=reduced.matches ? 0 : .18*Math.sin(yaw);
    renderer.render({scene:mesh,camera});
  };
  // Animate only during the one-second sound. No idle render loop.
  let meterFrame=0;
  function meter() {
    cancelAnimationFrame(meterFrame);
    const playing=desk.classList.contains('tuning');
    expression.z=playing ? (reduced.matches ? 0 : (performance.now()%1000)*.025) : -1;
    render();
    if (playing && !reduced.matches) meterFrame=requestAnimationFrame(meter);
  }
  function turn(angle, tilt=pitch, wink=false) {
    cancelAnimationFrame(frame);
    const from=yaw, up=pitch, t0=performance.now();
    function step(t) {
      const k=reduced.matches ? 1 : 1-Math.pow(1-Math.min(1,(t-t0)/380),3);
      yaw=from+(angle-from)*k;
      pitch=up+(tilt-up)*k;
      expression.y=wink && k>.25 && k<.85 ? .2 : 1;
      render();
      if (k<1) frame=requestAnimationFrame(step);
    }
    step(t0);
  }
  // Glide to a close-up. Every value moves together so the shot stays framed.
  function fly(shot, time=900, done) {
    cancelAnimationFrame(frame);
    const from={yaw,pitch,zoom,x:origin[0],y:origin[1],z:origin[2]}, t0=performance.now();
    expression.y=1;
    function step(t) {
      const u=reduced.matches ? 1 : Math.min(1,Math.max(0,(t-t0)/time));
      const k=u<.5 ? 4*u*u*u : 1-Math.pow(2-2*u,3)/2;
      const at=key=>from[key]+(shot[key]-from[key])*k;
      yaw=at('yaw'); pitch=at('pitch'); zoom=at('zoom');
      origin[0]=at('x'); origin[1]=at('y'); origin[2]=at('z');
      render();
      if (u<1) frame=requestAnimationFrame(step); else done?.();
    }
    step(t0);
  }
  // Change the picture through a burst of static, then draw it in. It rests once drawn.
  let project=0, screenFrame=0;
  function display(index) {
    cancelAnimationFrame(screenFrame);
    const on=index>=0, t0=performance.now();
    if (on) project=index;
    function step(t) {
      const age=reduced.matches ? 2000 : Math.max(0,t-t0);
      screen.y=age<220 ? .7*(1-age/220) : 0;
      screen.z=age%97;
      if (age>=90) screen.x=on ? 1 : 0;
      if (on) { const u=Math.min(1,Math.max(0,(age-120)/750)); paint(picture,project,1-Math.pow(1-u,3)); texture.needsUpdate=true; }
      render();
      if (age<900) screenFrame=requestAnimationFrame(step);
    }
    step(t0);
  }
  function resize() {
    renderer.setSize(desk.clientWidth,desk.clientHeight);
    render();
  }
  const observer = new ResizeObserver(resize);
  // Pick the nearest prop, even when a different object is in front after rotating.
  const targets = [
    ['.crt', [-1.56,-1.19,0], [1.56,1.24,3.45]],
    ['.plant', [-3.3,-1.2,0], [-1.76,.28,2.47]],
    ['.radio', [2.1,-.8,0], [3.8,.16,1.42]],
    ['.keys', [-1.75,-3.07,0], [1.31,-1.98,.4]],
    ['.keys', [1.42,-2.55,0], [2.05,-1.8,.38]]
  ].map(([selector,min,max])=>({link:desk.querySelector(selector),min:new Vec3(...min),max:new Vec3(...max)}));
  const ray = new Raycast();
  function pick(e) {
    const rect=canvas.getBoundingClientRect();
    ray.castMouse(camera,[(e.clientX-rect.left)/rect.width*2-1,1-(e.clientY-rect.top)/rect.height*2]);
    let closest=Infinity, link;
    for (const target of targets) {
      const distance=ray.intersectBox(target);
      if(distance && distance<closest) { closest=distance;link=target.link; }
    }
    return link;
  }
  const stops = [
    ['.crt','','',{yaw:.12,pitch:.2,zoom:1.85,x:0,y:-.9,z:2.15}],
    ['.keys','I joined Newfold Digital in 2025 to look after key accounts.','Open experience',{yaw:-.2,pitch:.72,zoom:2,x:-.1,y:-2.4,z:.25}],
    ['.plant','I’m based in Mumbai, with a computer science degree.','Open about',{yaw:-.3,pitch:.3,zoom:2.3,x:-2.5,y:-.5,z:1.15}],
    ['.radio','Tune in and say hello.','Open contact',{yaw:.5,pitch:.28,zoom:2.4,x:2.95,y:-.35,z:.95}]
  ].map(([selector,text,action,shot])=>({link:desk.querySelector(selector),text,action,shot}));
  const guide=document.createElement('div');
  guide.className='guide';
  guide.setAttribute('role','group');
  guide.setAttribute('aria-label','Desk tour');
  const words=document.createElement('p'), next=document.createElement('button'), open=document.createElement('button'), swap=document.createElement('button');
  words.setAttribute('aria-live','polite');
  open.className='open-stop';
  swap.textContent='Next project';
  guide.append(words,swap,next,open);
  let tour=-1;
  function setTour(i, move=true) {
    const showing=tour===0;
    tour=i;
    const stop=stops[i];
    swap.hidden=i!==0;
    words.hidden=open.hidden=!stop;
    words.textContent=stop ? stop.text : '';
    next.textContent=!stop ? 'Take the tour' : i<stops.length-1 ? 'Next stop' : 'End tour';
    if (stop) open.textContent=stop.action;
    if (i===0) { describe(); display(project); }
    else if (showing) display(-1);
    if (!move) return;
    // On a narrow desk, lower the computer so the captions clear its screen.
    const narrow=i===0 && desk.clientWidth<520;
    fly(!stop ? home : narrow ? {...stop.shot,zoom:1.72,z:2.72} : stop.shot);
  }
  function describe() {
    words.textContent=projects[project].text;
    open.textContent='Open project';
  }
  function change() { display((project+1)%projects.length); describe(); }
  swap.addEventListener('click',change,{signal});
  // Keep the computer on whichever project was read last.
  const modal=document.querySelector('dialog');
  function recall() {
    const name=modal.querySelector('h2')?.textContent, i=projects.findIndex(p=>p.name===name);
    if (i<0 || i===project) return;
    project=i;
    if (tour===0) { display(i); describe(); }
  }
  recall();
  next.addEventListener('click',()=>setTour(tour+1<stops.length ? tour+1 : -1),{signal});
  open.addEventListener('click',()=>{
    if (tour===0) {
      modal.addEventListener('close',()=>{ recall(); if (open.isConnected) open.focus({preventScroll:true}); },{once:true,signal});
      document.querySelector('h3 a[href="'+projects[project].id+'"]').click();
      return;
    }
    const {link}=stops[tour]; setTour(-1,false); fly(home); link.click(); },{signal});
  setTour(-1,false);
  const lights=()=>{ night.value=document.documentElement.classList.contains('night')?1:0; };
  const themes=new MutationObserver(()=>{lights();render()});
  themes.observe(document.documentElement,{attributeFilter:['class']});
  lights();
  const status = desk.querySelector('[role=status]');
  const hint = 'Drag to rotate · Tap an object';
  const on = (el,event,fn)=>el.addEventListener(event,fn,{signal});
  on(desk,'radio',meter);
  on(canvas,'webglcontextlost',()=>stop(true));
  on(canvas,'pointerdown',e=>{
    if (!e.isPrimary || e.button!==0) return;
    cancelAnimationFrame(frame);
    if (expression.y!==1) {expression.y=1;render();}
    drag={x:e.clientX,y:e.clientY,yaw,pitch,id:e.pointerId};
    canvas.setPointerCapture(e.pointerId);
  });
  on(canvas,'pointermove',e=>{
    if (!drag && e.pointerType==='mouse') {
      const link=pick(e);
      const label=!link ? hint : link!==stops[0].link ? 'Open '+link.textContent.toLowerCase() : tour===0 ? 'Show next project' : 'Show projects';
      if (status.textContent!==label) status.textContent=label;
      canvas.style.cursor=link?'pointer':'grab';
      return;
    }
    if(drag?.id!==e.pointerId) return;
    if (Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<5 && !drag.moved) return;
    drag.moved=true;
    canvas.style.cursor='grabbing';
    status.textContent='Drag to rotate';
    yaw=drag.yaw-(e.clientX-drag.x)*5/desk.clientWidth;
    if(e.pointerType==='mouse') pitch=Math.max(.12,Math.min(1.15,drag.pitch+(e.clientY-drag.y)*2/desk.clientWidth));
    cancelAnimationFrame(frame);
    frame=requestAnimationFrame(render);
  });
  on(canvas,'pointerup',e=>{
    if(drag?.id!==e.pointerId || drag.moved) return;
    const link=pick(e), stop=stops.find(s=>s.link===link);
    // The computer shows projects. Tapping it again changes the picture.
    if (stop===stops[0]) { if (tour===0) change(); else setTour(0); return; }
    if (stop) fly(stop.shot,520,()=>{link.click();fly(home,700);setTour(-1,false)});
  });
  on(canvas,'pointerleave',()=>{status.textContent=hint});
  on(canvas,'lostpointercapture',()=>{drag=null;canvas.style.cursor='grab';status.textContent=hint});
  function rotate(dir){
    if (tour>=0 || zoom!==1) { setTour(-1,false); fly(home,600); return; }
    if(!dir) turn(yaw+Math.atan2(Math.sin(.406-yaw),Math.cos(.406-yaw)),.409,true);
    else turn(yaw+dir*.68);
  }
  desk.querySelectorAll('[data-turn]').forEach(button=>on(button,'click',()=>rotate(Number(button.dataset.turn))));
  on(desk,'keydown',e=>{
    if(e.key==='Escape') stop(false);
    if(['ArrowLeft','ArrowRight','Home'].includes(e.key)) {
      e.preventDefault();
      rotate(e.key==='Home'?0:e.key==='ArrowLeft'?-1:1);
    }
  });
  signal.throwIfAborted();
  await styles;
  signal.throwIfAborted();
  desk.prepend(canvas,guide);
  observer.observe(desk);
  signal.addEventListener('abort',()=>{
    observer.disconnect();
    themes.disconnect();
    guide.remove();
    cancelAnimationFrame(meterFrame);
    cancelAnimationFrame(screenFrame);
    cancelAnimationFrame(frame);
    canvas.remove();
    data.remove();
    program.remove();
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  },{once:true});
  resize();
  if (desk.classList.contains('tuning')) meter();
  // The Tap me prompt goes straight to the projects.
  if ('show' in desk.dataset) { delete desk.dataset.show; setTour(0); }
  else turn(yaw+.16);
}
