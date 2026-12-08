import { playEagleLoader, revealEagleLoader } from './eagle-loader-shared.js?v=4';

const loader = document.querySelector('#loader');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const coveredArrival = sessionStorage.getItem('eagle-projects-covered-arrival') === '1';
sessionStorage.removeItem('eagle-projects-covered-arrival');

const finishEntry = () => {
  document.body.style.pointerEvents = '';
  document.body.classList.add('loader-complete');
  document.dispatchEvent(new CustomEvent('eagle:loader-complete'));
};

document.body.style.pointerEvents = 'none';

if (!loader || reducedMotion) {
  finishEntry();
} else if (coveredArrival) {
  revealEagleLoader(loader, finishEntry);
} else {
  playEagleLoader(loader, () => revealEagleLoader(loader, finishEntry));
}
