/* Tiny store for achievement-style toasts. */
import { useSyncExternalStore } from 'react';

let items = [];
const listeners = new Set();
const emit = () => listeners.forEach(l => l());
let seq = 0;

export function dismiss(id) {
  items = items.map(t => (t.id === id ? { ...t, out: true } : t));
  emit();
  setTimeout(() => {
    items = items.filter(t => t.id !== id);
    emit();
  }, 320);
}

export function toast({ title, text, icon = 'trophy', ttl = 4600 }) {
  const id = ++seq;
  items = [...items.slice(-2), { id, title, text, icon, out: false }];
  emit();
  setTimeout(() => dismiss(id), ttl);
  return id;
}

export const useToasts = () =>
  useSyncExternalStore(
    fn => { listeners.add(fn); return () => listeners.delete(fn); },
    () => items,
    () => items
  );
