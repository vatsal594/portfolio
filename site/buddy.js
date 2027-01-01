// The desk computer's face keeps visitors company between the first and last desk.
const style = document.createElement('style');
style.textContent = `
.buddy{position:fixed;z-index:3;right:clamp(12px,2vw,30px);bottom:clamp(12px,2vw,26px)}
.buddy[hidden],.buddy-note[hidden]{display:none}
.buddy-face{display:block;width:84px;padding:7px 7px 14px;border-radius:17px;background:#e9dfcf;box-shadow:inset 0 -4px #cfc2ad,0 8px 22px -6px #1d15394d;position:relative}
.buddy-face::after{content:"";position:absolute;left:12px;bottom:6px;width:7px;height:5px;border-radius:2px;background:#f35b26}
.buddy-face svg{display:block;width:100%;border-radius:10px;background:#2b2a29;fill:#ff894d}
.buddy-note{position:absolute;right:0;bottom:calc(100% + 12px);width:min(250px,calc(100vw - 24px));padding:16px 18px 6px;border-radius:18px 18px 5px 18px;background:var(--panel);border:1px solid var(--edge);box-shadow:0 14px 34px -12px #1d153966;letter-spacing:-.02em}
.buddy-note button{min-height:44px;color:var(--violet);font-size:14px;font-weight:720}
.buddy-note button+button{margin-left:16px;color:var(--soft)}
.buddy-away .goodbye .face{opacity:0}
@media(max-width:660px){.buddy-face{width:66px;padding:6px 6px 12px;border-radius:14px}.buddy-face::after{bottom:5px}}
@media print{.buddy{display:none}}
@media(prefers-reduced-motion:no-preference){
.buddy-gaze{transition:transform .2s ease-out}
.buddy-face:hover{transform:translateY(-3px)}
.buddy .buddy-eyes{animation:blink 6.4s infinite;transform-origin:0 -25px}
.buddy.rally .buddy-eyes{animation:rally 1.1s ease-in-out infinite alternate}
@keyframes rally{from{transform:translateX(-22px)}to{transform:translateX(22px)}}
}`;

const EYES = {
  open: 'M-52-42h18v34h-18zM34-42h18v34H34z',
  wink: 'M-52-42h18v34h-18zM30-24h28v11H30z',
  happy: 'M-63-14v-12h11v-11h18v11h11v12h-11v-11h-18v11zM23-14v-12h11v-11h18v11h11v12H52v-11H34v11z',
  heart: 'M-63-36h11v-8h7v8h4v-8h7v8h11v14h-8v8h-8v8h-8v-8h-8v-8h-8zM23-36h11v-8h7v8h4v-8h7v8h11v14h-8v8h-8v8h-8v-8h-8v-8h-8z'
};
const SMILE = 'M-63 9h12v12h12v10h78V21h12V9h12v16H52v11H40v8h-80v-8h-12V25h-11z';
const SAD = 'M-63 44h12V32h12V22h78v10h12v12h12V28H52V17H40V9h-80v8h-12v11h-11z';
const GRIN = 'M-52 9H52v14H40v14h-80V23h-12z';
const FACES = {
  smile: ['open', SMILE], wink: ['wink', SMILE], happy: ['happy', GRIN],
  sad: ['open', SAD], love: ['heart', SMILE]
};

const mumbai = () => document.querySelector('#clock').textContent;
const PLACES = [
  ['#margin-iq', 'smile', () => 'Drag the price to $12 and watch my face.'],
  ['#campaigns', 'smile', () => 'Open a project to see how it was made.'],
  ['.also', 'smile', () => 'Book a visit, then switch to the doctor’s side.'],
  ['#experience', 'smile', () => 'Open a card. Its picture changes.'],
  ['#about', 'wink', () => 'It’s ' + mumbai() + ' in Mumbai right now.'],
  ['#beyond', 'happy', () => 'Fancy a game? I’ll watch the ball.']
];

export function start() {
  document.head.append(style);
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const buddy = document.createElement('div');
  buddy.className = 'buddy';
  buddy.hidden = true;
  buddy.innerHTML = '<div class="buddy-note" hidden><div role="status"></div><button class="buddy-ask">Ask me something</button><button class="buddy-hide">Hide me</button></div>'
    + '<button class="buddy-face" aria-label="Ask the computer for a tip" aria-expanded="false"><svg viewBox="-97 -68 194 136" aria-hidden="true">'
    + '<g class="buddy-gaze"><path class="buddy-eyes"/></g><path class="buddy-mouth"/></svg></button>';
  document.querySelector('main').after(buddy);
  const face = buddy.querySelector('.buddy-face');
  const note = buddy.querySelector('.buddy-note');
  const gaze = buddy.querySelector('.buddy-gaze');
  const words = note.querySelector('[role=status]');

  let place = null, mood = 0, out = false, gone = false, move;
  const show = name => {
    const [eyes, mouth] = FACES[name];
    buddy.dataset.face = name;
    buddy.querySelector('.buddy-eyes').setAttribute('d', EYES[eyes]);
    buddy.querySelector('.buddy-mouth').setAttribute('d', mouth);
  };
  const price = document.querySelector('#price');
  const rest = () => show(place?.[0] === '#margin-iq' && price.valueAsNumber <= 12 ? 'sad' : place?.[1] || 'smile');
  const react = name => {
    clearTimeout(mood);
    show(name);
    mood = setTimeout(rest, 2200);
  };
  const close = () => {
    note.hidden = true;
    face.setAttribute('aria-expanded', 'false');
  };
  const tip = () => { words.textContent = place ? place[2]() : 'Keep scrolling. I’ll come with you.'; };
  rest();

  // Hop out after the first desk, and travel back into the last one.
  const desks = {hero:true, goodbye:false};
  const screen = document.querySelector('.goodbye');
  function update() {
    const wanted = !gone && !desks.hero && !desks.goodbye;
    if (wanted === out) return;
    out = wanted;
    move?.cancel();
    const settle = () => {
      buddy.hidden = !out;
      document.documentElement.classList.toggle('buddy-away', out);
    };
    if (out) settle(); else close();
    if (calm.matches || gone) return settle();
    const from = buddy.getBoundingClientRect();
    // The face lands on the phone that stands on the last desk.
    const home = screen.querySelector('.talk'), box = home.getBoundingClientRect();
    const at = name => parseFloat(getComputedStyle(home).getPropertyValue('--phone-' + name)) / 100;
    const away = !out && desks.goodbye
      ? 'translate(' + (box.left + box.width*at('x') - from.left - from.width/2) + 'px,'
        + (box.top + box.height*at('y') - from.top - from.height/2) + 'px) scale(' + box.width*at('w')/from.width + ')'
      : 'translateY(140%)';
    move = buddy.animate({transform: out ? [away, 'translateY(-14%)', 'none'] : ['none', away], opacity: out || !desks.goodbye ? 1 : [1, 1, .2]},
      {duration: out ? 520 : 480, easing:'cubic-bezier(.3,.8,.3,1)'});
    move.onfinish = settle;
  }
  const watch = new IntersectionObserver(entries => {
    for (const e of entries) desks[e.target === screen ? 'goodbye' : 'hero'] = e.intersectionRatio > (e.target === screen ? .5 : .25);
    update();
  }, {threshold:[0, .25, .5, .55]});
  watch.observe(document.querySelector('.hero .studio'));
  watch.observe(screen);

  const reading = new IntersectionObserver(entries => {
    const before = place;
    for (const e of entries) {
      const entry = PLACES.find(([selector]) => e.target.matches(selector));
      if (e.isIntersecting) place = entry;
      else if (place === entry) place = null;
    }
    buddy.classList.toggle('rally', place?.[0] === '#beyond');
    clearTimeout(mood);
    rest();
    if (place !== before) close();
  }, {rootMargin:'-45% 0px -54%'});
  for (const [selector] of PLACES) reading.observe(document.querySelector(selector));

  // Small reactions to what the visitor does.
  price.addEventListener('input', rest);
  document.querySelector('.scenario').addEventListener('click', () => react('happy'));
  document.querySelector('.book').addEventListener('click', () => react(document.querySelector('.visit.done:not([hidden])') ? 'love' : 'happy'));
  document.querySelectorAll('details').forEach(card => card.addEventListener('toggle', () => card.open && react('happy')));
  let rally = 0;
  new MutationObserver(([change]) => {
    const now = Number(change.target.dataset.rally);
    if (now > rally) react('happy');
    else if (!change.target.querySelector('.again').hidden) react('sad');
    rally = now;
  }).observe(document.querySelector('.offtime'), {subtree:true, attributeFilter:['data-rally']});
  document.addEventListener('pointermove', e => {
    if (!out || calm.matches || e.pointerType !== 'mouse') return;
    const box = face.getBoundingClientRect();
    gaze.style.transform = 'translate(' + Math.max(-1, (e.clientX - box.left - box.width/2)/500)*20 + 'px,'
      + Math.max(-1, Math.min(1, (e.clientY - box.top)/400))*12 + 'px)';
  }, {passive:true});

  face.onclick = () => {
    if (!note.hidden) return close();
    note.hidden = false;
    face.setAttribute('aria-expanded', 'true');
    tip();
    react('wink');
  };
  buddy.onkeydown = e => {
    if (e.key === 'Escape' && !note.hidden) { close(); face.focus(); }
  };
  note.querySelector('.buddy-ask').onclick = () => {
    close();
    import('./ask.js').then(screen => screen.open(face)).catch(() => {});
  };
  note.querySelector('.buddy-hide').onclick = () => {
    gone = true;
    try { sessionStorage.setItem('studio-buddy', 'off'); } catch {}
    update();
    document.querySelector('.brand').focus({preventScroll:true});
  };
}
