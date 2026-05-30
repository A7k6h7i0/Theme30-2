/* Premium SVG icon set — dairy & farm themed */

export function MilkBottleIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bottleGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0f2fe"/>
          <stop offset="100%" stopColor="#bae6fd"/>
        </linearGradient>
        <linearGradient id="milkGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#f0f9ff"/>
        </linearGradient>
        <linearGradient id="capGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#16a34a"/>
          <stop offset="100%" stopColor="#15803d"/>
        </linearGradient>
      </defs>
      {/* Cap */}
      <rect x="20" y="4" width="24" height="12" rx="4" fill="url(#capGrad)"/>
      {/* Neck */}
      <rect x="22" y="15" width="20" height="10" rx="2" fill="url(#bottleGrad)" stroke="#7dd3fc" strokeWidth="0.8"/>
      {/* Body */}
      <rect x="12" y="24" width="40" height="48" rx="10" fill="url(#milkGrad)" stroke="#bae6fd" strokeWidth="1.2"/>
      {/* Milk fill */}
      <rect x="14" y="44" width="36" height="26" rx="8" fill="url(#bottleGrad)" opacity="0.8"/>
      {/* Highlight */}
      <rect x="16" y="28" width="6" height="18" rx="3" fill="white" opacity="0.8"/>
      {/* Label */}
      <rect x="18" y="30" width="28" height="16" rx="4" fill="white" opacity="0.5"/>
      {/* Leaf on label */}
      <path d="M28 36 Q32 31 36 36 Q32 34 28 36Z" fill="#16a34a" opacity="0.7"/>
      <path d="M32 37 L32 41" stroke="#16a34a" strokeWidth="1" strokeLinecap="round" opacity="0.7"/>
    </svg>
  );
}

export function CurdBowlIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="bowlGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f3f4f6"/>
          <stop offset="100%" stopColor="#e5e7eb"/>
        </linearGradient>
        <linearGradient id="curdGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffbf2"/>
          <stop offset="100%" stopColor="#fef3c7"/>
        </linearGradient>
      </defs>
      {/* Bowl shadow */}
      <ellipse cx="40" cy="57" rx="26" ry="5" fill="#d1d5db" opacity="0.4"/>
      {/* Bowl body */}
      <path d="M10 28 Q10 56 40 56 Q70 56 70 28 Z" fill="url(#bowlGrad)" stroke="#d1d5db" strokeWidth="1"/>
      {/* Curd surface */}
      <ellipse cx="40" cy="28" rx="30" ry="11" fill="url(#curdGrad)" stroke="#e5e7eb" strokeWidth="1"/>
      {/* Curd texture ripples */}
      <ellipse cx="40" cy="28" rx="20" ry="6" fill="none" stroke="#fde68a" strokeWidth="0.8" opacity="0.6"/>
      <ellipse cx="40" cy="28" rx="10" ry="3" fill="none" stroke="#fde68a" strokeWidth="0.8" opacity="0.6"/>
      {/* Center highlight */}
      <ellipse cx="33" cy="25" rx="7" ry="3" fill="white" opacity="0.7"/>
      {/* Rim */}
      <ellipse cx="40" cy="28" rx="30" ry="11" fill="none" stroke="#9ca3af" strokeWidth="1.2"/>
      {/* Herb garnish */}
      <circle cx="52" cy="26" r="3" fill="#4ade80" opacity="0.8"/>
      <circle cx="57" cy="24" r="2" fill="#22c55e" opacity="0.8"/>
      <line x1="52" y1="26" x2="57" y2="24" stroke="#16a34a" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

export function PaneerBlockIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="paneerTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffbeb"/>
          <stop offset="100%" stopColor="#fef3c7"/>
        </linearGradient>
        <linearGradient id="paneerFace" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9ee"/>
          <stop offset="100%" stopColor="#fde68a"/>
        </linearGradient>
        <linearGradient id="paneerSide" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fde68a"/>
          <stop offset="100%" stopColor="#fbbf24"/>
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="48" cy="57" rx="20" ry="4" fill="#d1d5db" opacity="0.35"/>
      {/* Side face (right) */}
      <path d="M56 16 L68 24 L68 50 L56 46 Z" fill="url(#paneerSide)"/>
      {/* Front face */}
      <rect x="12" y="20" width="44" height="26" rx="3" fill="url(#paneerFace)" stroke="#fde68a" strokeWidth="0.8"/>
      {/* Top face */}
      <path d="M12 20 L24 12 L68 12 L56 20 Z" fill="url(#paneerTop)" stroke="#fef3c7" strokeWidth="0.8"/>
      {/* Front texture dots */}
      {[22, 32, 42].map((x, i) => [30, 38].map((y, j) => (
        <circle key={`${i}-${j}`} cx={x} cy={y} r="1.5" fill="#fde68a" opacity="0.6"/>
      )))}
      {/* Herb sprig on top */}
      <path d="M30 14 Q34 9 38 13" stroke="#16a34a" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <circle cx="34" cy="11" r="2" fill="#22c55e"/>
    </svg>
  );
}

export function GheeJarIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 64 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="jarGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef9c3"/>
          <stop offset="100%" stopColor="#fef08a"/>
        </linearGradient>
        <linearGradient id="gheeGold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbbf24"/>
          <stop offset="60%" stopColor="#f59e0b"/>
          <stop offset="100%" stopColor="#d97706"/>
        </linearGradient>
        <linearGradient id="lidGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d4b86a"/>
          <stop offset="100%" stopColor="#c9a84c"/>
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="32" cy="78" rx="20" ry="4" fill="#d1d5db" opacity="0.35"/>
      {/* Jar body */}
      <rect x="10" y="22" width="44" height="50" rx="12" fill="url(#jarGrad)" stroke="#fde68a" strokeWidth="1"/>
      {/* Ghee fill */}
      <rect x="12" y="40" width="40" height="30" rx="10" fill="url(#gheeGold)" opacity="0.85"/>
      {/* Ghee surface shine */}
      <ellipse cx="32" cy="41" rx="18" ry="5" fill="#fde68a" opacity="0.6"/>
      <ellipse cx="26" cy="40" rx="8" ry="2" fill="white" opacity="0.35"/>
      {/* Jar glass highlight */}
      <rect x="14" y="26" width="6" height="22" rx="3" fill="white" opacity="0.45"/>
      {/* Neck */}
      <rect x="16" y="12" width="32" height="12" rx="4" fill="#fef3c7" stroke="#fde68a" strokeWidth="0.8"/>
      {/* Lid */}
      <rect x="12" y="4" width="40" height="12" rx="6" fill="url(#lidGrad)"/>
      <rect x="18" y="7" width="28" height="6" rx="3" fill="#e2cc92" opacity="0.5"/>
      {/* Label */}
      <rect x="16" y="44" width="32" height="14" rx="3" fill="white" opacity="0.55"/>
      <path d="M24 50 Q32 46 40 50" stroke="#c9a84c" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
      <path d="M32 50 L32 55" stroke="#16a34a" strokeWidth="1" strokeLinecap="round"/>
    </svg>
  );
}

export function ButterBlockIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 80 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="butterTop" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffbeb"/>
          <stop offset="100%" stopColor="#fef9c3"/>
        </linearGradient>
        <linearGradient id="butterFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7"/>
          <stop offset="100%" stopColor="#fde68a"/>
        </linearGradient>
        <linearGradient id="butterSide" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#fbbf24"/>
          <stop offset="100%" stopColor="#fde68a"/>
        </linearGradient>
      </defs>
      {/* Shadow */}
      <ellipse cx="44" cy="57" rx="22" ry="4" fill="#d1d5db" opacity="0.35"/>
      {/* Plate */}
      <ellipse cx="44" cy="54" rx="26" ry="5" fill="#f3f4f6" stroke="#e5e7eb" strokeWidth="0.8"/>
      {/* Side */}
      <path d="M58 20 L72 28 L72 50 L58 48 Z" fill="url(#butterSide)"/>
      {/* Front */}
      <rect x="14" y="24" width="44" height="24" rx="3" fill="url(#butterFront)" stroke="#fde68a" strokeWidth="0.8"/>
      {/* Top */}
      <path d="M14 24 L28 14 L72 14 L58 24 Z" fill="url(#butterTop)" stroke="#fef9c3" strokeWidth="0.8"/>
      {/* Wrapper foil lines on front */}
      <line x1="14" y1="36" x2="58" y2="36" stroke="#fde68a" strokeWidth="1" opacity="0.5"/>
      {/* Cut slice highlight */}
      <rect x="14" y="24" width="10" height="24" rx="0" fill="#fffbeb" opacity="0.4"/>
      <line x1="24" y1="24" x2="24" y2="48" stroke="#fde68a" strokeWidth="1.5" opacity="0.6"/>
      {/* Highlight */}
      <rect x="16" y="16" width="8" height="6" rx="1" fill="white" opacity="0.45"/>
    </svg>
  );
}

export function LassiGlassIcon({ className = 'w-10 h-10' }) {
  return (
    <svg viewBox="0 0 52 80" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <defs>
        <linearGradient id="glassGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fdf2f8"/>
          <stop offset="100%" stopColor="#fce7f3"/>
        </linearGradient>
        <linearGradient id="lassiGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fce7f3"/>
          <stop offset="100%" stopColor="#fbcfe8"/>
        </linearGradient>
        <linearGradient id="frothGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#fce7f3"/>
        </linearGradient>
      </defs>
      {/* Glass body */}
      <path d="M8 20 L6 72 Q6 76 26 76 Q46 76 46 72 L44 20 Z" fill="url(#glassGrad)" stroke="#f9a8d4" strokeWidth="1"/>
      {/* Lassi fill */}
      <path d="M10 36 L8 72 Q8 74 26 74 Q44 74 44 72 L42 36 Z" fill="url(#lassiGrad)" opacity="0.85"/>
      {/* Froth top */}
      <ellipse cx="26" cy="36" rx="16" ry="6" fill="url(#frothGrad)" stroke="#fce7f3" strokeWidth="0.6"/>
      {/* Froth bubbles */}
      {[18, 24, 30, 36].map((x, i) => (
        <circle key={i} cx={x} cy={35 + (i % 2) * 2} r={1.5 + (i % 2)} fill="white" opacity="0.7"/>
      ))}
      {/* Glass highlight */}
      <rect x="10" y="24" width="5" height="28" rx="2.5" fill="white" opacity="0.5"/>
      {/* Rim */}
      <ellipse cx="26" cy="20" rx="18" ry="6" fill="none" stroke="#f9a8d4" strokeWidth="1.5"/>
      {/* Straw */}
      <rect x="30" y="8" width="3" height="32" rx="1.5" fill="#4ade80" transform="rotate(-8 31 24)"/>
      {/* Rose garnish */}
      <circle cx="16" cy="19" r="4" fill="#fda4af" opacity="0.8"/>
      <circle cx="18" cy="17" r="3" fill="#fb7185" opacity="0.8"/>
      <circle cx="14" cy="17" r="2" fill="#fecdd3" opacity="0.8"/>
    </svg>
  );
}

/* ── General-purpose premium icons ───────────────────────── */

export function LeafSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.3C9.1 20.5 8 18.4 8 16c0-4.4 3.6-8 8-8 1 0 2 .2 2.9.6C17.6 5.5 15 2 12 2z" fill={color} opacity="0.2"/>
      <path d="M12 2C17 2 21 6 21 11c0 3-1.4 5.7-3.5 7.4C16.5 19.7 15 21 12 21c-5 0-9-4-9-9 0-2.8 1.2-5.2 3.1-6.9" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12 2L12 21" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
      <path d="M12 8L17 13" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
      <path d="M12 12L7 17" stroke={color} strokeWidth="1.2" strokeLinecap="round" opacity="0.5"/>
    </svg>
  );
}

export function StarSVG({ className = 'w-4 h-4', filled = true }) {
  return (
    <svg viewBox="0 0 24 24" className={className}>
      <polygon
        points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26"
        fill={filled ? '#f59e0b' : 'none'}
        stroke="#f59e0b"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TruckSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M1 3H16V16H1Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M16 8H19L22 11V16H16V8Z" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <circle cx="5.5" cy="18.5" r="2.5" stroke={color} strokeWidth="1.5"/>
      <circle cx="18.5" cy="18.5" r="2.5" stroke={color} strokeWidth="1.5"/>
    </svg>
  );
}

export function ShieldSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2L4 5V11C4 16.55 7.84 21.74 12 23C16.16 21.74 20 16.55 20 11V5L12 2Z"
        stroke={color} strokeWidth="1.5" strokeLinejoin="round"
        fill={color} fillOpacity="0.1"/>
      <path d="M9 12L11 14L15 10" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function ClockSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="10" stroke={color} strokeWidth="1.5"/>
      <path d="M12 6V12L16 14" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function FarmIcon({ className = 'w-6 h-6', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 32 28" fill="none" className={className}>
      {/* Barn */}
      <rect x="4" y="12" width="12" height="14" rx="1" fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.2"/>
      <polygon points="4,12 10,5 16,12" fill={color} fillOpacity="0.3" stroke={color} strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="8" y="18" width="4" height="8" rx="1" fill={color} fillOpacity="0.5" stroke={color} strokeWidth="0.8"/>
      {/* Small tree */}
      <rect x="22" y="16" width="2" height="10" rx="1" fill={color} fillOpacity="0.5"/>
      <circle cx="23" cy="12" r="5" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1"/>
      {/* Ground */}
      <path d="M1 26 Q16 22 31 26" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function AwardSVG({ className = 'w-5 h-5', color = '#c9a84c' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="8" r="6" stroke={color} strokeWidth="1.5" fill={color} fillOpacity="0.1"/>
      <path d="M9 14.5L7 22L12 19L17 22L15 14.5" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M10 8L11.5 5L13 8L16 8.5L14 10.5L14.5 13.5L12 12L9.5 13.5L10 10.5L8 8.5Z"
        fill={color} fillOpacity="0.7" stroke={color} strokeWidth="0.5"/>
    </svg>
  );
}

export function CheckSVG({ className = 'w-4 h-4', color = 'white' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 8L6.5 11.5L13 5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function SunSVG({ className = 'w-6 h-6', color = '#f59e0b' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="12" cy="12" r="4" fill={color} fillOpacity="0.8" stroke={color} strokeWidth="1.2"/>
      {[0,45,90,135,180,225,270,315].map((a, i) => (
        <line key={i}
          x1={12 + 6.5*Math.cos(a*Math.PI/180)} y1={12 + 6.5*Math.sin(a*Math.PI/180)}
          x2={12 + 9.5*Math.cos(a*Math.PI/180)} y2={12 + 9.5*Math.sin(a*Math.PI/180)}
          stroke={color} strokeWidth="1.5" strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

export function DropletSVG({ className = 'w-5 h-5', color = '#0ea5e9' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M12 2C12 2 5 10 5 15.5C5 19.09 8.13 22 12 22C15.87 22 19 19.09 19 15.5C19 10 12 2 12 2Z"
        fill={color} fillOpacity="0.15" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M8 16C8 17.65 9.79 19 12 19" stroke={color} strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
    </svg>
  );
}

export function HeartSVG({ className = 'w-5 h-5', color = '#ef4444', filled = false }) {
  return (
    <svg viewBox="0 0 24 24" fill={filled ? color : 'none'} className={className}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"
        stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function MapPinSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 5.03 7.03 1 12 1C16.97 1 21 5.03 21 10Z"
        fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1.5"/>
      <circle cx="12" cy="10" r="3" fill={color} fillOpacity="0.7" stroke={color} strokeWidth="1.2"/>
    </svg>
  );
}

export function QuoteSVG({ className = 'w-8 h-8', color = '#c9a84c' }) {
  return (
    <svg viewBox="0 0 32 28" fill="none" className={className}>
      <path d="M4 16C4 10.5 7.5 6 13 4L14 6.5C11 8 9 10.5 9 13H13V24H4V16Z"
        fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.2" strokeLinejoin="round"/>
      <path d="M18 16C18 10.5 21.5 6 27 4L28 6.5C25 8 23 10.5 23 13H27V24H18V16Z"
        fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  );
}

export function CowIcon({ className = 'w-8 h-8', color = '#166534' }) {
  return (
    <svg viewBox="0 0 40 32" fill="none" className={className}>
      {/* Body */}
      <ellipse cx="20" cy="18" rx="14" ry="10" fill="white" stroke={color} strokeWidth="1.2"/>
      {/* Head */}
      <circle cx="32" cy="13" r="7" fill="white" stroke={color} strokeWidth="1.2"/>
      {/* Spots */}
      <ellipse cx="18" cy="17" rx="5" ry="4" fill={color} fillOpacity="0.15"/>
      <ellipse cx="25" cy="21" rx="4" ry="3" fill={color} fillOpacity="0.12"/>
      {/* Legs */}
      {[10,16,22,28].map((x,i) => <rect key={i} x={x} y="26" width="4" height="7" rx="2" fill="white" stroke={color} strokeWidth="1"/>)}
      {/* Ear */}
      <ellipse cx="26" cy="8" rx="3" ry="4" fill="white" stroke={color} strokeWidth="1.2" transform="rotate(-15 26 8)"/>
      {/* Nose */}
      <ellipse cx="37" cy="15" rx="3" ry="2.5" fill="#fda4af" opacity="0.7"/>
      {/* Eye */}
      <circle cx="33" cy="11" r="1.5" fill={color}/>
      <circle cx="33.5" cy="10.5" r="0.5" fill="white"/>
      {/* Tail */}
      <path d="M6 16 Q0 12 2 8" stroke={color} strokeWidth="1.5" strokeLinecap="round" fill="none"/>
    </svg>
  );
}

export function WindSVG({ className = 'w-5 h-5', color = '#0ea5e9' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function PhoneSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.18h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.77a16 16 0 0 0 6.29 6.29l.95-.96a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"
        fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function MailSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2" y="4" width="20" height="16" rx="2" fill={color} fillOpacity="0.1" stroke={color} strokeWidth="1.5"/>
      <path d="M2 7l10 7 10-7" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function SearchSVG({ className = 'w-5 h-5', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <circle cx="11" cy="11" r="8" stroke={color} strokeWidth="1.5"/>
      <path d="M21 21l-4.35-4.35" stroke={color} strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function PlusSVG({ className = 'w-4 h-4', color = 'white' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M8 3V13M3 8H13" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function MinusSVG({ className = 'w-4 h-4', color = '#16a34a' }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" className={className}>
      <path d="M3 8H13" stroke={color} strokeWidth="2" strokeLinecap="round"/>
    </svg>
  );
}

export function CalculatorSVG({ className = 'w-6 h-6', color = 'white' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="4" y="2" width="16" height="20" rx="3" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5"/>
      <rect x="7" y="5" width="10" height="4" rx="1" fill={color} fillOpacity="0.4" stroke={color} strokeWidth="1"/>
      {[7,12,17].map((x,i) => [12,16].map((y,j) => (
        <rect key={`${i}${j}`} x={x-1.5} y={y-1.5} width="3" height="3" rx="0.8" fill={color} fillOpacity="0.6"/>
      )))}
    </svg>
  );
}

export function CrownSVG({ className = 'w-5 h-5', color = '#c9a84c' }) {
  return (
    <svg viewBox="0 0 24 20" fill="none" className={className}>
      <path d="M2 16L5 6L9 12L12 4L15 12L19 6L22 16H2Z"
        fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
      <rect x="2" y="17" width="20" height="3" rx="1.5" fill={color} fillOpacity="0.4" stroke={color} strokeWidth="1"/>
    </svg>
  );
}

export function ZapSVG({ className = 'w-5 h-5', color = '#f59e0b' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className}>
      <path d="M13 2L4.09 12.11H11L10 22L19.91 11.89H13L14 2Z"
        fill={color} fillOpacity="0.25" stroke={color} strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  );
}
