import PhotoSwipeLightbox from './vendor/photoswipe-lightbox.esm.min.js';

document.querySelectorAll('.gallery').forEach((gallery) => {
  const lightbox = new PhotoSwipeLightbox({
    gallery,
    children: 'a',
    pswpModule: () => import('./vendor/photoswipe.esm.min.js'),
    bgOpacity: 0.95,
    secondaryZoomLevel: 2,
    maxZoomLevel: 4,
    wheelToZoom: true,
    imageClickAction: 'zoom-or-close',
    tapAction: 'toggle-controls',
    doubleTapAction: 'zoom',
    paddingFn: (viewport) => (viewport.x < 700 ? { top: 0, bottom: 56, left: 0, right: 0 } : { top: 30, bottom: 70, left: 40, right: 40 }),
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
});

const tabs = document.querySelectorAll('.tabs button');
tabs.forEach((btn) => btn.addEventListener('click', () => {
  const f = btn.dataset.filter;
  tabs.forEach((b) => b.classList.toggle('active', b === btn));
  document.querySelectorAll('.work').forEach((sec) => sec.classList.toggle('hidden', f !== 'all' && sec.id !== f));
}));
