(() => {
  'use strict';

  const model = window.PlatformModel;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const rotor = document.querySelector('.helm-rotor');
  const orbit = document.querySelector('.helm-orbit');
  const dock = document.querySelector('.scroll-dock');
  const dockRotor = dock.querySelector('img');
  const scrollRing = dock.querySelector('circle');
  let frame = 0;

  function drawScroll() {
    frame = 0;
    const maximum = document.documentElement.scrollHeight - window.innerHeight;
    const angle = model.scrollAngle(window.scrollY, maximum, motion.matches);
    const progress = maximum > 0 ? Math.min(1, Math.max(0, window.scrollY / maximum)) : 0;
    rotor.style.transform = `rotate(${angle.toFixed(2)}deg)`;
    dockRotor.style.transform = rotor.style.transform;
    orbit.style.transform = `rotate(${(-angle * 0.35).toFixed(2)}deg)`;
    scrollRing.style.strokeDashoffset = String(1 - progress);
    dock.hidden = window.scrollY < 180;
  }

  function queueScroll() {
    if (!frame && !document.hidden) frame = window.requestAnimationFrame(drawScroll);
  }

  window.addEventListener('scroll', queueScroll, { passive: true });
  window.addEventListener('resize', queueScroll);
  motion.addEventListener('change', queueScroll);
  new ResizeObserver(queueScroll).observe(document.body);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.cancelAnimationFrame(frame);
      frame = 0;
    } else queueScroll();
  });
  drawScroll();

  const trace = document.querySelector('.diagram');
  const traceButton = document.getElementById('trace-next');
  const traceOutput = document.getElementById('trace-step');
  const steps = [
    'Ready for an incoming request.',
    '01 / The request receives an active span context.',
    '02 / The log record receives the active trace and span identifiers.',
    '03 / Logs and traces export with shared correlation identifiers.',
  ];
  let step = 0;
  document.querySelector('.trace-controls').hidden = false;
  traceButton.addEventListener('click', () => {
    step = model.nextTraceStep(step);
    trace.dataset.step = String(step);
    traceOutput.value = steps[step];
    traceButton.textContent = step === 3 ? 'Reset flow ↺' : 'Next step →';
  });
})();
