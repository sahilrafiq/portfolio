import React, { useRef } from 'react';
import { MapPin } from 'lucide-react';
import SceneHeader from '../components/SceneHeader';
import Reveal from '../components/Reveal';
import { usePauseOffscreen } from '../lib/motion';

/* Original emblem: an "SR" crest inside rotating HUD rings (the rings rotate as HTML layers, so it stays on the compositor). */
function Crest() {
  const ref = useRef(null);
  usePauseOffscreen(ref);
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[19rem]" aria-hidden="true">
      <svg className="anim absolute inset-0 h-full w-full animate-spin-slow" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="96" stroke="rgba(243,238,228,.22)" strokeDasharray="1.5 6" />
        <path d="M100 4v10M100 186v10M4 100h10M186 100h10" stroke="#3BE8D9" strokeWidth="2" />
      </svg>
      <svg className="anim absolute inset-[9%] h-[82%] w-[82%] animate-spin-slow [animation-direction:reverse] [animation-duration:40s]" viewBox="0 0 200 200" fill="none">
        <circle cx="100" cy="100" r="94" stroke="#FF4B2B" strokeWidth="2" strokeDasharray="150 24 46 24 60 24" opacity=".85" />
      </svg>
      <svg className="absolute inset-[20%] h-[60%] w-[60%]" viewBox="0 0 200 200">
        <polygon points="100,6 182,53 182,147 100,194 18,147 18,53" fill="#141823" stroke="rgba(243,238,228,.55)" strokeWidth="2" />
        <polygon points="100,26 165,63 165,137 100,174 35,137 35,63" fill="none" stroke="rgba(255,75,43,.5)" strokeWidth="1" />
        <g fill="rgba(255,75,43,.35)">
          {Array.from({ length: 6 }, (_, r) => Array.from({ length: 6 - r }, (__, c) => (
            <circle key={`${r}-${c}`} cx={128 + c * 8 + r * 4} cy={150 - r * 7} r={1.6 - r * 0.15} />
          )))}
        </g>
        <text x="100" y="124" textAnchor="middle" fontFamily="Anton, 'Anton Fallback', Impact, sans-serif" fontSize="74" fill="#F3EEE4" transform="skewX(-8) translate(17 0)">SR</text>
      </svg>
    </div>
  );
}

const roles = [['Machine Learning & Data Analysis', 'SQL, Python and Pandas for cleaning, validating and reporting on data, plus ML models such as gait-based fatigue detection.'],
  ['Web & Full Stack Development', 'React, Django and REST APIs for building end-to-end web apps, from UI to deployment.'],
  ['B.Tech Computer Science & Engineering', 'Baba Ghulam Shah Badshah University, 2020 – 2024. CGPA 7.6.']];

export default function About({ scene }) {
  return (
    <section aria-labelledby="about-title" id="about">
      <SceneHeader scene={scene} kj="我" title="About" />
      <div className="wrap grid gap-4 pb-24 lg:grid-cols-12 lg:gap-6">
        <Reveal delay={60} className="lg:col-span-7">
          <div className="panel brackets h-full p-6 md:p-9">
            <p className="eyebrow mb-6" aria-hidden="true">Profile</p>
            <p className="mb-6 text-[clamp(1.15rem,2vw,1.5rem)] font-semibold leading-[1.5] text-bone">Computer Science graduate with internship experience in data analysis, machine learning, web development and automation. I build scalable web applications and machine learning solutions.</p>
            <p className="prose-ink mb-8 text-[1.05rem]">Most recently I worked as a Data Analyst Intern at Cyber Spark, cleaning and validating datasets and preparing reports. Before that I optimised thousands of pages at Propelld and built automation workflows at BriskBold.</p>
            <p className="flex items-center gap-2 border-t border-line pt-5 text-mute"><MapPin size={16} className="shrink-0 text-shu" aria-hidden="true" />Srinagar, Jammu &amp; Kashmir, India</p>
          </div>
        </Reveal>
        <Reveal delay={120} className="hidden items-center justify-center lg:col-span-5 lg:flex">
          <Crest />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-3 lg:col-span-12">
          {roles.map(([t, d], i) => (
            <Reveal key={t} delay={i * 70} className="h-full">
              <div className="panel panel-hover h-full">
                <span className="display mb-4 block text-3xl leading-none text-shu" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3><p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
