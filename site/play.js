// Builds the game panel, then loads the renderer. Nothing here runs until Play is pressed.
export async function open(button) {
  const sheet = new Promise((done, fail) => {
    if (document.querySelector('link[href="extras.css"]')) return done();
    const link = document.createElement('link');
    Object.assign(link, {rel:'stylesheet', href:'extras.css', onload:done, onerror:fail});
    document.head.append(link);
  });
  const [game] = await Promise.all([import('./game.js'), sheet]);
  const controller = new AbortController();
  const panel = document.createElement('div');
  panel.className = 'game';
  panel.tabIndex = -1;
  panel.setAttribute('role', 'group');
  panel.setAttribute('aria-label', 'Table tennis. Use the left and right arrow keys to move.');
  panel.innerHTML = '<div class="game-bar"><span class="score"></span><button class="leave">Close game</button></div>'
    + '<div class="court"><button class="again" hidden>Play again</button></div><p role="status"></p>';
  const close = failed => {
    controller.abort();
    document.documentElement.classList.remove('gaming');
    dispatchEvent(new Event('game-over'));
    panel.remove();
    button.disabled = false;
    button.textContent = failed === true ? '3D stopped. Try again' : 'Play me at table tennis';
    button.focus({preventScroll:true});
  };
  panel.querySelector('.leave').onclick = close;
  document.querySelector('.offtime').append(panel);
  document.documentElement.classList.add('gaming');
  try { game.start(panel, close, controller.signal); } catch { return close(true); }
  panel.focus({preventScroll:true});
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  panel.scrollIntoView({block:'center', behavior:reduced ? 'instant' : 'smooth'});
}
