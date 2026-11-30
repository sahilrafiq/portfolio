import React from 'react';
import SceneHeader from '../components/SceneHeader';
import Reveal from '../components/Reveal';

/* Original medal glyph for each certification tile. */
function Medal() {
  return (
    <svg className="medal" viewBox="0 0 48 48" aria-hidden="true">
      <polygon points="24,2 43,13 43,35 24,46 5,35 5,13" fill="#1C2130" stroke="#FFC24B" strokeWidth="2" />
      <polygon points="24,9 37,16.5 37,31.5 24,39 11,31.5 11,16.5" fill="none" stroke="rgba(255,194,75,.35)" strokeWidth="1" />
      <path d="M24 14.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L24 29.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" fill="#FFC24B" />
    </svg>
  );
}

export default function Certifications({ scene, profile }) {
  return (
    <section aria-labelledby="certifications-title" id="certifications">
      <SceneHeader scene={scene} kj="証" title="Certifications" text="Verified training across data science, AI, automation and full stack development." />
      <div className="wrap pb-24">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {profile.certs.map(([o, n, d], i) => (
            <Reveal as="li" key={i} delay={(i % 4) * 60} className="ach panel panel-hover">
              <Medal />
              <div className="min-w-0">
                <small className="hud-text block text-signal">{o}</small>
                <b className="mt-2 block font-bold leading-snug text-bone">{n}</b>
                <i className="hud-text mt-2 block not-italic text-mute">{d}</i>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
