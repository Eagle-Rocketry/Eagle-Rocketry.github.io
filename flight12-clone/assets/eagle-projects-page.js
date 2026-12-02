const progressBar = document.querySelector('.page-progress span');

const updateProgress = () => {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
  progressBar?.style.setProperty('transform', `scaleX(${Math.min(1, Math.max(0, progress))})`);
};

updateProgress();
addEventListener('scroll', updateProgress, { passive: true });
addEventListener('resize', updateProgress);

const chapterLinks = new Map(
  [...document.querySelectorAll('[data-chapter-link]')].map((link) => [link.dataset.chapterLink, link]),
);

let chapterScrollFrame = 0;
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

const scrollToChapter = (target, hash) => {
  cancelAnimationFrame(chapterScrollFrame);

  const start = window.scrollY;
  const intro = target.querySelector('.chapter-intro') || target;
  const introRect = intro.getBoundingClientRect();
  const centeredOffset = Math.max(80, (window.innerHeight - Math.min(introRect.height, window.innerHeight - 120)) / 2);
  const destination = Math.max(0, introRect.top + start - centeredOffset);
  const distance = destination - start;

  if (reducedMotion.matches || Math.abs(distance) < 2) {
    window.scrollTo(0, destination);
    history.pushState(null, '', hash);
    return;
  }

  const duration = Math.min(1300, Math.max(720, Math.abs(distance) * 0.18));
  const startedAt = performance.now();

  history.pushState(null, '', hash);

  const step = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased = progress < 0.5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    window.scrollTo(0, start + distance * eased);

    if (progress < 1) chapterScrollFrame = requestAnimationFrame(step);
  };

  chapterScrollFrame = requestAnimationFrame(step);
};

document.querySelectorAll('.project-selector a[href^="#"], .chapter-rail a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const hash = link.getAttribute('href');
    const target = hash ? document.querySelector(hash) : null;
    if (!target) return;

    event.preventDefault();
    scrollToChapter(target, hash);
  });
});

const chapterObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of chapterLinks.values()) link.classList.remove('is-active');
      chapterLinks.get(entry.target.id)?.classList.add('is-active');
    }
  },
  { rootMargin: '-38% 0px -48% 0px', threshold: 0 },
);

document.querySelectorAll('[data-project-chapter]').forEach((chapter) => chapterObserver.observe(chapter));

const revealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      revealObserver.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -12% 0px', threshold: 0.08 },
);

const diagramRevealObserver = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('is-revealed');
      diagramRevealObserver.unobserve(entry.target);
    }
  },
  { rootMargin: '0px 0px -10% 0px', threshold: 0.08 },
);

const startChapterReveals = () => {
  if (document.body.classList.contains('motion-ready')) return;
  document.body.classList.add('motion-ready');
  document.querySelectorAll('[data-project-chapter]').forEach((chapter) => revealObserver.observe(chapter));
  document.querySelectorAll('.diagram-feature').forEach((feature) => diagramRevealObserver.observe(feature));
};

if (document.body.classList.contains('loader-complete')) startChapterReveals();
else document.addEventListener('eagle:loader-complete', startChapterReveals, { once: true });

const modal = document.querySelector('#diagram-modal');
const modalImage = modal?.querySelector('[data-modal-image]');
const modalTitle = modal?.querySelector('#diagram-modal-title');
const modalStage = modal?.querySelector('[data-modal-stage]');
const modalCanvas = modal?.querySelector('[data-modal-canvas]');
const modalReadout = modal?.querySelector('[data-modal-readout]');

let zoom = 1;
let dragging = false;
let pointerX = 0;
let pointerY = 0;
let scrollX = 0;
let scrollY = 0;
let lastDiagramTrigger = null;

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const updatePannableState = () => {
  if (!modalStage) return;
  const isPannable = modalStage.scrollWidth > modalStage.clientWidth + 1
    || modalStage.scrollHeight > modalStage.clientHeight + 1;
  modalStage.classList.toggle('is-pannable', isPannable);
};

const layoutDiagram = ({ preserveCenter = true } = {}) => {
  if (!modalImage || !modalStage || !modalCanvas || !modalReadout) return;
  const naturalWidth = modalImage.naturalWidth;
  const naturalHeight = modalImage.naturalHeight;
  if (!naturalWidth || !naturalHeight || !modalStage.clientWidth || !modalStage.clientHeight) return;

  const oldWidth = modalStage.scrollWidth || modalStage.clientWidth;
  const oldHeight = modalStage.scrollHeight || modalStage.clientHeight;
  const centerX = (modalStage.scrollLeft + modalStage.clientWidth / 2) / oldWidth;
  const centerY = (modalStage.scrollTop + modalStage.clientHeight / 2) / oldHeight;
  const inset = 40;
  const fit = Math.min(
    (modalStage.clientWidth - inset) / naturalWidth,
    (modalStage.clientHeight - inset) / naturalHeight,
    1,
  );
  const renderedWidth = Math.max(1, Math.round(naturalWidth * fit * zoom));
  const renderedHeight = Math.max(1, Math.round(naturalHeight * fit * zoom));

  modalImage.style.width = `${renderedWidth}px`;
  modalImage.style.height = `${renderedHeight}px`;
  modalCanvas.style.width = `${Math.max(modalStage.clientWidth, renderedWidth + inset)}px`;
  modalCanvas.style.height = `${Math.max(modalStage.clientHeight, renderedHeight + inset)}px`;
  modalReadout.value = `${Math.round(zoom * 100)}%`;

  requestAnimationFrame(() => {
    if (preserveCenter) {
      modalStage.scrollLeft = centerX * modalStage.scrollWidth - modalStage.clientWidth / 2;
      modalStage.scrollTop = centerY * modalStage.scrollHeight - modalStage.clientHeight / 2;
    } else {
      modalStage.scrollLeft = Math.max(0, (modalStage.scrollWidth - modalStage.clientWidth) / 2);
      modalStage.scrollTop = Math.max(0, (modalStage.scrollHeight - modalStage.clientHeight) / 2);
    }
    updatePannableState();
  });
};

const resetDiagram = () => {
  zoom = 1;
  layoutDiagram({ preserveCenter: false });
};

const zoomDiagram = (amount) => {
  zoom = clamp(Number((zoom + amount).toFixed(2)), 1, 5);
  layoutDiagram();
};

document.querySelectorAll('[data-inspect-diagram]').forEach((button) => {
  button.addEventListener('click', () => {
    if (!modal || !modalImage || !modalTitle) return;
    lastDiagramTrigger = button;
    modalImage.src = button.dataset.src || '';
    modalImage.alt = `${button.dataset.title || 'Technical'} diagram`;
    modalTitle.textContent = button.dataset.title || 'Diagram';
    zoom = clamp(Number(button.dataset.initialZoom) || 1, 1, 5);
    modal.showModal();
    document.body.classList.add('modal-open');
    if (modalImage.complete) layoutDiagram({ preserveCenter: false });
  });

  if (button.tagName !== 'BUTTON') {
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      button.click();
    });
  }
});

modal?.querySelector('[data-modal-close]')?.addEventListener('click', () => modal.close());
modal?.querySelector('[data-modal-reset]')?.addEventListener('click', resetDiagram);
modal?.querySelector('[data-modal-zoom="in"]')?.addEventListener('click', () => zoomDiagram(0.25));
modal?.querySelector('[data-modal-zoom="out"]')?.addEventListener('click', () => zoomDiagram(-0.25));

modal?.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  zoom = 1;
  if (modalImage) {
    modalImage.style.width = '';
    modalImage.style.height = '';
  }
  lastDiagramTrigger?.focus();
});

modal?.addEventListener('click', (event) => {
  if (event.target === modal) modal.close();
});

modalStage?.addEventListener(
  'wheel',
  (event) => {
    if (!event.ctrlKey && !event.metaKey) return;
    event.preventDefault();
    zoomDiagram(event.deltaY < 0 ? 0.2 : -0.2);
  },
  { passive: false },
);

modalStage?.addEventListener('pointerdown', (event) => {
  if (!modalStage.classList.contains('is-pannable') || event.button !== 0) return;
  event.preventDefault();
  dragging = true;
  pointerX = event.clientX;
  pointerY = event.clientY;
  scrollX = modalStage.scrollLeft;
  scrollY = modalStage.scrollTop;
  modalStage.setPointerCapture(event.pointerId);
  modalStage.classList.add('is-dragging');
});

modalStage?.addEventListener('pointermove', (event) => {
  if (!dragging) return;
  modalStage.scrollLeft = scrollX - (event.clientX - pointerX);
  modalStage.scrollTop = scrollY - (event.clientY - pointerY);
});

const endDrag = (event) => {
  if (!dragging) return;
  dragging = false;
  modalStage?.classList.remove('is-dragging');
  if (event?.pointerId != null && modalStage?.hasPointerCapture(event.pointerId)) {
    modalStage.releasePointerCapture(event.pointerId);
  }
};

modalStage?.addEventListener('pointerup', endDrag);
modalStage?.addEventListener('pointercancel', endDrag);
modalImage?.addEventListener('load', () => layoutDiagram({ preserveCenter: false }));
addEventListener('resize', () => {
  if (modal?.open) layoutDiagram();
});
