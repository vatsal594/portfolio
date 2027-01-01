const root = document.documentElement;
const theme = document.querySelector('.theme');
theme.setAttribute('aria-pressed', root.classList.contains('night'));
function setChromeColor() {
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root).getPropertyValue('--sky').trim();
}
setChromeColor();
theme.onclick = () => {
  const dark = root.classList.toggle('night');
  theme.setAttribute('aria-pressed', dark);
  setChromeColor();
  try { localStorage.setItem('studio-night', dark ? '1' : '0'); } catch {}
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
  const heading = document.createElement('h2');
  heading.id = 'project-title';
  modal.setAttribute('aria-labelledby', heading.id);
  const body = modal.querySelector('.body');
  let trigger;

  function showProject() {
    const project = projects.get(location.hash);
    placeDemo(location.hash === '#margin-iq');
    if (project) {
      heading.textContent = project.title;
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
