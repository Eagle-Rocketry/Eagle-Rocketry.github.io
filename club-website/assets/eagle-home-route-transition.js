import { playEagleLoader } from './eagle-loader-shared.js?v=4';

let transitionStarted = false;
const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
const conserveData = connection?.saveData || /(^|-)2g$/.test(connection?.effectiveType || '');
const warmedAssets = new Map();

const criticalHomeAssets = [
  '/',
  '/assets/BJR7EA8e.css',
  '/assets/eagle-theme.css?v=24',
  '/assets/BsEzm-as.js?v=eagle-teams-6',
  '/assets/C7Nocrkx.js',
  '/assets/Q-EhPBFN.js',
  '/assets/DO5a2SE-.js',
  '/images/hero.webp',
];

const largeHomeAssets = [
  '/videos/hero.mp4',
  '/models/optimized/engine_big.glb',
  '/models/optimized/engine_small.glb',
  '/models/optimized/starship_bottom.glb',
  '/models/optimized/starship_top.glb',
  '/models/lights/Light_01.glb',
];

const warmAsset = (url) => {
  if (!warmedAssets.has(url)) {
    warmedAssets.set(
      url,
      fetch(url, { cache: 'force-cache', credentials: 'same-origin' }).catch(() => null),
    );
  }
  return warmedAssets.get(url);
};

const warmSequentially = async (assets) => {
  for (const asset of assets) await warmAsset(asset);
};

const primeHome = () => {
  void Promise.allSettled(criticalHomeAssets.map(warmAsset));
  if (!conserveData) void warmSequentially(largeHomeAssets);
};

const scheduleHomePreload = () => {
  const start = () => {
    void warmSequentially(criticalHomeAssets);
    if (!conserveData) void warmSequentially(largeHomeAssets);
  };

  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 3500 });
  else setTimeout(start, 1600);
};

addEventListener('load', scheduleHomePreload, { once: true });

document.addEventListener(
  'click',
  (event) => {
    const link = event.target.closest('.go-to-homepage[href="/"]');
    if (!link || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    event.stopImmediatePropagation();
    if (transitionStarted) return;

    transitionStarted = true;
    primeHome();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      location.assign(link.href);
      return;
    }

    const loader = document.querySelector('#loader');
    if (!loader) {
      location.assign(link.href);
      return;
    }

    document.body.style.pointerEvents = 'none';
    document.body.classList.add('eagle-route-leaving');
    playEagleLoader(loader, () => {
      sessionStorage.setItem('eagle-home-covered-arrival', '1');
      location.assign(link.href);
    }, { backgroundDuration: 3.2 });
  },
  true,
);
