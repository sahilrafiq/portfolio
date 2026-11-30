import React from 'react';
import { SCENES, linkHandler } from '../lib/router';

/* 404: interface chrome only. */
export default function NotFound() {
  return (
    <section className="relative overflow-clip" aria-labelledby="lost-title">
      <div className="focus-lines pointer-events-none absolute inset-[-20%] [--fl-in:8%] [--fl-out:60%]" aria-hidden="true" />
      <div className="wrap relative pb-24 pt-[calc(var(--hud-h)+3rem)] md:pt-[calc(var(--hud-h)+5rem)]">
        <div className="flex items-start gap-4">
          <div className="lost-num" aria-hidden="true">
            <span>404</span>
            <span className="g g1">404</span>
            <span className="g g2">404</span>
          </div>
          <span className="kj mt-2 text-[clamp(1.6rem,5vw,3.4rem)] text-shu [writing-mode:vertical-rl]" aria-hidden="true">迷子</span>
        </div>
        <p className="eyebrow mt-6" aria-hidden="true">Game over?</p>
        <h2 id="lost-title" className="display mt-3 text-[clamp(2.2rem,6vw,4.5rem)] leading-[.95]" tabIndex={-1} data-heading>Stage not found</h2>
        <p className="mt-4 max-w-xl text-mute">This path doesn't lead to any stage. Continue from the title screen or pick a stage below.</p>
        <a href="/" className="btn btn-primary mt-8" onClick={linkHandler('/')}>Continue</a>
        <nav aria-label="Stages" className="mt-12 flex flex-wrap gap-2">
          {SCENES.map(s => (
            <a key={s.id} href={s.path} className="tag min-h-[2.75rem] px-4 hover:border-shu hover:text-bone" onClick={linkHandler(s.path)}>
              <span className="mr-2 text-signal" aria-hidden="true">{s.num}</span>{s.label}
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
