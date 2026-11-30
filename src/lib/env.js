/* Device and preference checks shared by every effect. */
import { useSyncExternalStore } from 'react';

const noMql = { matches: false, addEventListener() {}, removeEventListener() {} };
const mql = q => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia(q) : noMql);

export const REDUCED = '(prefers-reduced-motion: reduce)';
export const FINE_POINTER = '(hover: hover) and (pointer: fine)';

export function useMedia(query) {
  return useSyncExternalStore(
    fn => {
      const m = mql(query);
      m.addEventListener ? m.addEventListener('change', fn) : m.addListener && m.addListener(fn);
      return () => (m.removeEventListener ? m.removeEventListener('change', fn) : m.removeListener && m.removeListener(fn));
    },
    () => mql(query).matches,
    () => false
  );
}

export const isReduced = () => mql(REDUCED).matches;
export const isFinePointer = () => mql(FINE_POINTER).matches;

/**
 * Effect tier: 0 calm/static, 1 light, 2 full.
 * ?fx=off | lite | on overrides detection (handy for QA and for anyone who wants it calmer).
 */
let tierCache = null;
export function fxTier() {
  if (tierCache !== null) return tierCache;
  let t = 2;
  const q = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('fx') : null;
  if (q === 'off') t = 0;
  else if (q === 'lite') t = 1;
  else if (q === 'on') t = 2;
  else if (isReduced()) t = 0;
  else {
    const nav = typeof navigator !== 'undefined' ? navigator : {};
    const c = nav.connection;
    const mem = nav.deviceMemory || 8;
    const cores = nav.hardwareConcurrency || 8;
    if ((c && (c.saveData || /(^|-)2g$/.test(c.effectiveType || ''))) || mem <= 2 || cores <= 2) t = 0;
    else if (mem <= 4 || cores <= 4) t = 1;
  }
  tierCache = t;
  return t;
}
export const fxForced = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('fx') === 'on';

export const supportsScrollTimeline = () =>
  typeof CSS !== 'undefined' && typeof CSS.supports === 'function' && CSS.supports('animation-timeline: scroll()');

/** Run fn when the browser is idle (or after `timeout` ms at the latest). */
export function whenIdle(fn, timeout = 2000) {
  if (typeof window === 'undefined') return () => {};
  if ('requestIdleCallback' in window) {
    const id = window.requestIdleCallback(fn, { timeout });
    return () => window.cancelIdleCallback(id);
  }
  const id = setTimeout(fn, Math.min(timeout, 600));
  return () => clearTimeout(id);
}
