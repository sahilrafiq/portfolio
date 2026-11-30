import React, { useEffect, useRef } from 'react';
import { onFrame } from '../lib/loop';
import { fxTier, fxForced, isFinePointer, isReduced } from '../lib/env';

/*
 * Title-screen sky: one full-screen fragment shader (graded sky, drifting mist, god rays, ember glow, grain).
 * Soft content, so it renders at a fraction of the CSS resolution (DPR capped at 2) and is upscaled by CSS.
 * Pauses offscreen and in hidden tabs, drops resolution when frames run long, and stays off on
 * software renderers, where the static CSS sky underneath is used instead.
 */
const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision mediump float;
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
}`;

function hexToRgb(hex, fallback) {
  const m = /^#?([0-9a-f]{6})$/i.exec((hex || '').trim());
  if (!m) return fallback;
  const n = parseInt(m[1], 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

export default function InkSky() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return undefined;
    const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, premultipliedAlpha: false, powerPreference: 'low-power' });
    if (!gl) return undefined;
    const lose = () => { const l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext(); };

    const info = gl.getExtension('WEBGL_debug_renderer_info');
    const renderer = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
    if (/swiftshader|llvmpipe|softpipe|software|basic render/i.test(renderer) && !fxForced()) { lose(); return undefined; }

    const shader = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const vs = shader(gl.VERTEX_SHADER, VERT);
    const fs = shader(gl.FRAGMENT_SHADER, FRAG);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.bindAttribLocation(prog, 0, 'p');
    gl.linkProgram(prog);
    const parallel = gl.getExtension('KHR_parallel_shader_compile');

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const css = getComputedStyle(document.documentElement);
    const shu = hexToRgb(css.getPropertyValue('--shu'), [1, 0.294, 0.169]);
    const sig = hexToRgb(css.getPropertyValue('--signal'), [0.231, 0.91, 0.851]);

    const reduce = isReduced();
    const tier = fxForced() ? 2 : fxTier();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let scale = tier >= 2 ? 0.5 : 0.38;
    const every = tier >= 2 && isFinePointer() ? 1 : 2; // 30fps on lighter tiers and touch devices

    let ready = false, uRes, uTime, uPtr, visible = true, stop = null, drawn = false;
    let t = 0, frame = 0, slow = 0, samples = 0;
    let px = 0, py = 0, tx = 0, ty = 0;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(2, Math.round(r.width * dpr * scale));
      const hgt = Math.max(2, Math.round(r.height * dpr * scale));
      if (canvas.width !== w || canvas.height !== hgt) { canvas.width = w; canvas.height = hgt; }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const init = () => {
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return false;
      gl.useProgram(prog);
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      uRes = gl.getUniformLocation(prog, 'uRes');
      uTime = gl.getUniformLocation(prog, 'uTime');
      uPtr = gl.getUniformLocation(prog, 'uPtr');
      gl.uniform3fv(gl.getUniformLocation(prog, 'uShu'), shu);
      gl.uniform3fv(gl.getUniformLocation(prog, 'uSig'), sig);
      resize();
      return true;
    };

    const draw = () => {
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform1f(uTime, t);
      gl.uniform2f(uPtr, px, py);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!drawn) { drawn = true; canvas.classList.add('is-on'); }
    };

    const tick = (now, dt) => {
      if (!ready) {
        if (parallel && !gl.getProgramParameter(prog, parallel.COMPLETION_STATUS_KHR)) return true;
        if (!init()) { stop = null; return false; }
        ready = true;
        if (reduce) { draw(); stop = null; return false; }
      }
      if (!visible) { stop = null; return false; }
      t += dt / 1000;
      px += (tx - px) * 0.05;
      py += (ty - py) * 0.05;
      if (++frame % every) return true;
      // adaptive quality: if frames keep running long, render smaller, then freeze on a still frame
      samples += 1;
      if (dt > 24) slow += 1;
      if (samples >= 90) {
        if (slow > 45) {
          if (scale > 0.26) { scale *= 0.75; resize(); } else { draw(); stop = null; return false; }
        }
        samples = 0;
        slow = 0;
      }
      draw();
      return true;
    };

    const start = () => { if (!stop) stop = onFrame(tick); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) start(); }, { rootMargin: '80px' });
    io.observe(canvas);
    const ro = new ResizeObserver(() => { if (ready) { resize(); if (!stop) draw(); } });
    ro.observe(canvas);
    const move = e => { tx = (e.clientX / window.innerWidth) * 2 - 1; ty = -((e.clientY / window.innerHeight) * 2 - 1); };
    if (isFinePointer() && !reduce) window.addEventListener('pointermove', move, { passive: true });
    const onLost = e => { e.preventDefault(); if (stop) stop(); stop = null; ready = false; };
    canvas.addEventListener('webglcontextlost', onLost);
    start();

    return () => {
      if (stop) stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('pointermove', move);
      canvas.removeEventListener('webglcontextlost', onLost);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      lose();
    };
  }, []);

  return <canvas ref={ref} className="hero-canvas" aria-hidden="true" />;
}
