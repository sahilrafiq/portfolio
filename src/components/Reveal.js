import React, { useEffect, useRef } from 'react';

/*
 * Entrance reveal driven by a single shared IntersectionObserver. The observer flips a class on the
 * element directly, so revealing never re-renders React. Transform + opacity only (see .reveal in index.css).
 */
let io = null;
function observe(el) {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
    el.classList.add('is-in');
    return () => {};
  }
  if (!io) {
    io = new IntersectionObserver(
      entries => entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }),
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 }
    );
  }
  io.observe(el);
  return () => io && io.unobserve(el);
}

export function useReveal() {
  const ref = useRef(null);
  useEffect(() => (ref.current ? observe(ref.current) : undefined), []);
  return ref;
}

export default function Reveal({ as: Tag = 'div', children, delay = 0, className = '', style, ...rest }) {
  const ref = useReveal();
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={delay ? { '--d': `${delay}ms`, ...style } : style} {...rest}>
      {children}
    </Tag>
  );
}
