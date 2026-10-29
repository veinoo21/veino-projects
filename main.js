// Video lightbox. Each reel is a plain link to its mp4, so without JS it just opens the file.
(() => {
  const dlg = document.getElementById('player');
  if (!dlg || typeof dlg.showModal !== 'function') return;

  const video = dlg.querySelector('video');
  const caption = dlg.querySelector('.player-cap');

  document.querySelectorAll('a[data-video]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      video.src = link.getAttribute('href');
      caption.textContent = link.dataset.title || '';
      dlg.showModal();
      video.play().catch(() => {});
    });
  });

  // a click on the backdrop lands on the dialog element itself
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });

  // stop playback however the dialog closes (Esc, Close button, backdrop). Watching the
  // `open` attribute rather than the `close` event, which not every embedded browser fires.
  new MutationObserver(() => {
    if (dlg.open) return;
    video.pause();
    video.removeAttribute('src');
    video.load();
  }).observe(dlg, { attributes: true, attributeFilter: ['open'] });
})();
