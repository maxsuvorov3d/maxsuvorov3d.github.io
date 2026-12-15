import PhotoSwipeLightbox from './vendor/photoswipe-lightbox.esm.min.js';

function setup(gallery, children, extra = {}, thumbs = null) {
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children,
    ...extra,
    pswpModule: () => import('./vendor/photoswipe.esm.min.js'),
    bgOpacity: 0.95,
    secondaryZoomLevel: 1,
    maxZoomLevel: 1.5,
    wheelToZoom: true,
    imageClickAction: 'zoom',
    bgClickAction: 'close',
    tapAction: 'close',
    doubleTapAction: 'zoom',
    closeOnVerticalDrag: true,
    paddingFn: (viewport) => {
      const extraB = thumbs ? (viewport.x < 700 ? 66 : 84) : 0;
      return viewport.x < 700
        ? { top: 48, bottom: 64 + extraB, left: 0, right: 0 }
        : { top: 72, bottom: 96 + extraB, left: 110, right: 110 };
    },
  });
  lightbox.on('uiRegister', () => {
    lightbox.pswp.ui.registerElement({
      name: 'custom-caption',
      order: 9,
      isButton: false,
      appendTo: 'root',
      onInit: (el, pswp) => {
        pswp.on('change', () => {
          el.textContent = pswp.currSlide.data.element?.dataset.caption || '';
        });
      },
    });
    if (!thumbs) return;
    lightbox.pswp.ui.registerElement({
      name: 'thumbs',
      order: 10,
      isButton: false,
      appendTo: 'root',
      onInit: (el, pswp) => {
        pswp.element.classList.add('pswp--has-thumbs');
        el.setAttribute('role', 'tablist');
        const btns = thumbs.map((src, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.setAttribute('aria-label', `Image ${i + 1}`);
          b.innerHTML = `<img src="${src}" alt="">`;
          const go = (e) => { e.stopPropagation(); pswp.goTo(i); };
          b.addEventListener('click', go);
          ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown'].forEach((t) => b.addEventListener(t, (e) => e.stopPropagation()));
          el.appendChild(b);
          return b;
        });
        el.addEventListener('wheel', (e) => { e.stopPropagation(); }, { passive: true });
        pswp.on('change', () => {
          btns.forEach((b, i) => b.classList.toggle('active', i === pswp.currIndex));
          const a = btns[pswp.currIndex];
          if (a) el.scrollTo({ left: a.offsetLeft - (el.clientWidth - a.offsetWidth) / 2, behavior: 'smooth' });
        });
      },
    });
  });
  lightbox.init();
  return lightbox;
}
document.querySelectorAll('.gallery').forEach((g) => { if (g.querySelector('a.lb')) setup(g, 'a.lb'); });
document.querySelectorAll('.project-card').forEach((card) => {
  const items = card.querySelector('.project-items');
  const thumbs = [...items.querySelectorAll('a img')].map((im) => im.getAttribute('src'));
  const lb = setup(items, 'a', { showHideAnimationType: 'fade' }, thumbs);
  card.querySelector('.project-open').addEventListener('click', (e) => { e.preventDefault(); lb.loadAndOpen(0); });
});

const tabs = document.querySelectorAll('.tabs button');
tabs.forEach((btn) => btn.addEventListener('click', () => {
  const f = btn.dataset.filter;
  tabs.forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.work').forEach((sec) => sec.classList.toggle('hidden', f !== 'all' && sec.id !== f));
}));
