const section = document.querySelector('#map');
const lifecycle = document.querySelector('.lifecycle-map');
const motionPath = document.querySelector('#lifecycle-motion-path');
const rocket = document.querySelector('#lifecycle-rocket');

if (section && lifecycle && motionPath && rocket) {
  const nodes = [...lifecycle.querySelectorAll('.lifecycle-node[data-progress]')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mobile = matchMedia('(max-width: 767px)');
  const pathLength = motionPath.getTotalLength();
  let frame = 0;

  motionPath.style.strokeDasharray = String(pathLength);

  const clamp = (value) => Math.max(0, Math.min(1, value));

  const update = () => {
    frame = 0;

    if (mobile.matches) {
      lifecycle.classList.add('is-visible');
      return;
    }

    const rect = section.getBoundingClientRect();
    const distance = Math.max(1, section.offsetHeight - innerHeight);
    const scrollProgress = clamp(-rect.top / distance);
    const progress = reducedMotion ? (rect.top < innerHeight * 0.5 ? 1 : 0) : clamp(scrollProgress / 0.86);
    const currentLength = pathLength * progress;
    const point = motionPath.getPointAtLength(currentLength);
    const before = motionPath.getPointAtLength(Math.max(0, currentLength - 2));
    const after = motionPath.getPointAtLength(Math.min(pathLength, currentLength + 2));
    const deltaX = after.x - before.x;
    const deltaY = after.y - before.y;
    const angle = Math.atan2(deltaY, deltaX) * 180 / Math.PI;
    const flameScale = 1 + clamp((progress - 0.88) / 0.12) * 0.4;

    lifecycle.classList.toggle('is-visible', rect.top < innerHeight && rect.bottom > 0);
    motionPath.style.strokeDashoffset = String(pathLength * (1 - progress));
    rocket.setAttribute('transform', `translate(${point.x} ${point.y}) rotate(${angle})`);
    rocket.style.setProperty('--flame-scale', String(flameScale));

    nodes.forEach((node) => {
      node.classList.toggle('is-reached', progress + 0.015 >= Number(node.dataset.progress));
    });
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(update);
  };

  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', schedule);
  mobile.addEventListener('change', schedule);
  update();
}
