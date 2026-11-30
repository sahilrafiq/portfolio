import React from 'react';
import { Trophy, Sparkles, Map as MapIcon } from 'lucide-react';
import { useToasts, dismiss } from '../lib/toast';

const ICONS = { trophy: Trophy, secret: Sparkles, map: MapIcon };

export default function Toasts() {
  const items = useToasts();
  return (
    <div className="toasts" role="status" aria-live="polite">
      {items.map(t => {
        const Icon = ICONS[t.icon] || Trophy;
        return (
          <div key={t.id} className={`toast ${t.out ? 'is-out' : ''}`} onClick={() => dismiss(t.id)}>
            <span className="toast-ic" aria-hidden="true"><Icon size={18} /></span>
            <span>
              <span className="hud-text block text-gold">Achievement unlocked</span>
              <span className="mt-1 block font-bold text-bone">{t.title}</span>
              {t.text && <span className="block text-sm text-mute">{t.text}</span>}
            </span>
          </div>
        );
      })}
    </div>
  );
}
