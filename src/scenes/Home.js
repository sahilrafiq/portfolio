import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Github, Linkedin, Mail, Phone, ChevronDown, ArrowUpRight, UserRound, Network, ScrollText, LayoutGrid, Award, Radio } from 'lucide-react';
import { GH, stats, ticker } from '../content';
import { SCENES, linkHandler, prefersReducedMotion } from '../lib/router';
import { fxTier, fxForced, whenIdle } from '../lib/env';
import { useMagnetic, usePointerParallax, usePauseOffscreen } from '../lib/motion';
import { sfx } from '../lib/sound';
import Reveal from '../components/Reveal';

const InkSky = lazy(() => import('../effects/InkSky'));
const ICONS = { about: UserRound, skills: Network, experience: ScrollText, projects: LayoutGrid, certifications: Award, contact: Radio };

function StagePanel({ s, i }) {
  const Icon = ICONS[s.id];
  return (
    <Reveal delay={i * 60} className="h-full">
      <a href={s.path} className="sp h-full" onClick={linkHandler(s.path)} onMouseEnter={() => sfx('hover')}>
        <span className="sp-face" aria-hidden="true">
          <span className="halftone" />
          <span className="focus-lines" style={{ '--fx': '80%', '--fy': '20%' }} />
        </span>
        <span className="sp-kj kj" aria-hidden="true">{s.kj}</span>
        <span className="sp-num hud-text flex items-center gap-2 text-mute" aria-hidden="true">
          <Icon size={15} className="text-signal" />{s.num}
        </span>
        <span className="sp-label">{s.label}</span>
        <span className="hud-text mt-2 text-mute" aria-hidden="true">{s.chrome}</span>
        <span className="sp-go" aria-hidden="true"><ArrowUpRight size={18} /></span>
        <span className="sp-flash" aria-hidden="true" />
      </a>
    </Reveal>
  );
}

export default function Home({ scene, profile }) {
  const hero = useRef(null);
  const tick = useRef(null);
  const primary = useMagnetic();
  const secondary = useMagnetic();
  const [sky, setSky] = useState(false);
  const [rest, setRest] = useState(false);
  usePointerParallax(hero);
  usePauseOffscreen(tick, rest);

  // below-the-fold parts mount right after the first paint, so the title card paints with less work
  useEffect(() => {
    let t = 0;
    const id = requestAnimationFrame(() => { t = setTimeout(() => setRest(true), 0); });
    return () => { cancelAnimationFrame(id); clearTimeout(t); };
  }, []);

  // the WebGL sky is optional polish: it loads after first paint, on capable devices only
  useEffect(() => {
    if (fxTier() === 0 && !fxForced()) return undefined;
    return whenIdle(() => setSky(true), 2500);
  }, []);

  const tickItems = [...ticker, ...ticker];
  const toStages = e => {
    e.preventDefault();
    const el = document.getElementById('stage-select');
    if (el) el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  };

  return (
    <>
      <section ref={hero} className="hero" aria-labelledby="hero-title">
        <div className="hero-sky" aria-hidden="true" />
        {sky && <Suspense fallback={null}><InkSky /></Suspense>}
        <div className="hero-lines focus-lines is-set" aria-hidden="true" />
        <div className="hero-ht halftone" aria-hidden="true" />
        {rest && <span className="hero-kj kj" aria-hidden="true">開幕</span>}
        <div className="hero-frame brackets" aria-hidden="true">
          <span className="tc hud-text">{scene.num} · {scene.chrome}</span>
        </div>

        <div className="hero-cam w-full">
          <div className="wrap hero-content">
            <div className="min-w-0">
              <div className="relative" style={{ transform: 'translate3d(calc(var(--px, 0) * -10px), calc(var(--py, 0) * -6px), 0)' }}>
                <span className="hero-slash" aria-hidden="true" />
                <h1 id="hero-title" className="hero-title" aria-label="Sahil Rafiq" tabIndex={-1} data-heading>
                  <span><em style={{ '--i': 0 }}>Sahil</em></span>
                  <span><em style={{ '--i': 1 }} data-text="Rafiq">Rafiq</em></span>
                </h1>
              </div>
              <div className="hero-role" data-in="" style={{ '--i': 1 }}>Machine Learning / Data Analysis</div>
              <p className="hero-lead" data-in="" style={{ '--i': 2 }}>
                I turn messy datasets into clear reports and machine learning models that support real decisions. I also work as a web developer and full stack developer, building React frontends, Django backends and UiPath automations around the data.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5" data-in="" style={{ '--i': 3 }}>
                <a ref={primary} href="/contact" className="btn btn-primary" onClick={linkHandler('/contact')} onMouseEnter={() => sfx('hover')}>Get in touch</a>
                <a ref={secondary} href="/projects" className="btn btn-ghost" onClick={linkHandler('/projects')} onMouseEnter={() => sfx('hover')}>View projects</a>
                <span className="flex gap-3 lg:ml-2">
                  {[[<Github size={18} />, GH, 'GitHub'], [<Linkedin size={18} />, 'https://linkedin.com/in/sahil-rafiq', 'LinkedIn'], [<Mail size={18} />, 'mailto:sahilrafiq479@gmail.com', 'Email'], [<Phone size={18} />, 'tel:+917889718108', 'Phone']].map(([ic, h, l]) => (
                    <a key={l} className="chip" href={h} aria-label={l} target="_blank" rel="noreferrer">{ic}</a>
                  ))}
                </span>
              </div>
            </div>
            <div className="stats" data-in="" style={{ '--i': 4 }}>
              {stats.map(([n0, l]) => { const n = l === 'Certifications' ? String(profile.certs.length) : n0; return <div key={l}><b>{n}<i>{n === '84%' ? '' : '+'}</i></b><small>{l}</small></div>; })}
            </div>
          </div>
        </div>

        <a href="#stage-select" className="press-start hud-text" onClick={toStages}>
          <span>Press Start</span>
          <ChevronDown size={16} aria-hidden="true" />
        </a>
      </section>

      {rest && (
      <>
      <div ref={tick} className="ticker" aria-hidden="true">
        <div className="band band-b"><div>{[...tickItems, ...tickItems].map((t, i) => <span key={i}>{t} ◆</span>)}</div></div>
        <div className="band band-a"><div>{[...tickItems, ...tickItems].map((t, i) => <span key={i}>{t} ◆</span>)}</div></div>
      </div>

      <section id="stage-select" className="wrap scroll-mt-24 pb-24 pt-14 md:pb-32" aria-labelledby="stage-select-title">
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow mb-3" aria-hidden="true">Choose a scene</p>
            <h2 id="stage-select-title" className="display text-[clamp(2.4rem,7vw,4.6rem)] leading-[.9]">Stage Select</h2>
          </div>
          <p className="hud-text hidden text-mute [@media(hover:hover)]:block" aria-hidden="true">Tip · keys 1–7 jump between stages</p>
        </Reveal>
        <div className="stage-grid">
          {SCENES.slice(1).map((s, i) => <StagePanel key={s.id} s={s} i={i} />)}
        </div>
      </section>
      </>
      )}
    </>
  );
}
