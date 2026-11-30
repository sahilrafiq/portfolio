/*
 * The one shared animation loop. Every JS-driven effect (WebGL sky, cursor reticle, XP-bar fallback)
 * subscribes here instead of running its own requestAnimationFrame. The loop sleeps when nothing is
 * subscribed and stops while the tab is hidden.
 */
const subs = new Set();
let raf = 0;
let last = 0;

function frame(now) {
  const dt = Math.min(64, now - last || 16);
  last = now;
  subs.forEach(fn => {
    if (fn(now, dt) === false) subs.delete(fn);
  });
  raf = subs.size && !document.hidden ? requestAnimationFrame(frame) : 0;
}

function wake() {
  if (!raf && subs.size && !document.hidden) {
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }
}

if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      cancelAnimationFrame(raf);
      raf = 0;
    } else {
      wake();
    }
  });
}

/** Run fn(now, dt) every frame until it returns false or the returned stop() is called. */
export function onFrame(fn) {
  subs.add(fn);
  wake();
  return () => subs.delete(fn);
}
