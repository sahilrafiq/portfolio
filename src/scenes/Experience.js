import React from 'react';
import { ChevronRight } from 'lucide-react';
import { experience } from '../content';
import SceneHeader from '../components/SceneHeader';
import Reveal from '../components/Reveal';

/* Quest log: same accordion as before (first role open, click toggles), restyled as quest entries. */
export default function Experience({ scene, open, setOpen }) {
  return (
    <section aria-labelledby="experience-title" id="experience">
      <SceneHeader scene={scene} kj="歴" title="Experience" />
      <div className="wrap pb-24">
        <ol className="relative grid gap-4">
          {experience.map((x, i) => (
            <Reveal as="li" key={x.company} delay={i * 70}>
              <div className={`quest panel p-0 ${open === i ? 'is-open' : ''}`}>
                <span className="quest-bar" aria-hidden="true" />
                <button type="button" className="quest-head" aria-expanded={open === i} aria-controls={`quest-${i}`} onClick={() => setOpen(open === i ? null : i)}>
                  <span className="quest-id" aria-hidden="true">Q{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex items-start justify-between gap-4">
                    <span><strong>{x.title}</strong><span className="co">{x.company}</span></span>
                    <ChevronRight size={20} className="quest-chev mt-1 shrink-0 md:hidden" aria-hidden="true" />
                  </span>
                  <span className="col-start-2 flex items-center gap-4 md:col-start-auto">
                    <code>{x.period}</code>
                    <ChevronRight size={20} className="quest-chev hidden shrink-0 md:block" aria-hidden="true" />
                  </span>
                </button>
                <div id={`quest-${i}`} className="quest-body" hidden={open !== i}>
                  <ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
