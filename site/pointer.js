// Desktop only: project art leans towards the pointer, with its layers at different depths.
const style = document.createElement('style');
style.textContent = `
.cards:not(.list) .preview{perspective:900px}
.preview>div{transform-style:preserve-3d;will-change:transform}
.cards:not(.list) .project .preview.lean>div{transform:rotateX(var(--x)) rotateY(var(--y)) scale(1.06);transition-duration:.12s}
.preview .flyer svg{transform:translateZ(26px)}
.preview.lean .ticket{transform:translateZ(58px) rotate(14deg)}
.preview.lean .chart svg{transform:translateZ(34px)}
.preview .ticket,.preview .chart svg{transition:transform .3s}`;
document.head.append(style);
for (const card of document.querySelectorAll('.preview')) {
  card.addEventListener('pointermove', e => {
    if (e.pointerType !== 'mouse') return;
    const box = card.getBoundingClientRect();
    card.style.setProperty('--x', (.5-(e.clientY-box.top)/box.height)*16+'deg');
    card.style.setProperty('--y', ((e.clientX-box.left)/box.width-.5)*22+'deg');
    card.classList.add('lean');
  });
  card.addEventListener('pointerleave', () => card.classList.remove('lean'));
}
