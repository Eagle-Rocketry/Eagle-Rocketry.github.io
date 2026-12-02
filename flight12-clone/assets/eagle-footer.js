document.documentElement.classList.add('eagle-motion');

const initializeFooterMotion = () => {
  const footer = document.querySelector('.eagle-footer-motion');
  const joinSection = document.querySelector('.eagle-join-section');

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.documentElement.classList.remove('eagle-motion');
    return;
  }

  [joinSection, footer].filter(Boolean).forEach((section) => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      section.classList.add('is-visible');
      observer.disconnect();
    }, { threshold: 0.3 });

    observer.observe(section);
  });
};

const initializeHomeNavigation = () => {
  const teamButton = document.querySelector('[data-scroll-to-team="chamber"]');
  const teamStory = document.querySelector('main.eagle-team-story');

  if (!teamStory) return;

  let transitioning = false;

  const transitionTo = (event, scrollTop) => {
    event.preventDefault();
    if (transitioning) return;

    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const bridgeReady = document.documentElement.dataset.eagleTeamTransition === 'ready';

    if (reducedMotion || !bridgeReady) {
      scrollTo({ top: scrollTop, behavior: 'auto' });
      return;
    }

    transitioning = true;
    addEventListener('eagle:team-transition-complete', () => {
      transitioning = false;
    }, { once: true });
    dispatchEvent(new CustomEvent('eagle:team-transition', {
      detail: { scrollTop }
    }));
  };

  if (teamButton) {
    teamButton.addEventListener('click', (event) => {
      transitionTo(event, teamStory.offsetTop + innerHeight * 2.625);
    });
  }

  document.querySelectorAll('[data-home-scroll]').forEach((link) => {
    link.addEventListener('click', (event) => {
      const destination = link.dataset.homeScroll;
      const scrollTop = destination === 'overview'
        ? teamStory.offsetTop + innerHeight * 1.625
        : destination === 'teams'
          ? teamStory.offsetTop + innerHeight * 2.625
          : destination === 'timeline'
            ? document.querySelector('#map')?.offsetTop
            : document.querySelector('#engine-ignition')?.offsetTop;

      if (Number.isFinite(scrollTop)) transitionTo(event, scrollTop);
    });
  });
};

if (document.readyState === 'loading') {
  addEventListener('DOMContentLoaded', () => {
    initializeFooterMotion();
    initializeHomeNavigation();
  }, { once: true });
} else {
  initializeFooterMotion();
  initializeHomeNavigation();
}
