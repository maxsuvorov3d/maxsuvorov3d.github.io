import PhotoSwipeLightbox from './vendor/photoswipe-lightbox.esm.min.js';

function setup(gallery, children, extra = {}) {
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
    paddingFn: (viewport) => (viewport.x < 700
      ? { top: 48, bottom: 64, left: 0, right: 0 }
      : { top: 72, bottom: 96, left: 110, right: 110 }),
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
  });
  lightbox.init();
  return lightbox;
}
document.querySelectorAll('.gallery').forEach((g) => { if (g.querySelector('a.lb')) setup(g, 'a.lb'); });
document.querySelectorAll('.project-card').forEach((card) => {
  const lb = setup(card.querySelector('.project-items'), 'a', { showHideAnimationType: 'fade' });
  card.querySelector('.project-open').addEventListener('click', (e) => { e.preventDefault(); lb.loadAndOpen(0); });
});

const tabs = document.querySelectorAll('.tabs button');
tabs.forEach((btn) => btn.addEventListener('click', () => {
  const f = btn.dataset.filter;
  tabs.forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.work').forEach((sec) => sec.classList.toggle('hidden', f !== 'all' && sec.id !== f));
}));
