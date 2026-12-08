import { playEagleLoader } from './eagle-loader-shared.js?v=4';

const routeLinkSelector = '.eagle-route-link[href="/projects/"]';
let transitionStarted = false;

const prefetchProjects = () => {
  if (document.querySelector('link[data-projects-prefetch]')) return;
  const prefetch = document.createElement('link');
  prefetch.rel = 'prefetch';
  prefetch.href = '/projects/';
  prefetch.dataset.projectsPrefetch = '';
  document.head.append(prefetch);
};

const playOriginalLoader = (destination) => {
  const loader = document.querySelector('#loader');
  if (!loader) {
    location.assign(destination);
    return;
  }

  document.body.style.pointerEvents = 'none';
  playEagleLoader(loader, () => {
    sessionStorage.setItem('eagle-projects-covered-arrival', '1');
    location.assign(destination);
  });
};

prefetchProjects();

document.addEventListener(
  'click',
  (event) => {
    const link = event.target.closest(routeLinkSelector);
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (transitionStarted) return;

    transitionStarted = true;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      location.assign(link.href);
      return;
    }

    playOriginalLoader(link.href);
  },
  true,
);
