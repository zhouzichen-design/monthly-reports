const viewer = document.querySelector('.photo-viewer');
const photo = viewer.querySelector('img');
let openingLink;

if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.preview-image')) {
    const thumbnail = link.querySelector('img');
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-label', `查看大图：${thumbnail.alt}`);
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      openingLink = link;
      photo.alt = thumbnail.alt;
      photo.src = link.href;
      viewer.setAttribute('aria-label', thumbnail.alt);
      viewer.showModal();
    });
  }

  viewer.addEventListener('click', event => {
    if (event.target !== viewer) return;
    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX >= bounds.right ||
        event.clientY < bounds.top || event.clientY >= bounds.bottom) viewer.close();
  });

  viewer.addEventListener('close', () => openingLink?.focus({ preventScroll: true }));
}
