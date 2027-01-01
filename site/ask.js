// A close-up of the desk computer. Every answer is written here; nothing is generated or sent anywhere.
const LINKEDIN = 'https://www.linkedin.com/in/vatsalsavanicodes/';
const ANSWERS = [
  ['What do you do?', 'I manage key accounts at Newfold Digital, and I build pricing tools for domain and hosting partners.', 'See my experience', '#experience'],
  ['What have you built?', 'Margin IQ. It cut quoting from 12 minutes to 2, by my estimate. Before that, I converted every price by hand.', 'Open Margin IQ', '#margin-iq'],
  ['Tell me about a problem you solved', 'Exchange rates shifted, and some domains cost us more than we charged for them. I spotted it and worked with two teams to bring them back into profit.', 'Read the story', '#experience'],
  ['What do you do after work?', 'I train at the gym and play pickleball or table tennis. I also try out new ideas with vibe coding.', 'Play table tennis', '#beyond'],
  ['How do I reach you?', 'Send me a message on LinkedIn.', 'Open LinkedIn', LINKEDIN],
  ['Play a famous song', 'Press the glowing key each time. I bet you know this one.']
];
// Traditional tunes that anyone may use. Each one tunes the eight keys to its own scale; a pair is key and length in beats.
const C = [261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];
const SONGS = [
  ['Jingle Bells', C, '3 1 3 1 3 2 3 1 3 1 3 2 3 1 5 1 1 1.5 2 .5 3 3', .27],
  ['Happy Birthday', [...C.slice(0, 6), 466.16, C[7]], '1 .75 1 .25 2 1 1 1 4 1 3 2 1 .75 1 .25 2 1 1 1 5 1 4 2 1 .75 1 .25 8 1 6 1 4 1 3 1 2 1.5 7 .75 7 .25 6 1 4 1 5 1 4 2', .42],
  ['Ode to Joy', C, '3 1 3 1 4 1 5 1 5 1 4 1 3 1 2 1 1 1 1 1 2 1 3 1 3 1.5 2 .5 2 2', .36]
].map(([name, scale, line, beat]) => ({name, scale, beat, notes:line.split(' ').map(Number).reduce((all, n, i) => (i % 2 ? all.at(-1).push(n) : all.push([n - 1]), all), [])}));
const SMILE = 'M-63 9h12v12h12v10h78V21h12V9h12v16H52v11H40v8h-80v-8h-12V25h-11z';
const SING = 'M-16 6h32v32h-32z';

const style = document.createElement('style');
style.textContent = `
dialog.ask{width:min(94vw,760px);padding:clamp(14px,2.4vw,24px);border-radius:34px;background:#e9dfcf;color:#242135;box-shadow:inset 0 -10px #cfc2ad}
.ask .close{z-index:1;top:clamp(22px,3.4vw,38px);right:clamp(22px,3.4vw,38px);background:#ffffff1f;color:#ffb184}
.ask .close:hover{background:#ffffff38}
.ask button:focus-visible,.ask a:focus-visible{outline-color:#5c49be}.ask .tube :focus-visible{outline-color:#fff}
.tube{display:grid;grid-template-columns:auto 1fr;gap:clamp(14px,3vw,30px);align-items:start;min-height:clamp(250px,34vw,300px);padding:clamp(20px,3.6vw,38px);border-radius:22px;color:#ffb184;background:repeating-linear-gradient(#0000 0 3px,#0002 3px 4px),#2b2a29;box-shadow:inset 0 0 50px #000a}
.tube svg{width:clamp(74px,15vw,130px);fill:#ff894d;filter:drop-shadow(0 0 7px #fa681f88)}
.tube h2{font:600 15px/1.4 ui-monospace,Consolas,Menlo,monospace;letter-spacing:0;color:#d9a387;padding-right:44px;min-height:44px}
.reply{font:600 clamp(18px,2.7vw,25px)/1.45 ui-monospace,Consolas,Menlo,monospace;letter-spacing:-.03em;overflow-wrap:break-word}
.reply::after{content:"";display:inline-block;width:.55em;height:1em;margin-left:3px;vertical-align:-.14em;background:#ff894d}
.more{display:inline-flex;align-items:center;min-height:44px;margin-top:8px;font-weight:720;color:#fff;text-decoration:underline;text-underline-offset:5px;text-decoration-color:#ff894d}
.more[hidden],.notes[hidden],.encore[hidden]{display:none}
.encore{display:flex;flex-wrap:wrap;gap:8px;margin-top:14px}
.encore button{min-height:44px;padding:0 16px;border-radius:12px;background:#ffb184;color:#242135;font-weight:750;font-size:15px}
.notes .next{outline:3px solid #242135;outline-offset:2px;background:#ffd27a!important;color:#242135;box-shadow:0 4px #c08a2c!important}
.questions{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.questions button,.notes button{min-height:46px;padding:0 16px;border-radius:12px;background:#fbf6ed;box-shadow:0 4px #c8baa3;font-weight:700;font-size:15px;letter-spacing:-.025em}
.questions button[aria-pressed=true]{background:#f35b26;box-shadow:0 4px #b93f14}
.questions button:active,.notes button:active,.notes .down{transform:translateY(3px);box-shadow:0 1px #c8baa3}
.notes{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-top:14px}
.notes button{padding:0;min-height:62px;background:#59554f;box-shadow:0 4px #36332f;color:#fff}
.notes button:nth-child(3n+1){background:#f35b26;box-shadow:0 4px #b93f14;color:#242135}
.ask small{display:block;margin:16px 0 6px;font-size:13px;color:#5d5444}
.ask .said{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
@media(max-width:560px){dialog.ask{border-radius:26px}.tube{grid-template-columns:1fr;gap:8px;min-height:290px;align-content:start}.tube svg{width:70px}.tube h2{padding:0;min-height:0}.questions{gap:9px 7px}.questions button{font-size:14px;padding:0 12px;min-height:44px}.notes{gap:4px}}
@media(prefers-reduced-motion:no-preference){.reply::after{animation:cursor 1s steps(2,jump-none) infinite}@keyframes cursor{to{opacity:0}}.notes .next{animation:beckon .9s ease-in-out infinite alternate}@keyframes beckon{to{outline-color:#f35b26;outline-offset:5px}}.ask .eyes{transform-origin:0 -25px}}`;

export function open(trigger) {
  if (!style.isConnected) document.head.append(style);
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const box = document.createElement('dialog');
  box.className = 'ask';
  box.setAttribute('aria-labelledby', 'ask-title');
  box.innerHTML = '<button class="close" aria-label="Close"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5"/></svg></button>'
    + '<div class="tube"><svg viewBox="-66 -46 132 94" aria-hidden="true"><path class="eyes" d="M-52-42h18v34h-18zM34-42h18v34H34z"/><path class="mouth"/></svg>'
    + '<div><h2 id="ask-title" tabindex="-1">Ask my computer</h2><p class="reply" aria-hidden="true"></p><p class="said" role="status"></p><a class="more" hidden></a>'
    + '<div class="encore" hidden><button class="sing">Sing it back</button><button class="other">Next song</button></div></div></div>'
    + '<div class="notes" role="group" aria-label="Notes" hidden></div>'
    + '<div class="questions" role="group" aria-label="Questions"></div>'
    + '<small>These answers were written in advance. No AI is replying.</small>';
  const find = selector => box.querySelector(selector);
  const reply = find('.reply'), more = find('.more'), notes = find('.notes'), mouth = find('.mouth'), encore = find('.encore');
  mouth.setAttribute('d', SMILE);

  let timer, audio, rest, singer, song = 0, step = 0;
  function say(text, done) {
    clearInterval(timer);
    find('.said').textContent = text;
    if (calm) { reply.textContent = text; return done?.(); }
    let i = 0;
    reply.textContent = '';
    timer = setInterval(() => {
      reply.textContent = text.slice(0, i += 2);
      if (i >= text.length) { clearInterval(timer); done?.(); }
    }, 26);
  }
  for (const [question, answer, label, link] of ANSWERS) {
    const button = document.createElement('button');
    button.textContent = question;
    button.setAttribute('aria-pressed', 'false');
    button.onclick = () => {
      for (const other of find('.questions').children) other.setAttribute('aria-pressed', other === button);
      clearTimeout(singer);
      notes.hidden = Boolean(link);
      more.hidden = encore.hidden = true;
      if (!link) ready();
      say(answer, () => {
        if (!link) return;
        more.textContent = label;
        more.href = link;
        more.hidden = false;
      });
    };
    find('.questions').append(button);
  }

  // The next key of the song glows. Other keys still play, so nobody can do it wrong.
  function ready() {
    step = 0;
    encore.hidden = true;
    point();
  }
  function point() {
    const next = SONGS[song].notes[step];
    [...notes.children].forEach((key, i) => key.classList.toggle('next', i === next?.[0]));
    if (next && step) find('.said').textContent = 'Next, key ' + (next[0] + 1);
  }
  function press(i) {
    if (notes.hidden) return;
    clearTimeout(singer);
    play(i);
    const {notes:line, name} = SONGS[song];
    if (line[step]?.[0] !== i) return;
    step++;
    point();
    if (step === line.length) say('You just played ' + name + '!', () => encore.hidden = false);
  }
  function sing(n = 0) {
    const {notes:line, beat} = SONGS[song];
    if (!line[n]) return;
    play(line[n][0]);
    singer = setTimeout(sing, line[n][1] * beat * 1000, n + 1);
  }
  find('.sing').onclick = () => { clearTimeout(singer); sing(); };
  find('.other').onclick = () => {
    clearTimeout(singer);
    song = (song + 1) % SONGS.length;
    ready();
    say('Here’s another. Follow the glowing key.');
    notes.querySelector('.next').focus();
  };
  function play(i) {
    if (notes.hidden || !C[i]) return;
    try { audio ||= new AudioContext(); } catch { return say('Sound isn’t available in this browser.'); }
    audio.resume();
    const now = audio.currentTime, tone = audio.createOscillator(), gain = audio.createGain();
    tone.type = 'triangle';
    tone.frequency.value = SONGS[song].scale[i];
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(.22, now + .012);
    gain.gain.exponentialRampToValueAtTime(.001, now + .7);
    tone.connect(gain).connect(audio.destination);
    tone.start(now);
    tone.stop(now + .72);
    const key = notes.children[i];
    key.classList.add('down');
    mouth.setAttribute('d', SING);
    box.dataset.note = i + 1;
    clearTimeout(rest);
    rest = setTimeout(() => {
      mouth.setAttribute('d', SMILE);
      for (const other of notes.children) other.classList.remove('down');
    }, 190);
  }
  C.forEach((_, i) => {
    const key = document.createElement('button');
    key.textContent = i + 1;
    key.setAttribute('aria-label', 'Note ' + (i + 1));
    key.onclick = () => press(i);
    notes.append(key);
  });
  box.onkeydown = e => {
    if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && /^[1-8]$/.test(e.key)) press(e.key - 1);
  };

  let follow = false;
  more.onclick = e => {
    if (!more.hash || e.ctrlKey || e.metaKey || e.shiftKey) return;
    follow = true;
    box.close();
  };
  find('.close').onclick = () => box.close();
  box.onclick = e => {
    const r = box.getBoundingClientRect();
    if (e.target === box && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) box.close();
  };
  box.onclose = () => {
    clearInterval(timer);
    clearTimeout(rest);
    clearTimeout(singer);
    audio?.close();
    box.remove();
    if (!follow) trigger.focus({preventScroll:true});
  };
  document.body.append(box);
  box.showModal();
  find('h2').focus({preventScroll:true});
  // Zoom out of the screen that was tapped, when it can be seen.
  const from = [...document.querySelectorAll('.hero .studio:not(.exploring) .crt, .buddy-face')].map(el => el.getBoundingClientRect())
    .find(r => r.width && r.bottom > 0 && r.top < innerHeight);
  if (!calm && from) {
    const to = box.getBoundingClientRect();
    box.animate({transform:['translate(' + (from.left + from.width/2 - to.left - to.width/2) + 'px,' + (from.top + from.height/2 - to.top - to.height/2) + 'px) scale(' + from.width/to.width + ')', 'none'], opacity:[.3, 1, 1]},
      {duration:420, easing:'cubic-bezier(.2,.8,.2,1)'});
  }
  say('Hi. What would you like to know?');
}
