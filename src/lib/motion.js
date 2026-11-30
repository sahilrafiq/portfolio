/* Small pointer/visibility helpers. All of them write transforms or attributes only, never layout. */
import { useEffect, useRef } from 'react';
import { onFrame } from './loop';
import { fxTier, isFinePointer, isReduced } from './env';

const enabled = () => isFinePointer() && !isReduced() && fxTier() > 0;

/** Magnetic hover: the element leans toward the pointer (max ~8px) through --mx/--my. */
export function useMagnetic(strength = 0.22, max = 8) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled()) return undefined;
    let rect = null;
    const clamp = v => Math.max(-max, Math.min(max, v));
    const enter = () => { rect = el.getBoundingClientRect(); };
    const move = e => {
      if (!rect) rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${clamp((e.clientX - (rect.left + rect.width / 2)) * strength).toFixed(1)}px`);
      el.style.setProperty('--my', `${clamp((e.clientY - (rect.top + rect.height / 2)) * strength).toFixed(1)}px`);
    };
    const leave = () => {
      rect = null;
      el.style.setProperty('--mx', '0px');
      el.style.setProperty('--my', '0px');
    };
    el.addEventListener('pointerenter', enter);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointerenter', enter);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength, max]);
  return ref;
}

/** Pointer parallax: eases --px/--py (-1..1) on the element through the shared loop; children pick their own depth. */
export function usePointerParallax(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled()) return undefined;
    let tx = 0, ty = 0, x = 0, y = 0, stop = null;
    const tick = () => {
      x += (tx - x) * 0.08;
      y += (ty - y) * 0.08;
      el.style.setProperty('--px', x.toFixed(4));
      el.style.setProperty('--py', y.toFixed(4));
      if (Math.abs(tx - x) < 0.001 && Math.abs(ty - y) < 0.001) { stop = null; return false; }
      return true;
    };
    const move = e => {
      tx = (e.clientX / window.innerWidth) * 2 - 1;
      ty = (e.clientY / window.innerHeight) * 2 - 1;
      if (!stop) stop = onFrame(tick);
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      if (stop) stop();
    };
  }, [ref]);
}

/** Pause CSS animations inside the element while it is offscreen (sets data-paused). `ready` re-binds late-mounted refs. */
export function usePauseOffscreen(ref, ready = true) {
  useEffect(() => {
    const el = ref.current;
    if (!ready || !el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.removeAttribute('data-paused');
      else el.setAttribute('data-paused', '');
    });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, ready]);
}
