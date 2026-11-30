import React from 'react';
import SceneHeader from '../components/SceneHeader';
import Reveal from '../components/Reveal';

/* Skill tree: each category is a branch, each skill a node. No levels or ratings, only the listed skills. */
export default function Skills({ scene, allSkills }) {
  return (
    <section aria-labelledby="skills-title" id="skills">
      <SceneHeader scene={scene} kj="技" title="Skills" text="The tools I use most, with data work first." />
      <div className="wrap pb-24">
        <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(allSkills).map(([c, items], i) => {
            const live = c === 'Seen on GitHub';
            return (
              <Reveal key={c} delay={(i % 3) * 60} className="branch">
                <div className="branch-head">
                  <span className="node" aria-hidden="true" />
                  <span className="display text-sm tracking-[.14em] text-mute" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="display text-[1.6rem] leading-none tracking-[.03em] text-bone">{c}</h3>
                  {live && <span className="live-dot ml-1" aria-hidden="true" />}
                </div>
                <ul className="leaves">
                  {items.map(s => <li key={s}><span className="tag">{s}</span></li>)}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
