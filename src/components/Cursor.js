import React, { useEffect, useRef } from 'react';
import { onFrame } from '../lib/loop';
import { isFinePointer, isReduced } from '../lib/env';

/* Reticle that trails the (still visible) system cursor on mouse/trackpad devices. Transform only. */
export default function Cursor() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !isFinePointer() || isReduced()) return undefined;
    let x = 0, y = 0, tx = 0, ty = 0, stop = null, seen = false;
    const tick = () => {
      x += (tx - x) * 0.3;
      y += (ty - y) * 0.3;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      if (Math.abs(tx - x) < 0.15 && Math.abs(ty - y) < 0.15) { stop = null; return false; }
      return true;
    };
    const move = e => {
      tx = e.clientX;
      ty = e.clientY;
      if (!seen) { seen = true; x = tx; y = ty; }
      const t = e.target instanceof Element ? e.target : null;
      const typing = !!(t && t.closest('input, textarea, select'));
      el.classList.toggle('is-on', !typing);
      el.classList.toggle('is-hot', !!(t && t.closest('a, button, label, [role="button"]')));
      if (!stop) stop = onFrame(tick);
    };
    const down = () => el.classList.add('is-down');
    const up = () => el.classList.remove('is-down');
    const out = e => { if (!e.relatedTarget) el.classList.remove('is-on'); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerdown', down, { passive: true });
    window.addEventListener('pointerup', up, { passive: true });
    document.addEventListener('pointerout', out);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      document.removeEventListener('pointerout', out);
      if (stop) stop();
    };
  }, []);
  return <div ref={ref} className="reticle" aria-hidden="true"><i /></div>;
}
