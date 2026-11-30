import React from 'react';
import { GH } from '../content';
import { SCENES, linkHandler, prefersReducedMotion } from '../lib/router';
import { sfx } from '../lib/sound';

/* "Continue" prompt at the end of each scene, like the end card of an episode. */
export function NextStage({ scene }) {
  const next = scene.index >= 0 && scene.index < SCENES.length - 1 ? SCENES[scene.index + 1] : SCENES[0];
  const home = next.index === 0;
  return (
    <a href={next.path} className="next" onClick={linkHandler(next.path)} onMouseEnter={() => sfx('hover')}>
      <span className="next-bg" aria-hidden="true" />
      <span className="wrap next-in">
        <span className="block">
          <span className="eyebrow block">{home ? 'Return to title' : 'Next stage'} · {next.num}</span>
          <span className="next-label mt-3 block">{next.label}</span>
        </span>
        <span className="next-tsu kj" aria-hidden="true">つづく</span>
      </span>
    </a>
  );
}

export function SiteFooter() {
  const toTop = e => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };
  return (
    <footer className="site-foot">
      <div className="wrap flex flex-col gap-3 py-6 text-[.8rem] font-semibold tracking-[.06em] text-mute sm:flex-row sm:items-center sm:justify-between">
        <span>© 2026 Sahil Rafiq · Srinagar, India</span>
        <div className="flex gap-6">
          <a href={GH} target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/sahil-rafiq" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="#home" onClick={toTop}>Top ↑</a>
        </div>
      </div>
    </footer>
  );
}
