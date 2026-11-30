/** @type {import('tailwindcss').Config} */

/*
 * Design tokens: one palette, three font families, one motion language.
 * index.css mirrors the values JS needs (WebGL colours, transition timings) as CSS variables via theme().
 *
 * Palette: manga ink on near-black, graded teal-and-vermilion like a film print.
 *   void/ink  backgrounds, bone  paper-white text, mute  secondary text,
 *   shu       vermilion (朱) for impact: CTAs, slashes, active states,
 *   signal    teal for system/HUD chrome: progress, focus, live status,
 *   gold      achievements only.
 * Motion: hard "cuts" and snappy settles; diagonal -14deg speed axis; impact flashes of 2–3 frames.
 */
module.exports = {
  content: ['./src/**/*.{js,jsx}', './public/index.html'],
  theme: {
    screens: {
      xs: '400px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
      '3xl': '1920px',
    },
    extend: {
      colors: {
        void: '#07080C',
        ink: { DEFAULT: '#0D0F15', 2: '#141823', 3: '#1C2130' },
        bone: { DEFAULT: '#F3EEE4', dim: '#D6D1C7' },
        mute: '#9AA0B4',
        line: 'rgba(243, 238, 228, 0.14)',
        shu: { DEFAULT: '#FF4B2B', deep: '#B92E17', soft: '#FF8466' },
        signal: { DEFAULT: '#3BE8D9', deep: '#13867E' },
        gold: '#FFC24B',
      },
      fontFamily: {
        // "UI Symbols" (self-hosted) then named system symbol fonts: glyphs like ☰ ◆ ↗ never trigger a slow system-wide fallback search
        display: ['Anton', '"Anton Fallback"', '"UI Symbols"', '"Segoe UI Symbol"', '"Apple Symbols"', 'Impact', 'sans-serif'],
        body: ['Barlow', '"Barlow Fallback"', '"UI Symbols"', '"Segoe UI Symbol"', '"Apple Symbols"', 'system-ui', '-apple-system', '"Segoe UI"', 'Arial', 'sans-serif'],
        kanji: ['"Shippori Mincho"', '"Hiragino Mincho ProN"', '"Yu Mincho"', '"Noto Serif JP"', 'serif'],
      },
      letterSpacing: {
        hud: '0.18em',
        wide2: '0.32em',
      },
      maxWidth: {
        stage: '84rem',
      },
      zIndex: {
        menu: '45',
        hud: '50',
        toast: '70',
        cut: '80',
        cursor: '90',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(.2,.9,.1,1)',
        cine: 'cubic-bezier(.16,1,.3,1)',
        cut: 'cubic-bezier(.76,0,.24,1)',
      },
      transitionDuration: {
        flash: '140ms',
        snap: '180ms',
        cut: '320ms',
        scene: '680ms',
        cine: '900ms',
      },
      keyframes: {
        blink: { '0%, 49%': { opacity: '1' }, '50%, 100%': { opacity: '0' } },
        flash: { '0%': { opacity: '0' }, '25%': { opacity: '0.9' }, '100%': { opacity: '0' } },
        marquee: { to: { transform: 'translate3d(-50%, 0, 0)' } },
        'marquee-rev': { from: { transform: 'translate3d(-50%, 0, 0)' }, to: { transform: 'translate3d(0, 0, 0)' } },
        grain: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '20%': { transform: 'translate3d(-6%, 4%, 0)' },
          '40%': { transform: 'translate3d(5%, -7%, 0)' },
          '60%': { transform: 'translate3d(-3%, -4%, 0)' },
          '80%': { transform: 'translate3d(7%, 6%, 0)' },
        },
        spin: { to: { transform: 'rotate(360deg)' } },
        shimmer: { from: { transform: 'translate3d(-100%, 0, 0)' }, to: { transform: 'translate3d(100%, 0, 0)' } },
        shake: {
          '0%, 100%': { transform: 'translate3d(0, 0, 0)' },
          '20%': { transform: 'translate3d(-6px, 0, 0)' },
          '40%': { transform: 'translate3d(5px, 0, 0)' },
          '60%': { transform: 'translate3d(-3px, 0, 0)' },
          '80%': { transform: 'translate3d(2px, 0, 0)' },
        },
        rise: { from: { opacity: '0', transform: 'translate3d(-1.2rem, 1.6rem, 0)' }, to: { opacity: '1', transform: 'none' } },
        slam: { from: { transform: 'translate3d(0, 105%, 0) skewY(7deg)' }, to: { transform: 'none' } },
        slash: { from: { transform: 'scaleX(0)' }, to: { transform: 'scaleX(1)' } },
        pulse: { '0%, 100%': { opacity: '1' }, '50%': { opacity: '0.35' } },
      },
      animation: {
        blink: 'blink 1.1s steps(1) infinite',
        flash: 'flash 140ms steps(3) both',
        marquee: 'marquee 38s linear infinite',
        'marquee-rev': 'marquee-rev 46s linear infinite',
        grain: 'grain 0.9s steps(1) infinite',
        'spin-slow': 'spin 24s linear infinite',
        shimmer: 'shimmer 1.4s cubic-bezier(.16,1,.3,1) infinite',
        shake: 'shake 360ms cubic-bezier(.2,.9,.1,1) both',
        rise: 'rise 900ms cubic-bezier(.16,1,.3,1) both',
        slam: 'slam 620ms cubic-bezier(.2,.9,.1,1) both',
        slash: 'slash 520ms cubic-bezier(.76,0,.24,1) both',
        pulse: 'pulse 1.6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
