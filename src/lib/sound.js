/*
 * UI sound effects synthesised with WebAudio (no audio files). Off by default; the AudioContext is only
 * created after the visitor switches sound on, which is itself a user gesture.
 */
let ctx = null;
let master = null;
let noise = null;
let enabled = false;
let lastHover = 0;

function audio() {
  if (!ctx) {
    const AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

export function setSound(on) {
  enabled = on;
  if (on) audio();
  else if (ctx && ctx.state === 'running') ctx.suspend();
}

function tone(c, t, freq, dur, vol, type = 'square', slideTo) {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.03);
}

function whoosh(c, t) {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  const src = c.createBufferSource();
  const f = c.createBiquadFilter();
  const g = c.createGain();
  src.buffer = noise;
  f.type = 'bandpass';
  f.Q.value = 1.4;
  f.frequency.setValueAtTime(500, t);
  f.frequency.exponentialRampToValueAtTime(3800, t + 0.32);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(0.22, t + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
  src.connect(f).connect(g).connect(master);
  src.start(t);
  src.stop(t + 0.42);
}

export function sfx(kind) {
  if (!enabled) return;
  const c = audio();
  if (!c) return;
  const t = c.currentTime + 0.005;
  switch (kind) {
    case 'hover': {
      const now = performance.now();
      if (now - lastHover < 70) return;
      lastHover = now;
      tone(c, t, 1480, 0.03, 0.05);
      break;
    }
    case 'select':
      tone(c, t, 660, 0.05, 0.07);
      tone(c, t + 0.05, 990, 0.08, 0.07);
      break;
    case 'cut':
      whoosh(c, t);
      break;
    case 'success':
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => tone(c, t + i * 0.075, f, 0.16, 0.08, 'triangle'));
      break;
    case 'error':
      tone(c, t, 180, 0.22, 0.09, 'sawtooth', 90);
      break;
    case 'secret':
      [392, 523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => tone(c, t + i * 0.06, f, 0.12, 0.07));
      break;
    default:
  }
}
