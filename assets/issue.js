const viewer = document.querySelector('dialog');
const image = viewer.querySelector('img');
let group, index;

function show(step) {
  index = (index + step + group.length) % group.length;
  const link = group[index];
  image.alt = link.querySelector('img').alt;
  image.src = link.href;
  viewer.querySelector('a').href = link.href;
  viewer.querySelector('output').textContent = `${index + 1} / ${group.length}`;
  for (const button of viewer.querySelectorAll('[data-step]')) button.hidden = group.length === 1;
}

document.querySelector('main').addEventListener('click', event => {
  const link = event.target.closest('.gallery a');
  if (!link || !viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  group = [...link.closest('article').querySelectorAll('.gallery a')];
  index = group.indexOf(link);
  show(0);
  viewer.showModal();
});

viewer.addEventListener('click', event => {
  if (event.target === viewer) viewer.close();
  if (event.target.dataset.step) show(Number(event.target.dataset.step));
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft') show(-1);
  if (event.key === 'ArrowRight') show(1);
});
viewer.addEventListener('close', () => image.removeAttribute('src'));
