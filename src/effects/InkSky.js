import React, { useEffect, useRef } from 'react';
import { onFrame } from '../lib/loop';
import { fxTier, fxForced, isFinePointer, isReduced } from '../lib/env';

/*
 * Title-screen sky: one full-screen fragment shader (graded sky, drifting mist, god rays, ember glow, grain).
 * The WebGL context lives in a worker through OffscreenCanvas, so context creation, shader compilation and
 * drawing never block the main thread. The shared loop still decides when a frame is drawn (and stops when
 * the sky is offscreen or the tab is hidden); the worker only renders.
 * Soft content, so it renders at a fraction of CSS resolution (DPR capped at 2). Software renderers are
 * rejected, leaving the static CSS sky underneath.
 */
const WORKER = `
const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FRAG = \`precision mediump float;
varying vec2 v;
uniform vec2 uRes;uniform float uTime;uniform vec2 uPtr;uniform vec3 uShu;uniform vec3 uSig;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),u.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),u.x),u.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
void main(){
  float asp=uRes.x/uRes.y;
  vec2 p=vec2((v.x-.5)*asp,v.y-.5);
  float t=uTime;
  vec3 col=mix(vec3(.075,.05,.055),vec3(.024,.028,.043),smoothstep(.05,.9,v.y));
  vec2 q=p*1.35+vec2(t*.016,-t*.005)+uPtr*.04;
  float m=fbm(q+fbm(q*1.6-t*.012));
  col+=uSig*.075*smoothstep(.48,.92,m)*smoothstep(.1,.85,v.y);
  vec2 g=(p-vec2(.3*asp,-.1)-uPtr*vec2(.05,.03))*vec2(.85,1.25);
  col+=uShu*exp(-2.5*length(g))*(.4+.05*sin(t*.55));
  vec2 d=p-vec2(-.6*asp,.68);
  float a=atan(d.y,d.x);
  float r=n(vec2(a*9.,t*.05))*n(vec2(a*21.,-t*.035));
  col+=mix(uSig,vec3(1.),.4)*pow(r,2.)*smoothstep(1.9,.1,length(d))*smoothstep(-.1,.5,v.y)*.15;
  col+=uShu*.2*smoothstep(.32,0.,v.y)*(.55+.45*fbm(vec2(p.x*2.6+t*.025,t*.02)));
  col+=(h(gl_FragCoord.xy+fract(t*.71)*97.)-.5)*.03;
  gl_FragColor=vec4(col,1.);
}\`;
let gl, cv, uRes, uTime, uPtr, ready = false, drawn = false, cssW = 2, cssH = 2, dpr = 1, scale = .5;
let samples = 0, slow = 0;
function size() {
  if (!cv) return;
  const w = Math.max(2, Math.round(cssW * dpr * scale)), hh = Math.max(2, Math.round(cssH * dpr * scale));
  if (cv.width !== w || cv.height !== hh) { cv.width = w; cv.height = hh; }
  if (gl) gl.viewport(0, 0, cv.width, cv.height);
}
function draw(t, px, py) {
  gl.uniform2f(uRes, cv.width, cv.height);
  gl.uniform1f(uTime, t);
  gl.uniform2f(uPtr, px, py);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (!drawn) { drawn = true; postMessage({ type: 'drawn' }); }
}
function init(m) {
  cv = m.canvas; dpr = m.dpr; scale = m.scale; cssW = m.w; cssH = m.h;
  gl = cv.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'low-power' });
  if (!gl) return postMessage({ type: 'abort', why: 'no-webgl' });
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer) && !m.force) return postMessage({ type: 'abort', why: 'software', renderer });
  const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
  const prog = gl.createProgram();
  gl.attachShader(prog, sh(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FRAG));
  gl.bindAttribLocation(prog, 0, 'p');
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return postMessage({ type: 'abort', why: 'link' });
  gl.useProgram(prog);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  uRes = gl.getUniformLocation(prog, 'uRes');
  uTime = gl.getUniformLocation(prog, 'uTime');
  uPtr = gl.getUniformLocation(prog, 'uPtr');
  gl.uniform3fv(gl.getUniformLocation(prog, 'uShu'), m.shu);
  gl.uniform3fv(gl.getUniformLocation(prog, 'uSig'), m.sig);
  size();
  ready = true;
  postMessage({ type: 'ready', renderer });
}
onmessage = e => {
  const m = e.data;
  if (m.type === 'init') init(m);
  else if (m.type === 'resize') { cssW = m.w; cssH = m.h; size(); }
  else if (m.type === 'frame' && ready) {
    // adaptive quality: when frames keep running long, render smaller, then settle on a still frame
    samples++;
    if (m.dt > 24) slow++;
    if (samples >= 90) {
      if (slow > 45) {
        if (scale > .26) { scale *= .75; size(); } else { draw(m.t, m.px, m.py); postMessage({ type: 'freeze' }); ready = false; return; }
      }
      samples = 0; slow = 0;
    }
    draw(m.t, m.px, m.py);
  }
};
`;

function hexToRgb(hex, fallback) {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export const canRenderSky = () =>
  typeof window !== 'undefined' &&
  typeof Worker !== 'undefined' &&
  typeof window.OffscreenCanvas !== 'undefined' &&
  typeof HTMLCanvasElement !== 'undefined' &&
  typeof HTMLCanvasElement.prototype.transferControlToOffscreen === 'function';

export default function InkSky() {
  const host = useRef(null);

  useEffect(() => {
    const wrap = host.current;
    if (!wrap || !canRenderSky()) return undefined;
    // a fresh canvas per mount: control of a canvas can only be transferred once
    const canvas = document.createElement('canvas');
    canvas.className = 'hero-canvas';
    canvas.setAttribute('aria-hidden', 'true');
    wrap.appendChild(canvas);

    let worker = null;
    let url = '';
    try {
      url = URL.createObjectURL(new Blob([WORKER], { type: 'text/javascript' }));
      worker = new Worker(url);
    } catch (e) {
      canvas.remove();
      return undefined;
    }

    const reduce = isReduced();
    const tier = fxForced() ? 2 : fxTier();
    const every = tier >= 2 && isFinePointer() ? 1 : 2; // 30fps on lighter tiers and touch devices
    const css = getComputedStyle(document.documentElement);
    const rect = canvas.getBoundingClientRect();
    const off = canvas.transferControlToOffscreen();
    worker.postMessage({
      type: 'init',
      canvas: off,
      dpr: Math.min(window.devicePixelRatio || 1, 2),
      scale: tier >= 2 ? 0.5 : 0.38,
      w: rect.width,
      h: rect.height,
      shu: hexToRgb(css.getPropertyValue('--shu'), [1, 0.294, 0.169]),
      sig: hexToRgb(css.getPropertyValue('--signal'), [0.231, 0.91, 0.851]),
      force: fxForced(),
    }, [off]);

    let ready = false, visible = true, stop = null, t = 0, frame = 0;
    let px = 0, py = 0, tx = 0, ty = 0;
    const tick = (now, dt) => {
      if (!visible || !ready) { stop = null; return false; }
      t += dt / 1000;
      px += (tx - px) * 0.05;
      py += (ty - py) * 0.05;
      if (++frame % every) return true;
      worker.postMessage({ type: 'frame', t, px, py, dt });
      return true;
    };
    const start = () => {
      if (!ready) return;
      if (reduce) { worker.postMessage({ type: 'frame', t: 0, px: 0, py: 0, dt: 16 }); return; }
      if (!stop) stop = onFrame(tick);
    };
    const shutdown = () => {
      if (stop) stop();
      stop = null;
      ready = false;
    };
    worker.onmessage = e => {
      const m = e.data;
      if (m.type === 'ready') { ready = true; start(); }
      else if (m.type === 'drawn') canvas.classList.add('is-on');
      else if (m.type === 'freeze') shutdown();
      else if (m.type === 'abort') { shutdown(); canvas.remove(); }
    };

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); }, { rootMargin: '80px' });
    io.observe(canvas);
    const ro = new ResizeObserver(([e]) => {
      const r = e.contentRect;
      worker.postMessage({ type: 'resize', w: r.width, h: r.height });
      if (reduce) start();
    });
    ro.observe(canvas);
    const move = e => { tx = (e.clientX / window.innerWidth) * 2 - 1; ty = -((e.clientY / window.innerHeight) * 2 - 1); };
    if (isFinePointer() && !reduce) window.addEventListener('pointermove', move, { passive: true });

    return () => {
      shutdown();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', move);
      worker.terminate();
      URL.revokeObjectURL(url);
      canvas.remove();
    };
  }, []);

  return <div ref={host} className="contents" aria-hidden="true" />;
}
