// On-demand table tennis. Every shape is generated here, so there is no model to download.
import { Renderer, Camera, Transform, Mesh, Program, Box, Sphere, Cylinder, Plane } from 'ogl';

const vertex = `
attribute vec3 position, normal; attribute vec2 uv;
uniform mat4 modelViewMatrix, projectionMatrix, modelMatrix; uniform mat3 normalMatrix;
varying vec3 N; varying vec2 vUv;
void main(){ N=normalize(normalMatrix*normal); vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`;
const solid = `
precision highp float; varying vec3 N; uniform vec3 color; uniform float night;
void main(){ vec3 n=normalize(N); if(n.z<0.) n=-n; float d=max(dot(n,normalize(vec3(-.45,.8,.6))),0.);
 vec3 c=color*(.62+.46*d)+.10*pow(1.-max(n.z,0.),3.);
 gl_FragColor=vec4(c*mix(1.,.8,night),1.); }`;
const soft = `
precision highp float; varying vec2 vUv; uniform float strength;
void main(){ gl_FragColor=vec4(.1,.06,.22,strength*smoothstep(.5,.05,length(vUv-.5))); }`;
const rgb = hex => [0,2,4].map(i => parseInt(hex.slice(i,i+2),16)/255);
const clamp = (n,a,b) => Math.max(a,Math.min(b,n));
const END=3, RADIUS=.085, BOUNCE=.7;

export function start(panel, close, signal) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden','true');
  const renderer = new Renderer({canvas, alpha:true, antialias:true, dpr:Math.min(devicePixelRatio,1.25), powerPreference:'low-power'});
  const gl = renderer.gl, scene = new Transform(), camera = new Camera(gl,{fov:36});
  const night = {value:0};
  // Parts of one color share a program, so the game opens without compiling twenty of them.
  const paints={};
  const shape = (geometry,color,parent=scene) => {
    const mesh = new Mesh(gl,{geometry,program:paints[color]??=new Program(gl,{vertex,fragment:solid,uniforms:{color:{value:rgb(color)},night}})});
    mesh.setParent(parent); return mesh;
  };
  const box = (w,h,d,color,x,y,z,parent) => {
    const m=shape(new Box(gl,{width:w,height:h,depth:d}),color,parent); m.position.set(x,y,z); return m;
  };
  box(3.2,.12,5.6,'5c49be',0,-.06,0);
  for (const x of [-1.57,0,1.57]) box(x?.05:.025,.01,5.6,'f7f4ff',x,.004,0);
  for (const z of [-2.77,2.77]) box(3.2,.01,.05,'f7f4ff',0,.004,z);
  for (const x of [-1.3,1.3]) for (const z of [-2.2,2.2]) box(.12,1.1,.12,'242135',x,-.67,z);
  box(3.5,.3,.025,'dcd5ee',0,.16,0); box(3.5,.045,.04,'ffffff',0,.32,0);
  for (const x of [-1.75,1.75]) box(.05,.38,.05,'242135',x,.15,0);

  const disc = new Cylinder(gl,{radiusTop:.34,radiusBottom:.34,height:.06,radialSegments:36});
  const paddle = (color,z) => {
    const group=new Transform(); group.setParent(scene); group.position.set(0,.42,z);
    const face=shape(disc,color,group); face.rotation.x=Math.PI/2;
    box(.11,.34,.07,'e3c9a4',0,-.44,0,group); return group;
  };
  const me=paddle('f35b26',END), rival=paddle('242135',-END);
  const ball=shape(new Sphere(gl,{radius:RADIUS,widthSegments:24}),'fff7e8');
  const shade=(w,h,strength) => {
    const m=new Mesh(gl,{geometry:new Plane(gl,{width:w,height:h}),program:new Program(gl,{vertex,fragment:soft,transparent:true,depthWrite:false,cullFace:null,uniforms:{strength:{value:strength}}})});
    m.rotation.x=-Math.PI/2; m.setParent(scene); return m;
  };
  shade(6.4,9,.3).position.y=-1.22;
  const shadow=shade(.42,.42,.55);

  const score=panel.querySelector('.score'), message=panel.querySelector('[role=status]'), again=panel.querySelector('.again');
  let best=0; try { best=Number(localStorage.getItem('rally-best'))||0; } catch {}
  let rally, shot, aim=0, hand=0, step=1/60, edge, frame=0, last=0, playing=false, visible=true, keys=0;
  const show=()=>{ score.textContent='Rally '+rally+(best?' (best '+best+')':''); panel.dataset.rally=rally; };
  function send(toward, from, to) {
    shot={toward,from,to,t:0,time:Math.max(.78,1.15-rally*.02)};
    if (toward>0) panel.dataset.land=to.toFixed(2);
  }
  function serve() {
    rally=0; playing=true; again.hidden=true; message.textContent='Move to meet the ball'; show();
    send(1,0,(Math.random()-.5)*1.2); shot.t=-.7;
    last=performance.now(); cancelAnimationFrame(frame); frame=requestAnimationFrame(tick);
  }
  function finish() {
    playing=false;
    const record=rally>best;
    if (record) { best=rally; try { localStorage.setItem('rally-best',best); } catch {} }
    show();
    message.textContent=rally ? (record?'New best: ':'You returned ')+rally+(rally===1?' shot':' shots') : 'Missed the serve. Try sliding sooner.';
    again.hidden=false; again.focus({preventScroll:true});
  }
  function place() {
    const p=Math.max(0,shot.t/shot.time), q=p<BOUNCE ? p/BOUNCE : (p-BOUNCE)/(1-BOUNCE);
    const y=p<BOUNCE ? .42+(RADIUS-.42)*q+2.5*q*(1-q) : RADIUS+(.42-RADIUS)*q+1.1*q*(1-q);
    ball.position.set(shot.from+(shot.to-shot.from)*p,Math.max(-1.1,y),shot.toward*END*(2*p-1));
    const over=Math.abs(ball.position.x)<1.6&&Math.abs(ball.position.z)<2.8;
    shadow.visible=over; shadow.position.set(ball.position.x+.05,.012,ball.position.z);
  }
  function draw() {
    me.position.x=hand; me.rotation.z=-hand*.22; rival.rotation.z=rival.position.x*.22;
    renderer.render({scene,camera});
  }
  function tick(now) {
    // Even out small timing differences between frames, so the ball glides.
    step+=(Math.min(.04,(now-last)/1000)-step)*.25; last=now;
    const dt=step;
    if (keys) aim=clamp(aim+keys*dt*3.6,-1.7,1.7);
    hand+=(aim-hand)*Math.min(1,dt*26);
    const goal=shot.toward<0 ? shot.to : 0;
    rival.position.x+=(goal-rival.position.x)*Math.min(1,dt*9);
    shot.t+=dt;
    if (shot.t>=shot.time && !shot.missed) {
      if (shot.toward>0) {
        const offset=shot.to-aim;
        if (Math.abs(offset)<.58) { rally++; show(); send(-1,shot.to,clamp(offset*2.4+(Math.random()-.5)*.8,-1.2,1.2)); }
        else shot.missed=true;
      } else {
        // Each return lands somewhere new, and wider as the rally grows.
        const reach=Math.min(1.25,.7+rally*.06);
        send(1,shot.to,(Math.random()*2-1)*reach);
      }
    }
    place(); draw();
    if (shot.missed && shot.t>shot.time*1.35) return finish();
    if (visible && !document.hidden) frame=requestAnimationFrame(tick); else frame=0;
  }
  function resume() {
    if (!playing || frame || !visible || document.hidden) return;
    last=performance.now(); frame=requestAnimationFrame(tick);
  }
  const on=(el,event,fn)=>el.addEventListener(event,fn,{signal});
  const follow=e=>{ edge??=canvas.getBoundingClientRect(); aim=clamp(((e.clientX-edge.left)/edge.width*2-1)*2.1,-1.7,1.7); if(!playing){ hand=aim; draw(); } };
  on(canvas,'pointermove',follow); on(canvas,'pointerdown',follow);
  on(panel,'keydown',e=>{
    if (e.key==='Escape') close();
    const way={ArrowLeft:-1,ArrowRight:1}[e.key];
    if (way) { e.preventDefault(); keys=way; }
  });
  on(panel,'keyup',e=>{ if (e.key==='ArrowLeft'&&keys<0 || e.key==='ArrowRight'&&keys>0) keys=0; });
  on(panel,'focusout',()=>{keys=0});
  on(again,'click',()=>{ panel.focus({preventScroll:true}); serve(); });
  on(document,'visibilitychange',resume);
  on(canvas,'webglcontextlost',()=>close(true));
  const theme=()=>{ night.value=document.documentElement.classList.contains('night')?1:0; if(shot&&!playing) draw(); };
  const themes=new MutationObserver(theme); themes.observe(document.documentElement,{attributeFilter:['class']});
  const seen=new IntersectionObserver(([e])=>{visible=e.isIntersecting;resume()}); seen.observe(canvas);
  const resize=new ResizeObserver(()=>{
    const w=canvas.parentNode.clientWidth,h=canvas.parentNode.clientHeight,aspect=w/h;
    renderer.setSize(w,h); edge=null;
    // Narrow screens step back so the full table stays in view.
    const back=Math.max(1,1.16/aspect);
    camera.perspective({aspect}); camera.position.set(0,3.1*back,6.9*back); camera.lookAt([0,-.1,.35]);
    if (shot) draw();
  });
  signal.addEventListener('abort',()=>{
    cancelAnimationFrame(frame); themes.disconnect(); seen.disconnect(); resize.disconnect();
    canvas.remove(); gl.getExtension('WEBGL_lose_context')?.loseContext();
  },{once:true});
  panel.querySelector('.court').prepend(canvas);
  theme(); serve(); place(); resize.observe(canvas.parentNode);
}
