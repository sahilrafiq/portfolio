import React, { useEffect, useRef, useState } from 'react';
import { featured, GH } from '../content';
import SceneHeader from '../components/SceneHeader';
import Reveal from '../components/Reveal';
import { usePauseOffscreen } from '../lib/motion';

/* Four frames of a walk cycle drawn as pose keypoints: an original illustration of "gait sequences". */
const J = {
  A: { head: [31, 11], neck: [30, 18], hip: [29, 40], near: [[35, 53], [39, 66], [43, 67]], far: [[24, 54], [18, 64], [21, 68]], armN: [[35, 29], [39, 37]], armF: [[25, 29], [22, 37]] },
  B: { head: [30, 10], neck: [30, 17], hip: [30, 39], near: [[31, 52], [30, 66], [34, 67]], far: [[27, 51], [25, 61], [28, 63]], armN: [[31, 29], [32, 38]], armF: [[28, 29], [27, 38]] },
  C: { head: [31, 11], neck: [30, 18], hip: [29, 40], near: [[24, 54], [18, 64], [21, 68]], far: [[35, 53], [39, 66], [43, 67]], armN: [[25, 29], [22, 37]], armF: [[35, 29], [39, 37]] },
  D: { head: [30, 10], neck: [30, 17], hip: [30, 39], near: [[27, 51], [25, 61], [28, 63]], far: [[31, 52], [30, 66], [34, 67]], armN: [[28, 29], [27, 38]], armF: [[31, 29], [32, 38]] },
};
const pts = (a, list) => [a, ...list].map(p => p.join(',')).join(' ');

function Pose({ f }) {
  const s = [f.neck[0], f.neck[1] + 2];
  return (
    <svg viewBox="0 0 60 80" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="69" x2="56" y2="69" stroke="rgba(243,238,228,.15)" />
      <polyline points={pts(f.hip, f.far)} stroke="rgba(154,160,180,.55)" strokeWidth="2" />
      <polyline points={pts(s, f.armF)} stroke="rgba(154,160,180,.55)" strokeWidth="2" />
      <polyline points={pts(f.neck, [f.hip])} stroke="#F3EEE4" strokeWidth="2.4" />
      <polyline points={pts(f.hip, f.near)} stroke="#F3EEE4" strokeWidth="2.4" />
      <polyline points={pts(s, f.armN)} stroke="#F3EEE4" strokeWidth="2.4" />
      <circle cx={f.head[0]} cy={f.head[1]} r="4.6" stroke="#F3EEE4" strokeWidth="2" />
      <g fill="#3BE8D9">
        {[f.neck, f.hip, ...f.near, ...f.far, ...f.armN, ...f.armF].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r="1.5" />)}
      </g>
    </svg>
  );
}

function GaitStrip() {
  const ref = useRef(null);
  usePauseOffscreen(ref);
  return (
    <div ref={ref} aria-hidden="true">
      <div className="hud-text mb-2 flex justify-between text-mute"><span>Gait sequence</span><span className="text-signal">● 4 frames</span></div>
      <div className="gait">
        {['A', 'B', 'C', 'D'].map((k, i) => (
          <div key={k} style={{ '--i': i }}>
            <Pose f={J[k]} />
            <span className="scan anim" />
            <span className="hud-text absolute bottom-1.5 left-2 text-[.58rem] text-mute">F{String(i + 1).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function SyncStatus({ ghState, slow }) {
  if (ghState === 'live') return <span className="hud-text flex items-center gap-2 text-signal"><span className="live-dot" aria-hidden="true" />Live from GitHub</span>;
  if (ghState === 'loading') return <span className="hud-text flex items-center gap-2 text-mute"><span className="live-dot" aria-hidden="true" />{slow ? 'Still syncing · showing saved list' : 'Syncing with GitHub…'}</span>;
  return <span className="hud-text text-shu-soft">GitHub unreachable · showing saved list</span>;
}

function StageCard({ r, n }) {
  return (
    <a href={r.url} target="_blank" rel="noreferrer" className="stage-card panel panel-hover brackets [--bracket:rgba(243,238,228,.35)] [--bracket-size:10px]">
      <span className="no mb-4 flex items-center justify-between" aria-hidden="true">
        <span>Stage {String(n).padStart(2, '0')}</span>
        <span className="text-[.62rem] tracking-[.2em]">▶ Select</span>
      </span>
      <h3>{r.t} <span className="arr">↗</span></h3>
      <p className="mb-5">{r.d}</p>
      <span className="mt-auto flex flex-wrap gap-1.5">{r.tech.map(t => <span className="tag" key={t}>{t}</span>)}</span>
    </a>
  );
}

export default function Projects({ scene, projectList, pinnedCount, ghState }) {
  // if GitHub is slow, show the bundled list after a moment (the live list still replaces it when it lands)
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    if (ghState !== 'loading') return undefined;
    const t = setTimeout(() => setSlow(true), 3500);
    return () => clearTimeout(t);
  }, [ghState]);
  const loading = ghState === 'loading' && !slow;
  const list = loading ? projectList.slice(0, pinnedCount) : projectList;

  return (
    <section aria-labelledby="projects-title" id="projects">
      <SceneHeader scene={scene} kj="作" title="Projects" text="My flagship ML build, plus more work from GitHub." />
      <div className="wrap pb-24">
        {featured.map((p, i) => (
          <Reveal key={p.title} delay={i * 80}>
            <article className="panel brackets relative grid gap-8 overflow-hidden p-6 md:p-9 lg:grid-cols-[1.15fr_1fr] lg:items-center">
              <span className="kj pointer-events-none absolute -right-4 -top-10 text-[clamp(9rem,22vw,16rem)] text-shu/10" aria-hidden="true">{p.kj}</span>
              <div className="halftone pointer-events-none absolute inset-0 [--ht:rgba(255,75,43,.28)] [--ht-mask:linear-gradient(200deg,#000,transparent_45%)]" aria-hidden="true" />
              <div className="relative">
                <div className="mb-5 flex flex-wrap items-center gap-3">
                  <span className="hud-text bg-shu px-2.5 py-1.5 text-void" aria-hidden="true">★ Flagship</span>
                  <code className="hud-text text-signal">{p.period}</code>
                </div>
                <h3 className="display mb-4 text-[clamp(1.9rem,4.2vw,3.4rem)] leading-[.95]">
                  {p.url ? <a href={p.url} target="_blank" rel="noreferrer" className="transition-colors hover:text-shu">{p.title} <span className="text-shu">↗</span></a> : p.title}
                </h3>
                <p className="prose-ink mb-6 max-w-xl text-[1.02rem]">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5">{p.tech.map(t => <span className="tag" key={t}>{t}</span>)}</div>
              </div>
              <div className="relative"><GaitStrip /></div>
            </article>
          </Reveal>
        ))}

        <div className="mb-5 mt-16 flex flex-wrap items-center justify-between gap-3">
          <p className="eyebrow" aria-hidden="true">Stage list</p>
          <SyncStatus ghState={ghState} slow={slow} />
        </div>
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3" aria-busy={loading}>
          {list.map((r, i) => (
            <Reveal as="li" key={r.t} delay={(i % 3) * 50} className="h-full">
              <StageCard r={r} n={i + 1} />
            </Reveal>
          ))}
          {loading && Array.from({ length: 5 }, (_, i) => (
            <li key={`sk-${i}`} className="panel skeleton min-h-[13rem]" aria-hidden="true">
              <i className="w-1/4" /><i className="mt-6 h-5 w-3/4" /><i className="w-full" /><i className="w-5/6" /><i className="mt-8 w-1/3" />
            </li>
          ))}
        </ul>
        <div className="mt-12 text-center"><a className="btn btn-ghost" href={GH} target="_blank" rel="noreferrer">View all repos on GitHub</a></div>
      </div>
    </section>
  );
}
