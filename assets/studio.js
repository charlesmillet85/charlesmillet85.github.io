const sequence = document.querySelector('.sequence');
const scene = document.querySelector('.scene');
sequence.classList.add("is-interactive");
function render() {
  const available = sequence.clientHeight - scene.clientHeight;
  const progress = Math.max(0, Math.min(1, (parseFloat(getComputedStyle(scene).top) - sequence.getBoundingClientRect().top) / Math.max(1, available)));
  scene.toggleAttribute("data-cue", progress < .45);
  const turn = progress * progress * (3 - 2 * progress);
  scene.style.setProperty('--progress', progress);
  scene.style.setProperty('--hinge', (-174 * (1 - turn)) + 'deg');
  scene.style.setProperty('--tilt', (9 - 6 * turn) + 'deg');
  scene.style.setProperty('--turn', (-17 + 20 * turn) + 'deg');
}
let pending = false;
function schedule() {
  if (pending) return;
  pending = true;
  requestAnimationFrame(() => { pending = false; render(); });
}
addEventListener('scroll', schedule, { passive:true });
addEventListener('resize', schedule);
render();
