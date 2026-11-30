import React from 'react';
import { Github, Linkedin, Mail, Phone } from 'lucide-react';
import { GH } from '../content';
import SceneHeader from '../components/SceneHeader';
import Reveal from '../components/Reveal';
import { useMagnetic } from '../lib/motion';

/* Comms: same fields, labels, validation and send() as before; only the presentation is new. */
export default function Contact({ scene, form, setForm, status, send, missing }) {
  const sendRef = useMagnetic(0.18, 6);
  return (
    <section aria-labelledby="contact-title" id="contact">
      <SceneHeader scene={scene} kj="連" title="Contact" text="Open to machine learning, data analysis, web developer and full stack roles. Send a message and I'll reply soon." />
      <div className="wrap grid gap-10 pb-24 lg:grid-cols-12 lg:gap-12">
        <Reveal className="grid content-start gap-3 lg:col-span-5">
          <p className="eyebrow mb-1" aria-hidden="true">Channels</p>
          {[[<Mail size={17} />, 'Email', 'sahilrafiq479@gmail.com', 'mailto:sahilrafiq479@gmail.com'],
            [<Phone size={17} />, 'Phone', '+91 78897 18108', 'tel:+917889718108'],
            [<Linkedin size={17} />, 'LinkedIn', 'linkedin.com/in/sahil-rafiq', 'https://linkedin.com/in/sahil-rafiq'],
            [<Github size={17} />, 'GitHub', 'github.com/sahilrafiq', GH]].map(([ic, l, v, h]) => (
            <a key={l} className="channel panel panel-hover" href={h} target="_blank" rel="noreferrer">
              <span className="ic" aria-hidden="true">{ic}</span>
              <div className="min-w-0"><strong className="text-[.95rem]">{l}</strong><small>{v}</small></div>
            </a>
          ))}
        </Reveal>
        <Reveal delay={90} className="lg:col-span-7">
          <div className={`dialog panel brackets grid gap-4 ${status === 'error' ? 'is-shake' : ''}`}>
            <p className="eyebrow flex items-center gap-2" aria-hidden="true"><span className="live-dot" />Open channel</p>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="field-label hud-text text-mute" htmlFor="f-name">Your name</label>
                <input id="f-name" className="field" placeholder="Your name" aria-label="Your name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label className="field-label hud-text text-mute" htmlFor="f-email">Your email</label>
                <input id="f-email" className="field" type="email" placeholder="Your email" aria-label="Your email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            <div className="relative">
              <label className="field-label hud-text text-mute" htmlFor="f-msg">Message</label>
              <textarea id="f-msg" className="field" placeholder="Tell me about your project or role" aria-label="Message" style={{ minHeight: 150, resize: 'vertical' }} value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))} />
              <span className="dialog-cursor" aria-hidden="true">▼</span>
            </div>
            <div role="status" aria-live="polite" className="empty:hidden">
              {status === 'success' && <div className="msg ok">Message sent. I'll get back to you soon.</div>}
              {status === 'error' && <div className="msg er">{missing ? 'Fill in all fields.' : 'Sending failed. Email me directly instead.'}</div>}
            </div>
            <div>
              <button ref={sendRef} type="button" className="btn btn-primary relative" onClick={send} disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send message'}
                {status === 'sending' && <span className="charge" aria-hidden="true" />}
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
