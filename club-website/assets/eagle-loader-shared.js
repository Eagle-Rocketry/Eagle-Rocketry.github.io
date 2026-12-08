import { a as gsap, i as CustomEase } from './Q-EhPBFN.js';

CustomEase.create('eagle-loader-flight', 'M0,0 C0,0.407 0.295,0.5 0.5,0.5 0.699,0.5 1,0.732 1,1');

const getParts = (loader) => ({
  rocket: loader?.querySelector('.rocket'),
  flame: loader?.querySelector('.rocket-flame'),
  background: loader?.querySelector('.background'),
  blackOverlay: loader?.querySelector('.black-overlay'),
});

export const playEagleLoader = (loader, onComplete = () => {}, options = {}) => {
  const { rocket, flame, background, blackOverlay } = getParts(loader);
  if (!loader || !rocket || !flame || !background || !blackOverlay) {
    onComplete();
    return null;
  }

  const rocketWidth = rocket.getBoundingClientRect().width || 120;
  const backgroundDuration = options.backgroundDuration ?? 1.7;
  const flight = { x: -rocketWidth };

  gsap.set(loader, { autoAlpha: 1, overwrite: 'auto' });
  gsap.set(rocket, { x: flight.x });
  gsap.set(flame, {
    width: 0,
    x: 0,
    xPercent: 0,
    scaleY: 9.5 / loader.getBoundingClientRect().height,
    transformOrigin: 'right center',
  });
  gsap.set(background, { opacity: 0 });
  gsap.set(blackOverlay, { scaleY: 0, transformOrigin: 'center' });

  const timeline = gsap.timeline({
    defaults: { ease: 'expo', duration: 1.2 },
    onComplete,
  });

  timeline.to(flight, {
    x: () => window.innerWidth,
    ease: 'eagle-loader-flight',
    onUpdate: () => {
      gsap.set(rocket, { x: flight.x });
      gsap.set(flame, { width: Math.max(0, flight.x) });
    },
  });
  timeline.to(background, {
    opacity: 1,
    duration: backgroundDuration,
    ease: 'power2.inOut',
  }, '<');
  timeline.to(flame, { scaleY: 1, ease: 'expo.inOut' }, '-=0.3');
  timeline.to(blackOverlay, { scaleY: 1, ease: 'expo.inOut' }, '<+0.4');

  return timeline;
};

export const revealEagleLoader = (loader, onComplete = () => {}) => {
  const { rocket, flame, background, blackOverlay } = getParts(loader);
  if (!loader || !rocket || !flame || !background || !blackOverlay) {
    onComplete();
    return null;
  }

  gsap.set(loader, { autoAlpha: 1 });
  gsap.set(background, { opacity: 1 });
  gsap.set(rocket, { x: window.innerWidth });
  gsap.set(flame, { width: '100vw', x: 0, xPercent: 0, scaleY: 1 });
  gsap.set(blackOverlay, { scaleY: 1 });

  return gsap.to(loader, {
    autoAlpha: 0,
    duration: 1.55,
    ease: 'power2.out',
    overwrite: 'auto',
    onComplete,
  });
};
