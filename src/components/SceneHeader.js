import React from 'react';

/* Title card at the top of every scene: stage number, chrome label, the section's kanji and its heading. */
export default function SceneHeader({ scene, title, text, kj }) {
  return (
    <header className="titlecard">
      <div className="tc-bg" aria-hidden="true">
        <div className="tc-glow" />
        <div className="focus-lines" />
        <div className="halftone" />
      </div>
      <span className="tc-kj kj" aria-hidden="true">{kj}</span>
      <div className="wrap tc-inner">
        <div className="tc-meta" aria-hidden="true">
          <span className="tc-num">{scene.num}</span>
          <span className="eyebrow">{scene.chrome}</span>
        </div>
        <h2 id={`${scene.id}-title`} className="tc-title" tabIndex={-1} data-heading style={{ '--len': title.length }}>{title}</h2>
        {text && <p className="tc-intro">{text}</p>}
        <div className="tc-slash" aria-hidden="true" />
      </div>
    </header>
  );
}
