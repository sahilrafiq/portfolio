import React, { useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { GH } from '../content';
import { SCENES, linkHandler } from '../lib/router';
import { onFrame } from '../lib/loop';
import { supportsScrollTimeline } from '../lib/env';
import { sfx } from '../lib/sound';

/* XP bar fallback for browsers without scroll-driven animations: one transform write per frame, only while scrolling. */
function useXpFallback(ref, sceneKey) {
  useEffect(() => {
    if (supportsScrollTimeline()) return undefined;
    let stop = null;
    let idle = 0;
    const write = () => {
      const el = ref.current && ref.current.querySelector('.xp-fill');
      if (!el) return;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      el.style.setProperty('--xp', max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)).toFixed(4) : '1');
    };
    const onScroll = () => {
      idle = 0;
      if (!stop) stop = onFrame(() => { write(); if (++idle > 12) { stop = null; return false; } return true; });
    };
    write();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (stop) stop();
    };
  }, [ref, sceneKey]);
}

export default function Hud({ scene, menuOpen, onMenu, sound, onSound, menuButtonRef }) {
  const ref = useRef(null);
  useXpFallback(ref, scene.id);
  const idx = scene.index;

  return (
    <header className="hud" ref={ref}>
      <div className="hud-bg" aria-hidden="true" />
      <div className="wrap hud-row">
        <a href="#home" className="hud-logo" onClick={linkHandler('/')} onMouseEnter={() => sfx('hover')}>SR<span>.</span></a>
        <div className="hud-stage hud-text" aria-hidden="true">
          <b>{scene.num}</b>
          {idx >= 0 && <span className="of text-mute">/ {String(SCENES.length).padStart(2, '0')}</span>}
          <span className="sep" />
          <span className="lbl text-bone-dim">{scene.chrome}</span>
        </div>
        <nav className="hud-nav" aria-label="Primary">
          {SCENES.map(s => (
            <a key={s.id} href={s.path} aria-current={s.id === scene.id ? 'page' : undefined} onClick={linkHandler(s.path)} onMouseEnter={() => sfx('hover')}>
              <i aria-hidden="true">{s.num}</i>{s.label}
            </a>
          ))}
        </nav>
        <div className="hud-actions">
          <button type="button" className="hud-icon hidden md:grid" aria-pressed={sound} aria-label="Sound effects" onClick={onSound}>
            {sound ? <Volume2 size={17} aria-hidden="true" /> : <VolumeX size={17} aria-hidden="true" />}
          </button>
          <a className="btn btn-sm btn-ghost hidden xs:inline-flex" href={GH} target="_blank" rel="noreferrer">GitHub</a>
          <button
            type="button"
            ref={menuButtonRef}
            className="hud-icon burger"
            aria-label="Menu"
            aria-expanded={menuOpen}
            aria-controls="pause-menu"
            onClick={onMenu}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>
      <div className="xp" aria-hidden="true">
        {SCENES.map((s, i) => (
          <span key={s.id} className={i < idx ? 'full' : ''}>
            {i === idx && <i className="xp-fill"><b className="xp-tip" /></i>}
          </span>
        ))}
      </div>
    </header>
  );
}
