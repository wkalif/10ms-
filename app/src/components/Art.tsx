// Flat, code-drawn illustrations. Two-tone palette per motif, no gradients.

const PALETTES: Record<string, [string, string]> = {
  red: ['#e30613', '#ffd7da'],
  blue: ['#1d6fd1', '#d8e9fd'],
  green: ['#12805c', '#d4f2e5'],
  orange: ['#e8640c', '#ffe3cf'],
  purple: ['#7a3fc9', '#eadffb'],
  teal: ['#0d8a8a', '#d2f1f1'],
  yellow: ['#d99a00', '#ffefc2'],
};

export function CourseArt({ art }: { art: string }) {
  switch (art) {
    case 'ict':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.blue[1]} />
          <rect x="26" y="16" width="68" height="44" rx="6" fill="#fff" stroke={PALETTES.blue[0]} strokeWidth="3" />
          <rect x="34" y="24" width="34" height="5" rx="2.5" fill={PALETTES.blue[0]} />
          <rect x="34" y="34" width="44" height="5" rx="2.5" fill={PALETTES.blue[0]} opacity="0.5" />
          <rect x="34" y="44" width="24" height="5" rx="2.5" fill={PALETTES.blue[0]} opacity="0.5" />
          <rect x="52" y="62" width="16" height="8" fill={PALETTES.blue[0]} />
          <rect x="40" y="70" width="40" height="4" rx="2" fill={PALETTES.blue[0]} />
          <circle cx="92" cy="18" r="9" fill={PALETTES.blue[0]} />
          <path d="M89 18l2.5 2.5 4.5-5" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
        </svg>
      );
    case 'science':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.green[1]} />
          <ellipse cx="60" cy="45" rx="42" ry="15" fill="none" stroke={PALETTES.green[0]} strokeWidth="3" />
          <ellipse cx="60" cy="45" rx="42" ry="15" fill="none" stroke={PALETTES.green[0]} strokeWidth="3" transform="rotate(60 60 45)" />
          <ellipse cx="60" cy="45" rx="42" ry="15" fill="none" stroke={PALETTES.green[0]} strokeWidth="3" transform="rotate(120 60 45)" />
          <circle cx="60" cy="45" r="7" fill={PALETTES.green[0]} />
          <circle cx="97" cy="28" r="4" fill={PALETTES.green[0]} />
          <circle cx="24" cy="62" r="4" fill={PALETTES.green[0]} />
        </svg>
      );
    case 'math':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.purple[1]} />
          <rect x="18" y="14" width="50" height="34" rx="6" fill="#fff" stroke={PALETTES.purple[0]} strokeWidth="3" transform="rotate(-6 43 31)" />
          <text x="34" y="38" fontSize="20" fontFamily="Nunito, sans-serif" fontWeight="900" fill={PALETTES.purple[0]} transform="rotate(-6 43 31)">πr²</text>
          <circle cx="84" cy="58" r="22" fill={PALETTES.purple[0]} />
          <text x="74" y="66" fontSize="18" fontFamily="Nunito, sans-serif" fontWeight="900" fill="#fff">÷</text>
          <rect x="24" y="58" width="30" height="22" rx="5" fill="#fff" stroke={PALETTES.purple[0]} strokeWidth="3" />
          <text x="31" y="75" fontSize="16" fontFamily="Nunito, sans-serif" fontWeight="900" fill={PALETTES.purple[0]}>√x</text>
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.teal[1]} />
          <rect x="16" y="16" width="88" height="58" rx="8" fill="#1d2b2b" />
          <circle cx="26" cy="26" r="3" fill="#e30613" />
          <circle cx="35" cy="26" r="3" fill="#f5b800" />
          <circle cx="44" cy="26" r="3" fill="#2fbf71" />
          <text x="30" y="52" fontSize="15" fontFamily="Nunito, sans-serif" fontWeight="700" fill="#7de3e3">print(</text>
          <text x="72" y="52" fontSize="15" fontFamily="Nunito, sans-serif" fontWeight="700" fill="#ffd166">"hi!"</text>
          <text x="99" y="52" fontSize="15" fontFamily="Nunito, sans-serif" fontWeight="700" fill="#7de3e3">)</text>
          <rect x="30" y="60" width="34" height="6" rx="3" fill="#3a5454" />
          <rect x="68" y="60" width="22" height="6" rx="3" fill="#3a5454" />
        </svg>
      );
    case 'design':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.orange[1]} />
          <circle cx="34" cy="30" r="12" fill={PALETTES.orange[0]} />
          <rect x="58" y="18" width="44" height="24" rx="5" fill="#fff" stroke={PALETTES.orange[0]} strokeWidth="3" />
          <rect x="64" y="25" width="22" height="5" rx="2.5" fill={PALETTES.orange[0]} />
          <rect x="64" y="33" width="14" height="5" rx="2.5" fill={PALETTES.orange[0]} opacity="0.5" />
          <path d="M30 62 L44 48 L58 62 L44 76 Z" fill={PALETTES.orange[0]} transform="translate(6 -4)" />
          <path d="M48 50 L60 38" stroke={PALETTES.orange[0]} strokeWidth="4" strokeLinecap="round" />
          <circle cx="62" cy="36" r="4" fill={PALETTES.orange[0]} />
          <rect x="72" y="54" width="30" height="22" rx="5" fill="#fff" stroke={PALETTES.orange[0]} strokeWidth="3" />
          <path d="M78 66l6 6 12-13" stroke={PALETTES.orange[0]} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'ielts':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.red[1]} />
          <rect x="18" y="18" width="84" height="46" rx="12" fill="#fff" stroke={PALETTES.red[0]} strokeWidth="3" />
          <path d="M40 64 L48 78 L56 64" fill="#fff" stroke={PALETTES.red[0]} strokeWidth="3" strokeLinejoin="round" />
          <rect x="30" y="30" width="34" height="5" rx="2.5" fill={PALETTES.red[0]} />
          <rect x="30" y="40" width="48" height="5" rx="2.5" fill={PALETTES.red[0]} opacity="0.5" />
          <rect x="30" y="50" width="26" height="5" rx="2.5" fill={PALETTES.red[0]} opacity="0.5" />
          <circle cx="88" cy="34" r="10" fill={PALETTES.red[0]} />
          <text x="82" y="39" fontSize="12" fontFamily="Nunito, sans-serif" fontWeight="900" fill="#fff">A+</text>
        </svg>
      );
    case 'speaking':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.yellow[1]} />
          <rect x="14" y="22" width="48" height="30" rx="10" fill="#fff" stroke={PALETTES.yellow[0]} strokeWidth="3" />
          <path d="M28 52 L26 62 L38 52" fill="#fff" stroke={PALETTES.yellow[0]} strokeWidth="3" strokeLinejoin="round" />
          <rect x="70" y="36" width="38" height="30" rx="10" fill={PALETTES.yellow[0]} />
          <path d="M98 66 L100 75 L88 66" fill={PALETTES.yellow[0]} />
          <rect x="22" y="31" width="28" height="5" rx="2.5" fill={PALETTES.yellow[0]} opacity="0.6" />
          <rect x="76" y="45" width="22" height="5" rx="2.5" fill="#fff" />
          <path d="M60 10 l3 7 7 3 -7 3 -3 7 -3 -7 -7 -3 7 -3 z" fill={PALETTES.yellow[0]} />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.blue[1]} />
          <rect x="18" y="20" width="64" height="42" rx="8" fill="#fff" stroke={PALETTES.blue[0]} strokeWidth="3" />
          <path d="M48 32 L64 41 L48 50 Z" fill={PALETTES.blue[0]} />
          <rect x="24" y="68" width="44" height="5" rx="2.5" fill={PALETTES.blue[0]} opacity="0.4" />
          <rect x="24" y="68" width="26" height="5" rx="2.5" fill={PALETTES.blue[0]} />
          <path d="M84 30 l14 -8 v30 l-14 -8 z" fill={PALETTES.blue[0]} />
          <circle cx="98" cy="56" r="4" fill={PALETTES.blue[0]} opacity="0.5" />
        </svg>
      );
    case 'web':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.green[1]} />
          <circle cx="60" cy="45" r="30" fill={PALETTES.green[0]} />
          <circle cx="60" cy="45" r="30" fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="5 6" />
          <rect x="40" y="32" width="40" height="26" rx="4" fill="#fff" />
          <path d="M46 45 l6 -7 6 7 -6 7 z" fill={PALETTES.green[0]} />
          <rect x="64" y="40" width="12" height="4" rx="2" fill={PALETTES.green[0]} opacity="0.6" />
          <rect x="60" y="48" width="16" height="4" rx="2" fill={PALETTES.green[0]} opacity="0.6" />
        </svg>
      );
    case 'bcs':
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.purple[1]} />
          <path d="M28 20 h30 a6 6 0 0 1 6 6 v44 a6 6 0 0 0 -6 -6 h-30 z" fill="#fff" stroke={PALETTES.purple[0]} strokeWidth="3" />
          <path d="M92 20 h-30 a-6 -6 0 0 0 -6 -6 v44 a6 6 0 0 1 6 6 h30 z" fill="#fff" stroke={PALETTES.purple[0]} strokeWidth="3" transform="scale(1 1)" />
          <rect x="36" y="32" width="16" height="4" rx="2" fill={PALETTES.purple[0]} />
          <rect x="68" y="32" width="16" height="4" rx="2" fill={PALETTES.purple[0]} />
          <rect x="36" y="42" width="16" height="4" rx="2" fill={PALETTES.purple[0]} opacity="0.5" />
          <rect x="68" y="42" width="16" height="4" rx="2" fill={PALETTES.purple[0]} opacity="0.5" />
          <path d="M52 60 l5 5 10 -11" stroke={PALETTES.purple[0]} strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden="true">
          <rect width="120" height="90" fill={PALETTES.red[1]} />
          <circle cx="60" cy="45" r="24" fill={PALETTES.red[0]} />
        </svg>
      );
  }
}

import type { ReactElement } from 'react';

const ICONS: Record<string, ReactElement> = {
  live: <><rect x="3" y="6" width="18" height="13" rx="3" /><path d="M9 21h6M12 19v2" /><circle cx="8.5" cy="12.5" r="1.6" fill="currentColor" stroke="none" /><path d="M13 10.5v4M11 12.5h4" /></>,
  book: <><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z" /><path d="M20 18v3H6.5A2.5 2.5 0 0 1 4 18.5" /><path d="M8 7h8M8 10.5h5" /></>,
  mcq: <><rect x="4" y="3" width="16" height="18" rx="3" /><path d="M8 8h8M8 12h8M8 16h4" /><path d="M16.5 15.5l1.5 1.5 2.5-3" /></>,
  recorded: <><rect x="3" y="5" width="13" height="14" rx="3" /><path d="M16 10l5-3v10l-5-3z" /><path d="M7.5 10l4 2.5-4 2.5z" fill="currentColor" stroke="none" /></>,
  tenten: <><rect x="5" y="7" width="14" height="12" rx="4" /><circle cx="9.5" cy="13" r="1.4" fill="currentColor" stroke="none" /><circle cx="14.5" cy="13" r="1.4" fill="currentColor" stroke="none" /><path d="M12 3v4M9 4.5L12 6l3-1.5" /><path d="M10 19h4" /></>,
  rank: <><path d="M8 21h8M12 17v4" /><path d="M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19l1-5.8L3.5 9.2l5.9-.9z" /></>,
};

export function FeatureIcon({ art, className }: { art: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      {ICONS[art] ?? ICONS.live}
    </svg>
  );
}

// White doodles used inside the red hero — flat, playful, education-themed.
export function HeroDoodles() {
  return (
    <svg className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true" style={{ opacity: 0.9 }}>
      <g className="bob" style={{ transformOrigin: '12% 20%' }}>
        <path d="M90 60 l7 15 15 7 -15 7 -7 15 -7 -15 -15 -7 15 -7 z" fill="#ffffff" opacity="0.22" />
      </g>
      <g className="bob-slow" style={{ transformOrigin: '85% 25%' }}>
        <path d="M820 50 q20 -18 40 0 q-20 18 -40 0" fill="none" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" opacity="0.35" />
      </g>
      <g className="bob" style={{ transformOrigin: '88% 70%' }}>
        <circle cx="850" cy="320" r="26" fill="none" stroke="#ffffff" strokeWidth="5" strokeDasharray="6 9" opacity="0.3" />
      </g>
      <g className="bob-slow" style={{ transformOrigin: '8% 78%' }}>
        <path d="M70 330 l30 -12 -12 30 -6 -12 z" fill="#ffffff" opacity="0.25" />
      </g>
      <g className="bob" style={{ transformOrigin: '50% 8%' }}>
        <rect x="380" y="18" width="34" height="24" rx="6" fill="#ffffff" opacity="0.18" transform="rotate(-8 397 30)" />
        <rect x="388" y="24" width="18" height="3.5" rx="1.75" fill="#e30613" opacity="0.35" transform="rotate(-8 397 30)" />
      </g>
      <g className="bob-slow" style={{ transformOrigin: '60% 90%' }}>
        <path d="M560 340 q14 0 14 -14 M574 340 q0 14 -14 14 M560 340 q-14 0 -14 -14" fill="none" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" opacity="0.28" />
      </g>
    </svg>
  );
}

// TenTen — the round AI study-buddy mascot.
export function TentenMascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <circle cx="60" cy="66" r="44" fill="#fff" stroke="#e30613" strokeWidth="4" />
      <circle cx="60" cy="66" r="44" fill="none" stroke="#e30613" strokeWidth="4" strokeDasharray="3 8" opacity="0.4" />
      <circle cx="45" cy="60" r="6.5" fill="#e30613" />
      <circle cx="75" cy="60" r="6.5" fill="#e30613" />
      <circle cx="47" cy="58" r="2" fill="#fff" />
      <circle cx="77" cy="58" r="2" fill="#fff" />
      <path d="M48 78 q12 10 24 0" fill="none" stroke="#e30613" strokeWidth="4" strokeLinecap="round" />
      <line x1="60" y1="22" x2="60" y2="10" stroke="#e30613" strokeWidth="4" strokeLinecap="round" />
      <circle cx="60" cy="8" r="5" fill="#e30613" />
      <circle cx="22" cy="66" r="5" fill="#ffd7da" />
      <circle cx="98" cy="66" r="5" fill="#ffd7da" />
    </svg>
  );
}
