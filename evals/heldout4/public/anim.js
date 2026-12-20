/*! anim 0.3.1 | MIT */
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

export function animate(from, to, onUpdate, { stiffness = 260, damping = 22, mass = 1, precision = 0.001 } = {}) {
  return new Promise((resolve) => {
    if (reduce.matches) { onUpdate(to); return resolve(); }
    let x = from, v = 0, last = performance.now();
    function frame(now) {
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      const steps = Math.ceil(dt / 0.004);
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        const a = (-stiffness * (x - to) - damping * v) / mass;
        v += a * h;
        x += v * h;
      }
      if (Math.abs(v) < precision && Math.abs(x - to) < precision) { onUpdate(to); return resolve(); }
      onUpdate(x);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
}
