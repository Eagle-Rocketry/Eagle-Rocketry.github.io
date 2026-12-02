const projectSection = document.querySelector('#engine-ignition');

if (projectSection && document.body.dataset.engineView === 'conceptual') {
  projectSection.innerHTML = `
    <div class="project-feature-sticky">
      <div class="project-feature-copy">
        <p class="project-feature-kicker">Current Project</p>
        <h2>Building One<br>System Together</h2>
        <div class="project-feature-description">
          <h3>Liquid Rocket Project</h3>
          <p>Eagle Rocketry’s current project is an integrated liquid rocket system developed across the club’s technical teams. The project is currently in Detailed Design, where subsystem interfaces are being refined in preparation for fabrication, integration, and testing.</p>
        </div>
        <dl class="project-feature-facts">
          <div><dt>Project</dt><dd>Liquid Rocket</dd></div>
          <div><dt>Current Phase</dt><dd>Detailed Design</dd></div>
        </dl>
      </div>

      <div class="project-system-panel">
        <div class="project-system-heading">
          <span>Conceptual System View</span>
          <strong data-project-stage>Structures</strong>
        </div>

        <svg class="project-system" viewBox="0 0 720 760" role="img" aria-label="Conceptual liquid rocket system assembled from structures, tanks, feed lines, chamber, and instrumentation.">
          <defs>
            <linearGradient id="project-tank-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#168ed0" stop-opacity=".78" />
              <stop offset="1" stop-color="#06151f" stop-opacity=".45" />
            </linearGradient>
            <filter id="project-gold-glow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
          </defs>

          <g class="project-system-grid" aria-hidden="true">
            <path d="M0 95H720M0 285H720M0 475H720M0 665H720" />
            <path d="M120 0V760M300 0V760M480 0V760M660 0V760" />
          </g>

          <g class="project-vehicle">
          <g class="project-layer project-layer-structure" data-project-layer="structure">
            <path class="project-frame" d="M270 84H450M270 84V646M450 84V646M270 188H450M270 333H450M270 478H450M270 646H450" />
            <path class="project-frame-brace" d="M270 84 450 188M450 84 270 188M270 333 450 478M450 333 270 478" />
            <path class="project-mount" d="M234 646H486M254 646V690M466 646V690M222 690H498" />
          </g>

          <g class="project-layer project-layer-tanks" data-project-layer="tanks">
            <path class="project-tank" d="M306 117Q306 98 325 98H395Q414 98 414 117V246Q414 265 395 265H325Q306 265 306 246Z" />
            <path class="project-tank" d="M306 287Q306 268 325 268H395Q414 268 414 287V416Q414 435 395 435H325Q306 435 306 416Z" />
            <path class="project-tank-band" d="M306 145H414M306 218H414M306 315H414M306 388H414" />
          </g>

          <g class="project-layer project-layer-feed" data-project-layer="feed">
            <path pathLength="1" d="M326 246V272H286V486Q286 515 315 515H336" />
            <path pathLength="1" d="M394 416V453H434V486Q434 515 405 515H384" />
            <path pathLength="1" d="M286 343H254V527H315" />
            <circle cx="286" cy="343" r="7" /><circle cx="434" cy="453" r="7" />
          </g>

          <g class="project-layer project-layer-chamber" data-project-layer="chamber" filter="url(#project-gold-glow)">
            <path class="project-injector" d="M322 501H398V526H322Z" />
            <path class="project-chamber" d="M330 526H390V596Q390 614 372 614H348Q330 614 330 596Z" />
            <path class="project-nozzle" d="M340 614H380L409 680H311Z" />
            <path class="project-throat" d="M343 596H377V628H343Z" />
          </g>

          <g class="project-layer project-layer-instrumentation" data-project-layer="instrumentation">
            <path d="M304 166H226V120H172M416 359H503V309H558M315 550H222V588H174" />
            <circle cx="304" cy="166" r="8" /><circle cx="416" cy="359" r="8" /><circle cx="315" cy="550" r="8" />
            <rect x="144" y="100" width="28" height="40" rx="4" /><rect x="558" y="289" width="28" height="40" rx="4" /><rect x="146" y="568" width="28" height="40" rx="4" />
          </g>

          <g class="project-layer project-layer-shell" data-project-layer="shell">
            <path class="project-shell-fill" d="M270 600V185Q270 112 360 49 450 112 450 185V600Z" />
            <path class="project-shell-outline" d="M270 600V185Q270 112 360 49 450 112 450 185V600M270 185H450M270 600H450" />
            <path class="project-shell-fin" d="M270 525 225 635H270ZM450 525 495 635H450Z" />
            <path class="project-shell-band" d="M270 185H450M270 465H450" />
          </g>

          <g class="project-exhaust" aria-hidden="true">
            <path class="project-exhaust-outer" d="M322 676Q360 748 398 676 384 715 360 754 336 715 322 676Z" />
            <path class="project-exhaust-inner" d="M342 676Q360 718 378 676 370 705 360 727 350 705 342 676Z" />
          </g>
          </g>

          <g class="project-system-labels" aria-hidden="true">
            <path d="M270 188H112" /><text x="104" y="193" text-anchor="end">STRUCTURES</text>
            <path d="M306 333H112" /><text x="104" y="338" text-anchor="end">TANKS</text>
            <path d="M434 453H605" /><text x="613" y="458">FEED SYSTEM</text>
            <path d="M390 570H605" /><text x="613" y="575">CHAMBER</text>
            <path d="M416 359H605" /><text x="613" y="364">INSTRUMENTATION</text>
          </g>
        </svg>

        <p class="project-concept-note">Conceptual visualization. Not a finalized vehicle design.</p>
      </div>
    </div>`;

  const layers = [
    { element: projectSection.querySelector('[data-project-layer="structure"]'), start: 0.02, end: 0.11, name: 'Structures' },
    { element: projectSection.querySelector('[data-project-layer="tanks"]'), start: 0.18, end: 0.27, name: 'Propellant Storage' },
    { element: projectSection.querySelector('[data-project-layer="feed"]'), start: 0.34, end: 0.43, name: 'Feed System' },
    { element: projectSection.querySelector('[data-project-layer="chamber"]'), start: 0.50, end: 0.59, name: 'Chamber' },
    { element: projectSection.querySelector('[data-project-layer="instrumentation"]'), start: 0.66, end: 0.75, name: 'Instrumentation' },
    { element: projectSection.querySelector('[data-project-layer="shell"]'), start: 0.80, end: 0.88, name: 'Vehicle Assembly' }
  ];
  const stage = projectSection.querySelector('[data-project-stage]');
  const systemGraphic = projectSection.querySelector('.project-system');
  const systemPanel = projectSection.querySelector('.project-system-panel');
  const mobile = matchMedia('(max-width: 767px)');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let frame = 0;

  const clamp = (value) => Math.max(0, Math.min(1, value));

  const updateProject = () => {
    frame = 0;
    const rect = projectSection.getBoundingClientRect();
    const distance = Math.max(1, projectSection.offsetHeight - innerHeight);
    const progress = reducedMotion || mobile.matches ? 1 : clamp(-rect.top / distance);
    let activeName = layers[0].name;

    layers.forEach(({ element, start, end, name }) => {
      const layerProgress = clamp((progress - start) / (end - start));
      element.style.setProperty('--layer-progress', String(layerProgress));
      if (progress >= start) activeName = name;
    });

    const launchProgress = clamp((progress - 0.92) / 0.08);
    systemGraphic.style.setProperty('--launch-progress', String(launchProgress));
    systemPanel.style.setProperty('--launch-progress', String(launchProgress));
    stage.textContent = progress >= 0.92 ? 'Launch Sequence' : progress >= 0.88 ? 'Integrated System' : activeName;
  };

  const scheduleProject = () => {
    if (!frame) frame = requestAnimationFrame(updateProject);
  };

  addEventListener('scroll', scheduleProject, { passive: true });
  addEventListener('resize', scheduleProject);
  mobile.addEventListener('change', scheduleProject);
  updateProject();
}
