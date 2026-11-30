/*
 * Minimal History API router. The host (Vercel, CRA preset) serves index.html for unknown paths,
 * so every scene has a real, shareable URL. Old single-page anchors (/#projects, #home) still resolve.
 */
import { useSyncExternalStore } from 'react';
import { navItems } from '../content';

const KANJI = { about: '我', skills: '技', experience: '歴', projects: '作', certifications: '証', contact: '連' };
// interface chrome only: game-style names for each scene
const CHROME = {
  home: 'Title Screen',
  about: 'Character Profile',
  skills: 'Skill Tree',
  experience: 'Quest Log',
  projects: 'Level Select',
  certifications: 'Achievements',
  contact: 'Comms',
};

export const SCENES = navItems.map((label, i) => {
  const id = label.toLowerCase();
  return { id, label, path: id === 'home' ? '/' : `/${id}`, index: i, num: String(i + 1).padStart(2, '0'), kj: KANJI[id] || '', chrome: CHROME[id] };
});
export const NOT_FOUND = { id: 'lost', label: 'Not found', path: null, index: -1, num: '404', kj: '迷', chrome: 'Stage not found' };
export const sceneById = id => SCENES.find(s => s.id === id) || NOT_FOUND;

const BASE = (process.env.PUBLIC_URL || '').replace(/\/$/, '');

function strip(pathname) {
  let p = pathname || '/';
  if (BASE && p.toLowerCase().startsWith(BASE.toLowerCase())) p = p.slice(BASE.length) || '/';
  p = p.toLowerCase().replace(/\/index\.html$/, '/');
  if (p.length > 1) p = p.replace(/\/+$/, '');
  return p || '/';
}

function resolve(loc) {
  const hash = decodeURIComponent((loc.hash || '').replace(/^#\/?/, '')).toLowerCase();
  const legacy = hash && SCENES.find(s => s.id === hash);
  if (legacy) return { scene: legacy, legacy: true };
  const path = strip(loc.pathname);
  return { scene: SCENES.find(s => s.path === path) || NOT_FOUND, legacy: false };
}

let snapshot = null;
let rawKey = '';
let restoreY = 0;
const listeners = new Set();

function read() {
  const loc = window.location;
  const raw = loc.pathname + loc.hash;
  if (raw !== rawKey || !snapshot) {
    const { scene, legacy } = resolve(loc);
    if (legacy) {
      // canonicalise /#projects -> /projects without adding a history entry
      window.history.replaceState(window.history.state, '', BASE + scene.path + loc.search);
    }
    rawKey = window.location.pathname + window.location.hash;
    // the key identifies the scene, so in-page anchors (#main) never trigger a scene change
    const key = scene.path || `404:${strip(window.location.pathname)}`;
    if (!snapshot || snapshot.key !== key) snapshot = { scene, key, restoreY };
    restoreY = 0;
  }
  return snapshot;
}

const emit = () => listeners.forEach(l => l());

function onPop(e) {
  restoreY = (e.state && typeof e.state.y === 'number') ? e.state.y : 0;
  emit();
}

function subscribe(fn) {
  if (!listeners.size) window.addEventListener('popstate', onPop);
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
    if (!listeners.size) window.removeEventListener('popstate', onPop);
  };
}

if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
  // remember the scroll position on the current entry so Back/Forward land where the visitor left off
  let t = 0;
  window.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => {
      try { window.history.replaceState({ ...(window.history.state || {}), y: Math.round(window.scrollY) }, ''); } catch (e) { /* ignore */ }
    }, 180);
  }, { passive: true });
}

export function navigate(path) {
  const target = BASE + path;
  if (strip(window.location.pathname) === strip(target) && !window.location.hash) return false;
  try { window.history.replaceState({ ...(window.history.state || {}), y: window.scrollY }, ''); } catch (e) { /* ignore */ }
  window.history.pushState({ y: 0 }, '', target);
  restoreY = 0;
  emit();
  return true;
}

export const useRoute = () => useSyncExternalStore(subscribe, read, read);

// Lets plain anchors (href="/about", href="#home") use client-side navigation while keeping
// middle-click, modifier-click and "open in new tab" behaviour.
export function linkHandler(path, after) {
  return e => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (!navigate(path)) window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
    if (after) after();
  };
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
