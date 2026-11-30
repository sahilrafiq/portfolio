import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { isReduced } from '../lib/env';
import { sfx } from '../lib/sound';

/*
 * Scene transition: three diagonal manga panels wipe across, an eyecatch card names the next stage,
 * then the panels clear to the left with a two-frame impact flash. Web Animations API, transform/opacity only.
 */
const EASE = 'cubic-bezier(.76,0,.24,1)';
const SNAP = 'cubic-bezier(.2,.9,.1,1)';
const SKEW = 'skewX(-14deg)';

const SceneCut = forwardRef(function SceneCut(_, ref) {
  const root = useRef(null);
  const state = useRef('idle');
  const anims = useRef([]);

  const q = sel => root.current.querySelector(sel);
  const play = (el, frames, opts) => {
    const a = el.animate(frames, { fill: 'both', ...opts });
    anims.current.push(a);
    return a;
  };
  const clear = () => {
    anims.current.forEach(a => a.cancel());
    anims.current = [];
  };

  useImperativeHandle(ref, () => ({
    cover(scene) {
      const el = root.current;
      if (!el || typeof el.animate !== 'function') return Promise.resolve();
      q('.cut-num').textContent = scene.num;
      q('.cut-label').textContent = scene.label;
      q('.cut-chrome').textContent = scene.chrome;
      q('.cut-kj').textContent = scene.kj;
      if (state.current === 'covered') return Promise.resolve();
      clear();
      el.classList.add('is-active');
      state.current = 'covering';
      if (isReduced()) {
        const a = play(q('.cut-p3'), [{ transform: 'none', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 160, easing: 'linear' });
        return a.finished.then(() => { state.current = 'covered'; }, () => {});
      }
      sfx('cut');
      const panels = ['.cut-p1', '.cut-p2', '.cut-p3'].map(q);
      const runs = panels.map((p, i) => play(p, [
        { transform: `translate3d(105%,0,0) ${SKEW}` },
        { transform: `translate3d(0,0,0) ${SKEW}` },
      ], { duration: 300, delay: i * 45, easing: EASE }));
      play(q('.cut-top'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 260, delay: 60, easing: EASE });
      play(q('.cut-bot'), [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], { duration: 260, delay: 60, easing: EASE });
      play(q('.cut-card'), [
        { opacity: 0, transform: 'translate3d(2.5rem,0,0)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 260, delay: 200, easing: SNAP });
      return Promise.all(runs.map(a => a.finished)).then(() => { state.current = 'covered'; }, () => {});
    },

    reveal() {
      const el = root.current;
      if (!el || typeof el.animate !== 'function') return Promise.resolve();
      state.current = 'revealing';
      if (isReduced()) {
        clear();
        const a = play(q('.cut-p3'), [{ transform: 'none', opacity: 1 }, { transform: 'none', opacity: 0 }], { duration: 220, easing: 'linear' });
        return a.finished.then(() => { clear(); el.classList.remove('is-active'); state.current = 'idle'; }, () => {});
      }
      clear();
      const hold = [{ transform: `translate3d(0,0,0) ${SKEW}` }, { transform: `translate3d(-105%,0,0) ${SKEW}` }];
      const runs = ['.cut-p3', '.cut-p2', '.cut-p1'].map((s, i) => play(q(s), hold, { duration: 360, delay: 40 + i * 45, easing: EASE }));
      play(q('.cut-card'), [{ opacity: 1 }, { opacity: 0, transform: 'translate3d(-2rem,0,0)' }], { duration: 160, easing: 'ease-in' });
      play(q('.cut-flash'), [{ opacity: 0 }, { opacity: 0.16 }, { opacity: 0 }], { duration: 150, delay: 60, easing: 'steps(3)' });
      play(q('.cut-top'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 320, delay: 160, easing: EASE });
      play(q('.cut-bot'), [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], { duration: 320, delay: 160, easing: EASE });
      return Promise.all(runs.map(a => a.finished)).then(() => {
        clear();
        el.classList.remove('is-active');
        state.current = 'idle';
      }, () => {});
    },
  }), []);

  return (
    <div ref={root} className="cut" aria-hidden="true">
      <i className="cut-p cut-p1" />
      <i className="cut-p cut-p2" />
      <i className="cut-p cut-p3" />
      <i className="cut-bar cut-top" />
      <i className="cut-bar cut-bot" />
      <div className="cut-card">
        <span className="cut-kj kj" />
        <span className="cut-num" />
        <b className="cut-label" />
        <span className="cut-chrome hud-text text-mute" />
      </div>
      <i className="cut-flash" />
    </div>
  );
});

export default SceneCut;
