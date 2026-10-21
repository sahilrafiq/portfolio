import React, { useState, useEffect, useRef } from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';

/* ─── DATA (synced with Resume 2026) ─────────────────────── */
const skills = {
  "Data & Analytics": ["SQL","Python","Pandas","NumPy","Data Cleaning","Data Validation","Reporting"],
  "Machine Learning": ["TensorFlow","scikit-learn","MediaPipe","RNN"],
  "Frontend": ["React","JavaScript","HTML5","CSS3","Bootstrap","Webflow"],
  "Backend": ["Django","FastAPI","REST APIs"],
  "Databases": ["MySQL","SQLite","Elasticsearch"],
  "Tools": ["Git","GitHub","Docker","AWS","UiPath"],
};

const experience = [
  { title:"Data Analyst Intern", company:"Cyber Spark", period:"Dec 2025 – May 2026", points:[
    "Cleaned, validated and analysed structured datasets to support business reporting and operational decisions",
    "Prepared analytical reports and ran data validation to improve reporting accuracy and consistency",
    "Worked with cross-functional teams to keep datasets reliable and meet day-to-day analytical needs"]},
  { title:"Frontend & Webflow Intern", company:"Propelld", period:"Apr 2025 – Jul 2025", points:[
    "Optimised 4,000+ college pages and 800+ blog pages for SEO, responsiveness and content consistency",
    "Refactored reusable Webflow components and cut inline CSS across large-scale site content",
    "Kept UI consistent across 4,800+ pages with the design and content teams"]},
  { title:"Automation Intern", company:"BriskBold AI & Automation", period:"Nov 2024 – Jan 2025", points:[
    "Built UiPath automation workflows for repetitive business processes",
    "Analysed business requirements, tested workflows and documented the solutions",
    "Reduced manual effort and improved process efficiency through automation"]},
];

const featured = [
  { title:"Smart Fatigue Analysis using Gait Sequences", period:"Dec 2023 – Apr 2024", kj:"疲",
    url:"https://github.com/mohammad-murasif/Smart-Fatigue-Analysis-Of-Workers--Using-Gait-Sequence",
    desc:"Detects worker fatigue from gait sequences at 84% classification accuracy. An end-to-end pipeline: MediaPipe skeletal pose landmarks, an RNN model and a Django app.",
    tech:["Python","Django","MediaPipe","Machine Learning","RNN"] },
];

const repos = [
  { t:"beyond-blogs", d:"AI-powered article enhancement platform that rewrites and upgrades blog content.", tech:["Blade","AI","NLP","Laravel"], g:"beyond-blogs" },
  { t:"fullstack-task-manager", d:"Full-stack app with authentication, task management, search and filtering.", tech:["JavaScript","Node.js","Auth"], g:"fullstack-task-manager" },
  { t:"product-filter-cart", d:"React e-commerce app with real-time product filtering and cart management.", tech:["React","JavaScript","CSS"], g:"product-filter-cart" },
  { t:"kanban-component", d:"Drag-and-drop Kanban board component built with TypeScript and React.", tech:["TypeScript","React"], g:"kanban-component-sahilrafiq" },
  { t:"prompt-engineering-assignment", d:"Prompt engineering techniques and exercises for working with large language models.", tech:["HTML","LLM","JavaScript"], g:"prompt-engineering-assignment" },
  { t:"portfolio", d:"This site: React, deployed on Vercel.", tech:["React","CSS","Vercel"], g:"portfolio" },
];

const pinned = [
  { t:"Mess Management System", d:"Web platform with authentication, meal tracking, expense tracking and automated monthly billing. Cut manual calculations by about 35%.", tech:["Python","Django","Bootstrap"], url:"https://github.com/mohammad-murasif/Mess-Mangement-System" },
];

const fallbackRepos = () => repos.map(r => ({ t: r.t, d: r.d, tech: r.tech, url: `${GH}/${r.g}` }));

const certs = [
  ["Qualcomm Academy","AI Upskilling Certificate: Technical Foundations","2025"],
  ["HP LIFE","Data Science & Analytics","Feb 2026"],
  ["HP LIFE","Agile Project Management","Feb 2026"],
  ["HP LIFE","AI for Beginners","Feb 2026"],
  ["UiPath Academy","Automation Developer Associate","Dec 2024"],
  ["UiPath Academy","Automation Business Analyst Associate","Dec 2024"],
  ["Outskill","Generative AI Mastermind","Aug 2024"],
  ["Red Stag Labs","Full Stack Development","Jun 2023"],
  ["Pantech ProEd","Artificial Intelligence","Oct 2022"],
  ["Pantech ProEd","Data Science","Jul 2022"],
  ["Pantech ProEd","Machine Learning","Jun 2022"],
  ["NIELIT","Python with Data Science & Machine Learning","Jun 2022"],
];

const ticker = ["DATA ANALYSIS","SQL","PYTHON","PANDAS","REPORTING","MACHINE LEARNING","REACT","DJANGO","UIPATH","WEBFLOW"];
const stats = [["3","Internships"],["4,800","Pages optimised"],["84%","ML accuracy"],["12","Certifications"]];
const navItems = ['Home','About','Skills','Experience','Projects','Certifications','Contact'];
const GH = 'https://github.com/sahilrafiq';

/* ─── HELPERS ────────────────────────────────────────────── */
function Reveal({ children, delay = 0, className = '', style }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return <div ref={ref} className={`rv ${on ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms`, ...style }}>{children}</div>;
}

function Heading({ kj, title, text }) {
  return (
    <Reveal>
      <span className="kj2" aria-hidden="true">{kj}</span>
      <h2>{title}</h2>
      {text && <p className="intro-p">{text}</p>}
    </Reveal>
  );
}

/* ─── APP ────────────────────────────────────────────────── */
export default function Portfolio() {
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(0);
  const [menu, setMenu] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const aura = useRef(null);
  const [liveRepos, setLiveRepos] = useState(null);
  const [profile, setProfile] = useState({ skills, certs });

  // live GitHub repos (public API, cached 10 min to stay under rate limits)
  useEffect(() => {
    let dead = false;
    const KEY = 'gh-repos-v2';
    const load = async () => {
      try {
        const c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
        if (c && Date.now() - c.t < 600000) { if (!dead) setLiveRepos(c.d); return; }
      } catch (e) { /* ignore bad cache */ }
      try {
        const res = await fetch('https://api.github.com/users/sahilrafiq/repos?per_page=100&sort=pushed');
        if (!res.ok) throw new Error(`GitHub ${res.status}`);
        const data = (await res.json())
          .filter(r => !r.fork && !r.archived && r.name.toLowerCase() !== 'sahilrafiq' && !(r.topics || []).includes('hidden'))
          .slice(0, 15)
          .map(r => ({ t: r.name, d: r.description || 'No description yet.', pushed: r.pushed_at, tech: [r.language, ...(r.topics || [])].filter(Boolean).slice(0, 5), url: r.homepage && r.homepage.startsWith('http') ? r.homepage : r.html_url }));
        if (data.length && !dead) {
          setLiveRepos(data);
          try { sessionStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d: data })); } catch (e) { /* storage unavailable */ }
        }
      } catch (e) { console.error(e); }
    };
    load();
    return () => { dead = true; };
  }, []);

  // skills + certifications from public/profile.json, read live from GitHub (falls back to the deployed copy)
  useEffect(() => {
    const raw = 'https://raw.githubusercontent.com/sahilrafiq/portfolio';
    const get = u => fetch(u).then(r => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))));
    get(`${raw}/main/public/profile.json`)
      .catch(() => get(`${raw}/master/public/profile.json`))
      .catch(() => get(`${process.env.PUBLIC_URL}/profile.json`))
      .then(j => { if (j && j.skills && Array.isArray(j.certifications)) setProfile({ skills: j.skills, certs: j.certifications }); })
      .catch(() => {});
  }, []);

  const projectList = [...pinned, ...(liveRepos || fallbackRepos())];
  const known = new Set(Object.values(profile.skills).flat().map(s => s.toLowerCase()));
  const ghExtra = [...new Set((liveRepos || []).flatMap(r => r.tech))].filter(t => !known.has(t.toLowerCase())).slice(0, 10);
  const allSkills = ghExtra.length ? { ...profile.skills, "Seen on GitHub": ghExtra } : profile.skills;

  // pointer glow: one transform write per move, no layout work
  useEffect(() => {
    if (window.matchMedia('(pointer:coarse)').matches) return;
    const move = e => { if (aura.current) aura.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; };
    window.addEventListener('pointermove', move, { passive: true });
    return () => window.removeEventListener('pointermove', move);
  }, []);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  // highlight current section in nav
  useEffect(() => {
    const obs = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: '-45% 0px -50% 0px' });
    navItems.forEach(n => { const el = document.getElementById(n.toLowerCase()); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  const go = id => { setMenu(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); };

  const send = async () => {
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) { setStatus('error'); setTimeout(() => setStatus('idle'), 3000); return; }
    setStatus('sending');
    try {
      if (!window.emailjs) {
        await new Promise((res, rej) => {
          const s = document.createElement('script');
          s.src = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js';
          s.onload = res; s.onerror = rej;
          document.head.appendChild(s);
        });
      }
      window.emailjs.init('ECsKjLRRQhM8kQbgT');
      await window.emailjs.send('service_wmo96sm', 'template_k0fv2p8', { from_name: form.name, from_email: form.email, message: form.message, to_name: 'Sahil' });
      setStatus('success');
      setForm({ name: '', email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error(err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
  };
  const missing = !form.name.trim() || !form.email.trim() || !form.message.trim();
  const tickItems = [...ticker, ...ticker];

  return (
    <div>
      <div className="intro" aria-hidden="true"><i /><i /><b>SAHIL RAFIQ</b><u /></div>
      <div className="flash" aria-hidden="true" />
      <div className="aura" ref={aura} aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <div className="vig" aria-hidden="true" />

      {/* NAV */}
      <nav className={`nav ${scrolled ? 's' : ''}`}>
        <a href="#home" className="logo" onClick={e => { e.preventDefault(); go('home'); }}>SR<span>.</span></a>
        <div className="links">
          {navItems.map(n => <button key={n} className={active === n.toLowerCase() ? 'on' : ''} onClick={() => go(n.toLowerCase())}>{n}</button>)}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <a className="btn" href={GH} target="_blank" rel="noreferrer">GitHub</a>
          <button className="burger" aria-label="Menu" onClick={() => setMenu(m => !m)}>{menu ? '✕' : '☰'}</button>
        </div>
        {menu && <div className="mob">{navItems.map(n => <button key={n} onClick={() => go(n.toLowerCase())}>{n}</button>)}</div>}
      </nav>

      {/* HERO */}
      <header id="home" className="hero">
        <div className="speed" aria-hidden="true" />
        <div className="streak" aria-hidden="true" />
        <div style={{ position: 'relative', zIndex: 2, width: '100%', maxWidth: 980 }}>
          <h1 aria-label="Sahil Rafiq"><span><em style={{ animationDelay: '1s' }}>Sahil</em></span><span><em style={{ animationDelay: '1.12s' }}>Rafiq</em></span></h1>
          <div className="role in-d" style={{ animationDelay: '1.3s' }}>Machine Learning / Data Analysis</div>
          <p className="lead in-d" style={{ animationDelay: '1.46s' }}>
            I turn messy datasets into clear reports and machine learning models that support real decisions. I also work as a web developer and full stack developer, building React frontends, Django backends and UiPath automations around the data.
          </p>
          <div className="in-d" style={{ display: 'flex', gap: 12, flexWrap: 'wrap', animationDelay: '1.54s' }}>
            <button className="btn" onClick={() => go('contact')}>Get in touch</button>
            <button className="btn ghost" onClick={() => go('projects')}>View projects</button>
          </div>
          <div className="chips in-d" style={{ animationDelay: '1.62s' }}>
            {[[<Github size={18} />, GH, 'GitHub'], [<Linkedin size={18} />, 'https://linkedin.com/in/sahil-rafiq', 'LinkedIn'], [<Mail size={18} />, 'mailto:sahilrafiq479@gmail.com', 'Email'], [<Phone size={18} />, 'tel:+917889718108', 'Phone']].map(([ic, h, l]) => (
              <a key={l} href={h} aria-label={l} target="_blank" rel="noreferrer">{ic}</a>
            ))}
          </div>
          <div className="stats in-d" style={{ animationDelay: '1.7s' }}>
            {stats.map(([n0, l]) => { const n = l === 'Certifications' ? String(profile.certs.length) : n0; return <div key={l}><b>{n}<i>{n === '84%' ? '' : '+'}</i></b><small>{l}</small></div>; })}
          </div>
        </div>
      </header>

      <div className="tick" aria-hidden="true"><div>{tickItems.map((t, i) => <span key={i}>{t} ◆</span>)}</div></div>

      {/* ABOUT */}
      <section id="about" className="sec">
        <Heading kj="我" title="About" />
        <div className="grid two" style={{ gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'start' }}>
          <Reveal delay={60}>
            <p style={{ color: '#b9b8d4', lineHeight: 1.85, marginBottom: 16 }}>Computer Science graduate with internship experience in data analysis, machine learning, web development and automation. I build scalable web applications and machine learning solutions.</p>
            <p style={{ color: '#b9b8d4', lineHeight: 1.85, marginBottom: 16 }}>Most recently I worked as a Data Analyst Intern at Cyber Spark, cleaning and validating datasets and preparing reports. Before that I optimised thousands of pages at Propelld and built automation workflows at BriskBold.</p>
            <p style={{ color: 'var(--mute)' }}>Srinagar, Jammu &amp; Kashmir, India</p>
          </Reveal>
          <div className="grid">
            {[['Machine Learning & Data Analysis', 'SQL, Python and Pandas for cleaning, validating and reporting on data, plus ML models such as gait-based fatigue detection.'],
              ['Web & Full Stack Development', 'React, Django and REST APIs for building end-to-end web apps, from UI to deployment.'],
              ['B.Tech Computer Science & Engineering', 'Baba Ghulam Shah Badshah University, 2020 – 2024. CGPA 7.6.']].map(([t, d], i) => (
              <Reveal key={t} delay={i * 70}><div className="panel"><h3>{t}</h3><p>{d}</p></div></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="sec alt">
        <Heading kj="技" title="Skills" text="The tools I use most, with data work first." />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(250px,1fr))' }}>
          {Object.entries(allSkills).map(([c, items], i) => (
            <Reveal key={c} delay={i * 50}><div className="panel" style={{ height: '100%' }}>
              <div className="cat">{c}</div>
              {items.map(s => <span className="tag" key={s}>{s}</span>)}
            </div></Reveal>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="sec">
        <Heading kj="歴" title="Experience" />
        <div className="xp">
          {experience.map((x, i) => (
            <Reveal key={x.company} delay={i * 70}>
              <div className={`xi ${open === i ? 'open' : ''}`}>
                <button className="xh" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                  <div><strong>{x.title}</strong><span>{x.company}</span></div>
                  <code>{x.period}</code>
                </button>
                <div className="xb"><div><ul>{x.points.map(p => <li key={p}>{p}</li>)}</ul></div></div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="sec alt">
        <Heading kj="作" title="Projects" text="My flagship ML build, plus more work from GitHub." />
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', marginBottom: 14 }}>
          {featured.map((p, i) => (
            <Reveal key={p.title} delay={i * 80}><div className="panel" style={{ height: '100%', padding: 28, overflow: 'hidden' }}>
              <span aria-hidden="true" style={{ position: 'absolute', right: 10, top: -14, font: '800 7rem var(--kanji)', color: 'rgba(62,168,255,.09)' }}>{p.kj}</span>
              <code style={{ font: '.68rem var(--mono)', color: 'var(--blue)' }}>{p.period}</code>
              <h3 style={{ fontSize: '1.2rem', margin: '10px 0' }}>{p.url ? <a href={p.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none' }}>{p.title} <span style={{ color: 'var(--blue)' }}>↗</span></a> : p.title}</h3>
              <p style={{ marginBottom: 16 }}>{p.desc}</p>
              {p.tech.map(t => <span className="tag" key={t}>{t}</span>)}
            </div></Reveal>
          ))}
        </div>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(270px,1fr))' }}>
          {projectList.map((r, i) => (
            <Reveal key={r.t} delay={i * 50}>
              <a href={r.url} target="_blank" rel="noreferrer" style={{ textDecoration: 'none', display: 'block', height: '100%' }}>
                <div className="panel" style={{ height: '100%' }}>
                  <h3>{r.t} <span style={{ color: 'var(--blue)' }}>↗</span></h3>
                  <p style={{ marginBottom: 12 }}>{r.d}</p>
                  {r.tech.map(t => <span className="tag" key={t}>{t}</span>)}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 34 }}><a className="btn ghost" href={GH} target="_blank" rel="noreferrer">View all repos on GitHub</a></div>
      </section>

      {/* CERTIFICATIONS */}
      <section id="certifications" className="sec" style={{ paddingInline: 0 }}>
        <div style={{ paddingInline: '5vw' }}><Heading kj="証" title="Certifications" text="Verified training across data science, AI, automation and full stack development." /></div>
        <div className="cm"><div>
          {[...profile.certs, ...profile.certs].map(([o, n, d], i) => <div className="cc" key={i}><small>{o}</small><b>{n}</b><i>{d}</i></div>)}
        </div></div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="sec alt">
        <Heading kj="連" title="Contact" text="Open to machine learning, data analysis, web developer and full stack roles. Send a message and I'll reply soon." />
        <div className="grid two" style={{ gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}>
          <Reveal>
            {[[<Mail size={17} />, 'Email', 'sahilrafiq479@gmail.com', 'mailto:sahilrafiq479@gmail.com'],
              [<Phone size={17} />, 'Phone', '+91 78897 18108', 'tel:+917889718108'],
              [<Linkedin size={17} />, 'LinkedIn', 'linkedin.com/in/sahil-rafiq', 'https://linkedin.com/in/sahil-rafiq'],
              [<Github size={17} />, 'GitHub', 'github.com/sahilrafiq', GH]].map(([ic, l, v, h]) => (
              <a key={l} className="cl" href={h} target="_blank" rel="noreferrer">
                <span style={{ color: 'var(--blue)' }}>{ic}</span><div><strong style={{ fontSize: '.86rem' }}>{l}</strong><small>{v}</small></div>
              </a>
            ))}
          </Reveal>
          <Reveal delay={90}>
            <input className="f" placeholder="Your name" aria-label="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            <input className="f" type="email" placeholder="Your email" aria-label="Your email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            <textarea className="f" placeholder="Tell me about your project or role" aria-label="Message" style={{ minHeight: 120, resize: 'vertical' }} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
            {status === 'success' && <div className="msg ok">Message sent. I'll get back to you soon.</div>}
            {status === 'error' && <div className="msg er">{missing ? 'Fill in all fields.' : 'Sending failed. Email me directly instead.'}</div>}
            <button className="btn" onClick={send} disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</button>
          </Reveal>
        </div>
      </section>

      <footer>
        <span>© 2026 Sahil Rafiq · Srinagar, India</span>
        <div><a href={GH} target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com/in/sahil-rafiq" target="_blank" rel="noreferrer">LinkedIn</a><a href="#home">Top ↑</a></div>
      </footer>
    </div>
  );
}
