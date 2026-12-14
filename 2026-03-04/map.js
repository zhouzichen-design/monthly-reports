const map = document.querySelector('.pan');
const [back, next] = document.querySelectorAll('.route button');

function updateButtons() {
  back.disabled = map.scrollLeft < 1;
  next.disabled = map.scrollLeft + map.clientWidth >= map.scrollWidth - 1;
}

for (const button of [back, next]) {
  button.addEventListener('click', () => map.scrollBy({
    left: map.clientWidth * (button === next ? .8 : -.8),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  }));
}

map.addEventListener('pointerdown', event => {
  if (event.pointerType !== 'mouse' || event.button !== 0) return;
  map.setPointerCapture(event.pointerId);
  const origin = event.clientX + map.scrollLeft;
  map.onpointermove = move => { map.scrollLeft = origin - move.clientX; };
});
map.onlostpointercapture = () => { map.onpointermove = null; };
map.addEventListener('scroll', updateButtons);
new ResizeObserver(updateButtons).observe(map);
