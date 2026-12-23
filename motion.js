// Natural scrolling: imagery responds to position without taking over navigation.
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 901px)');
  const chapters = [...document.querySelectorAll('[data-scene]')];
  const layers = [...document.querySelectorAll('[data-layer]')];
  const frames = [...document.querySelectorAll('[data-parallax]')];
  if (!chapters.length && !frames.length) return;
  let queued = false;
  function draw() {
    queued = false;
    const height = innerHeight;
    if (chapters.length) {
      let active = 0;
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top < height * .58) active = Number(chapter.dataset.scene);
      }
      layers.forEach(layer => layer.classList.toggle('is-active', Number(layer.dataset.layer) === active));
    }
    for (const frame of frames) {
      const rect = frame.getBoundingClientRect();
      const distance = Math.max(-1, Math.min(1, (height / 2 - rect.top - rect.height / 2) / height));
      frame.style.setProperty('--drift', desktop.matches && !reduced.matches ? `${distance * 34}px` : '0px');
    }
  }
  function schedule() {
    if (!queued) { queued = true; requestAnimationFrame(draw); }
  }
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  addEventListener('load', schedule);
  reduced.addEventListener('change', schedule);
  desktop.addEventListener('change', schedule);
  new ResizeObserver(schedule).observe(document.querySelector('main'));
  draw();
})();
