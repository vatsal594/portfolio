const root = document.documentElement;
const theme = document.querySelector('.theme');
theme.setAttribute('aria-pressed', root.classList.contains('night'));
function setChromeColor() {
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--sky').trim();
}
setChromeColor();
function switchTheme() {
  const dark = root.classList.toggle('night');
  theme.setAttribute('aria-pressed', dark);
  setChromeColor();
  try { localStorage.setItem('studio-night', dark ? '1' : '0'); } catch {}
}
theme.onclick = () => {
  if (!document.startViewTransition || !motion.matches) return switchTheme();
  const r = theme.getBoundingClientRect();
  const at = ' at '+(r.left+r.width/2)+'px '+(r.top+r.height/2)+'px)';
  document.startViewTransition(switchTheme).ready.then(() => root.animate(
    {clipPath:['circle(0'+at,'circle(150vmax'+at]},
    {duration:650, easing:'ease-in', pseudoElement:'::view-transition-new(root)'})).catch(() => {});
};

const layouts = document.querySelectorAll('.modes button');
layouts.forEach((button, index) => {
  button.onclick = () => {
    document.querySelector('.cards').classList.toggle('list', index === 1);
    layouts.forEach(item => item.setAttribute('aria-pressed', item === button));
  };
});

const price = document.querySelector('#price');
price.oninput = () => {
  const sale = price.valueAsNumber;
  const profit = sale - 12;
  const money = n => '$' + n.toFixed(Number.isInteger(n) ? 0 : 2);
  document.querySelector('#amount').value = money(sale);
  price.setAttribute('aria-valuetext', money(sale));
  document.querySelector('#profit').textContent = money(profit) + ' profit';
  document.querySelector('#margin').textContent = +(100 * profit / sale).toFixed(1) + '% margin';
};
document.querySelector('.scenario').onclick = () => {
  price.value = 20;
  price.oninput();
  price.focus({preventScroll:true});
};
const switchView = document.querySelector('#switch-view');
const internal = document.querySelector('#internal');
const partner = document.querySelector('#partner');
switchView.onclick = () => {
  const preview = partner.hidden;
  switchView.setAttribute('aria-expanded', preview);
  internal.hidden = preview;
  partner.hidden = !preview;
  document.querySelector('#quoted').textContent = document.querySelector('#amount').value;
  switchView.textContent = preview ? 'Back to pricing' : 'Preview partner quote';
};
root.classList.add('ready');

// Without dialog support the full project descriptions stay in the document.
const modal = document.querySelector('dialog');
if (modal.showModal) {
  // Move one calculator between the two layouts to preserve its input and focus order.
  const demo = document.querySelector('.example');
  const live = document.querySelector('.live');
  const slot = document.querySelector('.demo-slot');
  const feature = document.querySelector('.featured');
  live.append(demo);
  feature.classList.add('interactive');
  function placeDemo(inDialog) {
    if (inDialog && demo.parentNode === live) {
      live.style.minHeight = live.offsetHeight + 'px';
      slot.append(demo);
    } else if (!inDialog && demo.parentNode === slot) {
      live.append(demo);
      live.style.minHeight = '';
    }
  }
  const projects = new Map();
  const order = Array.from(document.querySelectorAll('.project'), el=>'#'+el.id);
  const pager = modal.querySelector('.pager');
  function browse(direction) {
    const i = (order.indexOf(location.hash) + direction + order.length) % order.length;
    history.replaceState(history.state,'',order[i]);
    showProject();
    heading.focus({preventScroll:true});
  }
  pager.querySelector('.prev').onclick = () => browse(-1);
  pager.querySelector('.next').onclick = () => browse(1);
  const heading = document.createElement('h2');
  heading.id = 'project-title';
  heading.tabIndex=-1;
  modal.setAttribute('aria-labelledby', heading.id);
  const body = modal.querySelector('.body');
  let trigger;

  function showProject() {
    const project = projects.get(location.hash);
    placeDemo(location.hash === '#margin-iq');
    if (project) {
      heading.textContent = project.title;
      modal.dataset.project = location.hash.slice(1);
      pager.querySelector('span').textContent = (order.indexOf(location.hash)+1)+' / '+order.length;
      body.replaceChildren(heading, project.detail);
      const image = project.detail.querySelector('img[data-src]');
      if (image && !image.hasAttribute('src')) image.src = image.dataset.src;
      if (!modal.open) modal.showModal();
      project.detail.scrollTop = 0;
    } else if (modal.open) {
      modal.close();
      trigger?.focus({preventScroll: true});
      trigger = null;
    }
  }
  const sale = document.querySelector('.sale-art');
  const flyer = document.querySelector('.flyer').cloneNode(true);
  const ticket = document.querySelector('.ticket').cloneNode(true);
  const choices = document.querySelectorAll('.choices button');
  const note = document.querySelector('#campaigns .decision');
  const notes = [note.textContent, 'I coordinated storefront prices, a header countdown and banners across the control panel and helpdesk, then reversed the changes after the sale.'];
  sale.append(flyer);
  choices.forEach((btn,i)=>btn.onclick=()=>{
    choices.forEach(item=>item.setAttribute('aria-pressed',item===btn));
    sale.replaceChildren(i?ticket:flyer);
    note.textContent=notes[i];
  });

  const week=document.querySelector('.week');
  const samples=[[480,20],[620,32],[510,25],[640,32],[960,32],[800,40],[710,36]];
  const days=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
  const bars=week.querySelector('.bars');
  samples.forEach(([visits,count],i)=>{
    const btn=document.createElement('button');
    btn.textContent=days[i];
    btn.style.setProperty('--visits', visits/10+'%');
    btn.onclick=()=>{
      for(const child of bars.children) child.setAttribute('aria-pressed',child===btn);
      week.querySelector('.values').textContent=visits+' visits · '+count+' registrations';
    };
    bars.append(btn);
  });
  bars.children[3].click();

  document.querySelectorAll('.project').forEach(article => {
    const title = article.querySelector('h3').textContent;
    const detail = article.querySelector('.detail');
    detail.remove();
    projects.set('#' + article.id, {title, detail});
    document.querySelectorAll('a[href="#' + article.id + '"]').forEach(link => {
      link.setAttribute('aria-haspopup', 'dialog');
      link.onclick = event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        trigger = link;
        history.pushState({project: true}, '', link.hash);
        showProject();
      };
    });
  });
  function dismiss() {
    if (history.state?.project) history.back();
    else {
      history.replaceState(null, '', '#work');
      showProject();
      document.querySelector('#work').scrollIntoView({behavior:'instant'});
      document.querySelector('.caption a').focus({preventScroll: true});
    }
  }
  modal.querySelector('.close').onclick = dismiss;
  modal.oncancel = event => { event.preventDefault(); dismiss(); };
  modal.onclick = event => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dismiss();
  };
  window.addEventListener('hashchange', showProject);
  showProject();
}

const scene = document.querySelector('.studio');
const picture = scene.querySelector('img');
picture.onerror = () => scene.classList.add('unavailable');
if (picture.complete && !picture.naturalWidth) picture.onerror();
const goodbye = document.querySelector('.goodbye');
goodbye.querySelector('img').onerror = () => goodbye.hidden = true;

// A local clock uses the device time and makes no network request.
const localTime = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
});
function displayTime() {
  const time = localTime.format(new Date());
  const [h,m] = time.split(':').map(Number);
  const clock = document.querySelector('#clock');
  clock.dateTime = time;
  clock.textContent = time;
  document.querySelector('#hour').setAttribute('transform', 'rotate('+(h*30 + m/2)+' 12 12)');
  document.querySelector('#minute').setAttribute('transform', 'rotate('+(m*6)+' 12 12)');
}
displayTime();
setInterval(displayTime, 15000);

const tools = scene.querySelector('.desk-tools');
const start = tools.querySelector('.start-desk');
const orbit = tools.querySelector('.orbit');
const statusLine = tools.querySelector('[role=status]');
const tune = tools.querySelector('.tune');
start.hidden = !(window.DecompressionStream && window.ResizeObserver && window.WebGLRenderingContext);
tune.hidden = !window.AudioContext;
tools.hidden = !modal.showModal && start.hidden && tune.hidden;

const ask = tools.querySelector('.ask-me');
ask.hidden = !modal.showModal;
ask.onclick = () => import('./ask.js').then(screen => screen.open(ask)).catch(() => ask.hidden = true);

// Synthesize a short burst of typing: each key is a noise click, a low thock and a quieter release.
// Returns the last sound to finish.
function typing(audio, begin) {
  const vary = amount => 1+(Math.random()*2-1)*amount;
  const buffer = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i=0; i<samples.length; i++) samples[i]=Math.random()*2-1;
  const hit = (source, output, time, level, length) => {
    const gain = audio.createGain();
    gain.gain.setValueAtTime(.0001,time);
    gain.gain.linearRampToValueAtTime(level,time+.002);
    gain.gain.exponentialRampToValueAtTime(.0001,time+length);
    source.connect(gain).connect(output);
    source.start(time, ...(source.buffer ? [Math.random()*.8] : []));
    source.stop(time+length);
    return source;
  };
  const click = (output, time, pitch, level, length) => {
    const noise = audio.createBufferSource();
    const filter = audio.createBiquadFilter();
    noise.buffer = buffer;
    filter.type = 'bandpass';
    filter.frequency.value = pitch;
    filter.connect(output);
    return hit(noise,filter,time,level,length);
  };
  // A word, a space, a second word after a pause, then Enter.
  const beats = [0,.11,.2,.33,.43,.58,1,1.1,1.21,1.29,1.42,1.52,1.63,1.98];
  let last;
  beats.forEach((beat, i) => {
    const enter = i===beats.length-1;
    const deep = i===5 ? .62 : enter ? .78 : 1;
    const time = begin+beat+Math.random()*.018;
    const level = vary(.2)*(deep<1 ? 1.2 : 1);
    const pan = audio.createStereoPanner();
    pan.pan.value = enter ? .35 : deep<1 ? 0 : Math.random()*.6-.3;
    pan.connect(audio.destination);
    const thock = audio.createOscillator();
    const pitch = 210*deep*vary(.08);
    thock.frequency.setValueAtTime(pitch*1.5,time);
    thock.frequency.exponentialRampToValueAtTime(pitch,time+.03);
    hit(thock,pan,time,.26*level,.09/deep);
    click(pan,time,2100*deep*vary(.15),.42*level,.035/deep);
    last = click(pan,time+.075*vary(.15)/deep,3000*deep*vary(.12),.13*level,.025);
  });
  return last;
}
// Play it once on request. Never start audio on navigation.
tune.onclick = async () => {
  if (scene.classList.contains('tuning')) return;
  let audio;
  const finish = () => {
    scene.classList.remove('tuning');
    scene.dispatchEvent(new Event('radio'));
    if (audio && audio.state!=='closed') audio.close();
  };
  try {
    audio = new AudioContext();
    scene.classList.add('tuning');
    scene.dispatchEvent(new Event('radio'));
    typing(audio,audio.currentTime+.03).onended = finish;
    await audio.resume();
  } catch {
    finish();
    tune.hidden = true;
    statusLine.textContent = 'Sound unavailable';
  }
};
let session;
function closeDesk(failed=false) {
  const controller = session;
  session = null;
  controller?.abort();
  scene.classList.remove('exploring');
  orbit.hidden = true;
  start.hidden = false;
  start.removeAttribute('aria-busy');
  if (failed) crt.onclick = null;
  statusLine.textContent = failed ? '3D unavailable. The desk links still work.' : '';
  start.focus({preventScroll:true});
}
tools.querySelector('.finish').onclick=()=>closeDesk();
start.onclick=async()=>{
  if(session) return;
  const controller = session = new AbortController();
  start.setAttribute('aria-busy','true');
  statusLine.textContent = 'Loading desk…';
  const timer = setTimeout(()=>closeDesk(true),12000);
  try {
    const viewer = await import('./orbit.js');
    if (session!==controller) return;
    await viewer.start(scene, closeDesk, controller.signal);
    if (session!==controller) return;
    scene.classList.add('exploring');
    start.hidden=true;
    orbit.hidden=false;
    statusLine.textContent='Drag to rotate · Tap an object';
    orbit.querySelector('button').focus({preventScroll:true});
  } catch {
    if (session===controller) closeDesk(true);
  } finally {
    clearTimeout(timer);
  }
};

// Without 3D the computer stays a plain link to Work.
const crt = scene.querySelector('.crt');
if (!start.hidden) crt.onclick = e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  scene.dataset.show = '';
  start.click();
};

const menu = document.querySelector('.menu');
const header = document.querySelector('header');
function openMenu(open) {
  header.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.querySelector('path').setAttribute('d', open ? 'M5 5l14 14M5 19 19 5' : 'M3 8h18M3 16h18');
  if(open) header.querySelector('#sections a').focus({preventScroll:true});
}
menu.onclick = () => openMenu(!header.classList.contains('open'));
document.addEventListener('click', e => {
  if (header.classList.contains('open') && !menu.contains(e.target)) openMenu(false);
});
document.addEventListener('keydown', e => {
  if (e.key==='Escape' && header.classList.contains('open')) {
    openMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', e => {
  if (!header.contains(e.target) && header.classList.contains('open')) openMenu(false);
});

const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const gaze = scene.querySelector('.look');
scene.addEventListener('pointermove', e => {
  if (!motion.matches || e.pointerType!=='mouse' || session) return;
  const rect = scene.getBoundingClientRect();
  gaze.style.transform = 'translate('+((e.clientX-rect.left)/rect.width-.42)*25+'px,'+
                        ((e.clientY-rect.top)/rect.height-.43)*16+'px)';
});
scene.addEventListener('pointerleave', ()=>gaze.style.transform='');
if (motion.matches && matchMedia('(hover:hover)').matches) import('./pointer.js');

const play = document.querySelector('.play');
play.hidden = !(window.WebGLRenderingContext && window.ResizeObserver);
play.onclick = async () => {
  play.disabled = true;
  try { (await import('./play.js')).open(play); }
  catch { play.textContent = 'The game couldn’t load'; }
};

// One sample MediCare booking: the patient picks a time, the doctor completes the visit.
const booking = document.querySelector('.booking');
const times = booking.querySelector('.times');
const visit = booking.querySelector('.visit');
const book = booking.querySelector('.book');
const steps = [
  ['Choose a time for tomorrow', 'Book appointment'],
  ['Now you’re the doctor. A new booking arrived.', 'Mark as completed', 'Booked'],
  ['Visit completed. The patient sees this too.', 'Start again', 'Completed']
];
let step = 0;
times.onclick = e => {
  const chosen = e.target.closest('button');
  if (chosen) for (const time of times.children) time.setAttribute('aria-pressed', time === chosen);
};
book.onclick = () => {
  step = (step + 1) % steps.length;
  const [message, action, state] = steps[step];
  booking.querySelector('.side').textContent = message;
  book.textContent = action;
  times.hidden = step > 0;
  visit.hidden = !step;
  visit.classList.toggle('done', step === 2);
  visit.querySelector('em').textContent = state;
  visit.querySelector('span').textContent = times.querySelector('[aria-pressed=true]').textContent;
};

// Mark the section being read. Sections outside the menu clear the mark.
const places = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    const link = header.querySelector('#sections a[href="#' + target.id + '"]');
    if (isIntersecting) link?.setAttribute('aria-current', 'location');
    else link?.removeAttribute('aria-current');
  }
}, {rootMargin:'-40% 0px -59%'});
document.querySelectorAll('main > section[id]').forEach(section => places.observe(section));

// The face follows visitors once they leave the desk. It loads only when needed.
const leave = new IntersectionObserver(desks => {
  if (desks.at(-1).intersectionRatio > .25) return;
  leave.disconnect();
  try { if (sessionStorage.getItem('studio-buddy') === 'off') return; } catch {}
  import('./buddy.js').then(buddy => buddy.start()).catch(() => {});
}, {threshold:[0, .25]});
leave.observe(scene);

// The 3D scenes come from three.js and wait until the page itself has finished loading.
const capable = window.WebGL2RenderingContext && window.ResizeObserver && !navigator.connection?.saveData;
const road = document.querySelector('.road');
road.classList.toggle('pinned', Boolean(capable && motion.matches));
function goFlat() {
  road.classList.remove('pinned');
  root.classList.add('flat');
}
if (!capable) goFlat();
function loadWorld() {
  if (capable) setTimeout(() => import('./world.js').then(world => world.start()).catch(goFlat), 300);
}
if (document.readyState === 'complete') loadWorld();
else addEventListener('load', loadWorld, {once:true});

// Words of the statement light up as it is read.
const statement = document.querySelector('.statement');
if (motion.matches && window.CSS?.supports('animation-timeline: view()')) {
  const words = statement.textContent.split(' ');
  statement.replaceChildren(...words.flatMap((word, i) => {
    const span = document.createElement('span');
    span.textContent = word;
    span.style.setProperty('--at', (18 + i / words.length * 34).toFixed(1) + '%');
    return [span, ' '];
  }));
}
