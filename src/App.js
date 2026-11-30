import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { skills, pinned, fallbackRepos, certs } from './content';
import { useRoute, navigate, SCENES } from './lib/router';
import { fxTier, isFinePointer, isReduced, whenIdle } from './lib/env';
import { setSound, sfx } from './lib/sound';
import { toast } from './lib/toast';
import Hud from './components/Hud';
import PauseMenu from './components/PauseMenu';
import SceneCut from './components/SceneCut';
import Toasts from './components/Toasts';
import { NextStage, SiteFooter } from './components/SceneEnd';
import Home from './scenes/Home';

/* Scenes below the title screen are split into their own chunks and prefetched when the browser is idle. */
const loaders = {
  about: () => import('./scenes/About'),
  skills: () => import('./scenes/Skills'),
  experience: () => import('./scenes/Experience'),
  projects: () => import('./scenes/Projects'),
  certifications: () => import('./scenes/Certifications'),
  contact: () => import('./scenes/Contact'),
  lost: () => import('./scenes/NotFound'),
};
const LazyScene = Object.fromEntries(Object.entries(loaders).map(([id, load]) => [id, lazy(load)]));
const Cursor = lazy(() => import('./components/Cursor'));

const BASE_TITLE = typeof document !== 'undefined' && document.title ? document.title : '';
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const wait = ms => new Promise(r => setTimeout(r, ms));

function MountSignal({ id, onMount }) {
  useEffect(() => { onMount(id); }, [id, onMount]);
  return null;
}

class SceneBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidUpdate(prev) {
    if (prev.sceneKey !== this.props.sceneKey && this.state.failed) this.setState({ failed: false });
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <section className="wrap" style={{ paddingTop: 'calc(var(--hud-h) + 6rem)', paddingBottom: '6rem' }}>
        <p className="eyebrow">Connection lost</p>
        <h2 className="display mt-3 text-5xl" tabIndex={-1} data-heading>Stage failed to load</h2>
        <button type="button" className="btn btn-primary mt-8" onClick={() => window.location.reload()}>Reload</button>
        <MountSignal id={this.props.sceneKey} onMount={this.props.onMount} />
      </section>
    );
  }
}

/* ─── APP ────────────────────────────────────────────────── */
export default function Portfolio() {
  const [open, setOpen] = useState(0);
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');
  const [liveRepos, setLiveRepos] = useState(null);
  const [profile, setProfile] = useState({ skills, certs });
  // presentation only: drives the loading skeleton and the offline notice in the Projects scene
  const [ghState, setGhState] = useState('loading');

  // live GitHub repos (public API, cached 10 min to stay under rate limits)
  useEffect(() => {
    let dead = false;
    const KEY = 'gh-repos-v2';
    const load = async () => {
      try {
        const c = JSON.parse(sessionStorage.getItem(KEY) || 'null');
        if (c && Date.now() - c.t < 600000) { if (!dead) { setLiveRepos(c.d); setGhState('live'); } return; }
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
        if (!dead) setGhState(data.length ? 'live' : 'empty'); // presentation only
      } catch (e) { console.error(e); if (!dead) setGhState('error'); /* presentation only */ }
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

  /* ─── presentation: scenes, transitions, HUD ─────────────── */
  const route = useRoute();
  const [shown, setShown] = useState(() => ({ scene: route.scene, key: route.key }));
  const [menu, setMenu] = useState(false);
  const [sound, setSoundState] = useState(false);
  const [keys, setKeys] = useState(true);
  const [cursor, setCursor] = useState(false);
  const cutRef = useRef(null);
  const menuButtonRef = useRef(null);
  const target = useRef(route);
  const shownKey = useRef(shown.key);
  const busy = useRef(false);
  const waiters = useRef(new Map());
  const mountedKeys = useRef(new Set());
  const bootSent = useRef(false);
  const visited = useRef(new Set());
  target.current = route;

  const onSceneMount = useCallback(key => {
    mountedKeys.current.add(key);
    const w = waiters.current.get(key);
    if (w) { waiters.current.delete(key); w(); }
    if (!bootSent.current) {
      bootSent.current = true;
      if (window.__boot) window.__boot.ready();
      else document.documentElement.classList.add('booted');
    }
  }, []);

  const waitMount = key => new Promise(res => {
    if (mountedKeys.current.has(key)) res();
    else waiters.current.set(key, res);
  });

  const runTransitions = useRef(null);
  runTransitions.current = async () => {
    busy.current = true;
    while (target.current.key !== shownKey.current) {
      const next = target.current;
      if (cutRef.current) await cutRef.current.cover(next.scene);
      shownKey.current = next.key;
      mountedKeys.current.clear();
      const mounted = waitMount(next.key);
      setShown({ scene: next.scene, key: next.key });
      await Promise.race([mounted, wait(6000)]);
      window.scrollTo(0, next.restoreY || 0);
      if (target.current.key !== next.key) continue;
      await wait(isReduced() ? 0 : 140);
      if (target.current.key !== next.key) continue;
      if (cutRef.current) await cutRef.current.reveal();
      const h = document.querySelector('#main [data-heading]');
      if (h) h.focus({ preventScroll: true });
    }
    busy.current = false;
  };

  useEffect(() => {
    if (!busy.current && route.key !== shownKey.current) runTransitions.current();
  }, [route.key]);

  const scene = shown.scene;

  useEffect(() => {
    document.title = scene.id === 'home' || !BASE_TITLE ? BASE_TITLE : `${scene.label} · ${BASE_TITLE}`;
    visited.current.add(scene.id);
    if (visited.current.size === SCENES.length) {
      let seen = false;
      try { seen = sessionStorage.getItem('ach-explorer') === '1'; sessionStorage.setItem('ach-explorer', '1'); } catch (e) { /* ignore */ }
      if (!seen) toast({ title: 'All stages visited', text: 'Every scene explored this session.', icon: 'map' });
    }
  }, [scene]);

  // effect tier + idle prefetch of the other scenes + desktop reticle
  useEffect(() => {
    document.documentElement.dataset.fx = String(fxTier());
    const cancel = whenIdle(() => {
      Object.values(loaders).forEach(load => load().catch(() => {}));
      if (isFinePointer() && fxTier() > 0) setCursor(true);
    }, 3500);
    return cancel;
  }, []);

  // achievement + sound feedback for the existing send states
  useEffect(() => {
    if (status === 'success') {
      sfx('success');
      toast({ title: 'Transmission sent', text: 'Your message is on its way.' });
    } else if (status === 'error') {
      sfx('error');
    }
  }, [status]);

  const soundOn = useRef(false);
  const toggleSound = useCallback(() => {
    const next = !soundOn.current;
    soundOn.current = next;
    setSound(next);
    setSoundState(next);
    if (next) setTimeout(() => sfx('select'), 30);
  }, []);
  const closeMenu = useCallback(() => setMenu(false), []);

  // keyboard: 1–7 jump to a stage (can be switched off in the menu), plus one secret
  useEffect(() => {
    let seq = [];
    const onKey = e => {
      const t = e.target;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length);
      if (seq.join() === KONAMI.join()) {
        seq = [];
        document.documentElement.classList.add('is-secret');
        setTimeout(() => document.documentElement.classList.remove('is-secret'), 1200);
        sfx('secret');
        toast({ title: 'Secret found', text: 'Old habits from the arcade.', icon: 'secret' });
        return;
      }
      if (!keys || menu) return;
      const n = Number(e.key);
      if (n >= 1 && n <= SCENES.length && !e.shiftKey) navigate(SCENES[n - 1].path);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [keys, menu]);

  const id = scene.id;
  const Scene = id === 'home' ? null : LazyScene[id] || LazyScene.lost;
  const props = {
    scene,
    profile,
    allSkills,
    ghExtra,
    open,
    setOpen,
    projectList,
    pinnedCount: pinned.length,
    ghState,
    form,
    setForm,
    status,
    send,
    missing,
  };

  return (
    <>
      <a href="#main" className="skip-link" onClick={e => { e.preventDefault(); const m = document.getElementById('main'); if (m) m.focus(); }}>Skip to content</a>
      <div className="fx-vignette" aria-hidden="true" />
      <div className="fx-grain" aria-hidden="true" />
      <Hud scene={scene} menuOpen={menu} onMenu={() => setMenu(m => !m)} sound={sound} onSound={toggleSound} menuButtonRef={menuButtonRef} />
      <PauseMenu open={menu} onClose={closeMenu} scene={scene} sound={sound} onSound={toggleSound} keys={keys} onKeys={() => setKeys(k => !k)} menuButtonRef={menuButtonRef} />
      <main id="main" tabIndex={-1} data-scene={id}>
        <SceneBoundary sceneKey={shown.key} onMount={onSceneMount}>
          <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
            {Scene ? <Scene {...props} /> : <Home {...props} />}
            <MountSignal id={shown.key} onMount={onSceneMount} />
          </Suspense>
        </SceneBoundary>
        <NextStage scene={scene} />
      </main>
      <SiteFooter />
      <SceneCut ref={cutRef} />
      <div className="fx-impact" aria-hidden="true" />
      <Toasts />
      {cursor && <Suspense fallback={null}><Cursor /></Suspense>}
    </>
  );
}
