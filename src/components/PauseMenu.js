import React, { useEffect, useRef, useState } from 'react';
import { SCENES, linkHandler } from '../lib/router';
import { sfx } from '../lib/sound';

const FOCUSABLE = 'a[href], button:not([disabled])';
const BACKGROUND = ['#main', '.site-foot'];

export default function PauseMenu({ open, onClose, scene, sound, onSound, keys, onKeys, menuButtonRef }) {
  const ref = useRef(null);
  const [mounted, setMounted] = useState(open);
  const [shown, setShown] = useState(false);

  // mount, then add .is-open on the next frame so the entrance transitions run; unmount after the exit
  useEffect(() => {
    if (open) {
      setMounted(true);
      let id2 = 0;
      const id = requestAnimationFrame(() => { id2 = requestAnimationFrame(() => setShown(true)); });
      return () => { cancelAnimationFrame(id); cancelAnimationFrame(id2); };
    }
    setShown(false);
    const t = setTimeout(() => setMounted(false), 340);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => {
    if (!open || !mounted) return undefined;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = 'hidden';
    const bg = BACKGROUND.map(s => document.querySelector(s)).filter(Boolean);
    bg.forEach(el => el.setAttribute('inert', ''));
    const button = menuButtonRef && menuButtonRef.current;
    const items = () => [...(ref.current ? ref.current.querySelectorAll(FOCUSABLE) : []), button].filter(Boolean);
    const current = ref.current && ref.current.querySelector('[aria-current="page"]');
    (current || items()[0])?.focus({ preventScroll: true });

    const onKey = e => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        button?.focus({ preventScroll: true });
        return;
      }
      if (e.key !== 'Tab') return;
      const list = items();
      if (!list.length) return;
      const i = list.indexOf(document.activeElement);
      if (e.shiftKey && (i <= 0)) { e.preventDefault(); list[list.length - 1].focus(); }
      else if (!e.shiftKey && i === list.length - 1) { e.preventDefault(); list[0].focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      root.style.overflow = prev;
      bg.forEach(el => el.removeAttribute('inert'));
    };
  }, [open, mounted, onClose, menuButtonRef]);

  if (!mounted) return null;

  return (
    <div id="pause-menu" ref={ref} className={`menu ${shown ? 'is-open' : ''}`} role="dialog" aria-modal="true" aria-label="Menu">
      <div className="menu-bg" aria-hidden="true" onClick={onClose} />
      <div className="wrap menu-inner">
        <p className="menu-title" aria-hidden="true">Paused</p>
        <nav aria-label="Stages">
          <ol className="menu-list">
            {SCENES.map((s, i) => (
              <li key={s.id}>
                <a
                  href={s.path}
                  className="menu-link"
                  style={{ '--i': i }}
                  aria-current={s.id === scene.id ? 'page' : undefined}
                  onClick={linkHandler(s.path, onClose)}
                  onMouseEnter={() => sfx('hover')}
                >
                  <span className="n" aria-hidden="true">{s.num}</span>
                  <span>
                    <span className="l">{s.label}</span>
                    <span className="c hud-text text-mute" aria-hidden="true">{s.chrome}</span>
                  </span>
                  <span className="k" aria-hidden="true">{s.kj}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu-foot hud-text">
          <button type="button" className="toggle" aria-pressed={sound} onClick={onSound}>
            <span className="dot" aria-hidden="true" />Sound {sound ? 'On' : 'Off'}
          </button>
          <button type="button" className="toggle hidden [@media(hover:hover)]:inline-flex" aria-pressed={keys} onClick={onKeys}>
            <span className="dot" aria-hidden="true" />Shortcuts {keys ? 'On' : 'Off'}
          </button>
          <span className="hidden [@media(hover:hover)]:inline">Keys 1–7 jump to a stage · Esc closes</span>
        </div>
      </div>
    </div>
  );
}
