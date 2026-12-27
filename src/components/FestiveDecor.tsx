import { useState } from 'react';
import { X } from 'lucide-react';

const SNOWFLAKES = [
  { left: '3%', char: '❄', size: 13, duration: '14s', delay: '0s', opacity: 0.7, color: '#FFFFFF' },
  { left: '10%', char: '•', size: 6, duration: '12s', delay: '1.8s', opacity: 0.6, color: '#F7C600' },
  { left: '17%', char: '❄', size: 11, duration: '16s', delay: '3.2s', opacity: 0.6, color: '#FFFFFF' },
  { left: '25%', char: '•', size: 5, duration: '15s', delay: '0.6s', opacity: 0.55, color: '#FDE047' },
  { left: '33%', char: '❄', size: 14, duration: '13.5s', delay: '4.4s', opacity: 0.65, color: '#FFFFFF' },
  { left: '41%', char: '•', size: 5, duration: '17s', delay: '2.2s', opacity: 0.5, color: '#EF4444' },
  { left: '49%', char: '❄', size: 12, duration: '12.5s', delay: '5.1s', opacity: 0.65, color: '#FFFFFF' },
  { left: '57%', char: '•', size: 6, duration: '14.8s', delay: '1.3s', opacity: 0.6, color: '#F7C600' },
  { left: '65%', char: '❄', size: 15, duration: '15.2s', delay: '3.6s', opacity: 0.65, color: '#FFFFFF' },
  { left: '73%', char: '•', size: 5, duration: '13s', delay: '0.5s', opacity: 0.5, color: '#FDE047' },
  { left: '81%', char: '❄', size: 12, duration: '16.5s', delay: '2.8s', opacity: 0.65, color: '#FFFFFF' },
  { left: '88%', char: '•', size: 5.5, duration: '14s', delay: '4.8s', opacity: 0.55, color: '#DC2626' },
  { left: '95%', char: '❄', size: 13, duration: '12.8s', delay: '1.9s', opacity: 0.65, color: '#FFFFFF' },
];

const GARLAND_BULBS = [
  { x: 35, y: 14, color: '#DC2626', delay: '0s' },
  { x: 95, y: 20, color: '#F7C600', delay: '0.5s' },
  { x: 155, y: 13, color: '#FFF7D6', delay: '1.0s' },
  { x: 215, y: 20, color: '#DC2626', delay: '0.3s' },
  { x: 275, y: 13, color: '#F7C600', delay: '0.8s' },
  { x: 335, y: 20, color: '#FFF7D6', delay: '1.3s' },
  { x: 395, y: 13, color: '#DC2626', delay: '0.4s' },
  { x: 455, y: 20, color: '#F7C600', delay: '0.9s' },
  { x: 515, y: 13, color: '#FFF7D6', delay: '1.4s' },
  { x: 575, y: 20, color: '#DC2626', delay: '0.2s' },
  { x: 635, y: 13, color: '#F7C600', delay: '0.7s' },
  { x: 695, y: 20, color: '#FFF7D6', delay: '1.2s' },
  { x: 755, y: 13, color: '#DC2626', delay: '0.6s' },
  { x: 815, y: 20, color: '#F7C600', delay: '1.1s' },
  { x: 875, y: 13, color: '#FFF7D6', delay: '0.1s' },
  { x: 935, y: 20, color: '#DC2626', delay: '0.9s' },
  { x: 995, y: 13, color: '#F7C600', delay: '1.5s' },
  { x: 1055, y: 20, color: '#FFF7D6', delay: '0.4s' },
  { x: 1115, y: 13, color: '#DC2626', delay: '1.0s' },
  { x: 1170, y: 19, color: '#F7C600', delay: '0.6s' },
];

const HERO_BAUBLES = [
  { x: 55, y: 24, r: 7, fill: '#DC2626', delay: '0s' },
  { x: 120, y: 31, r: 8, fill: '#F7C600', delay: '0.4s' },
  { x: 185, y: 22, r: 6.5, fill: '#EF4444', delay: '0.9s' },
  { x: 265, y: 30, r: 8, fill: '#F7C600', delay: '0.2s' },
  { x: 340, y: 22, r: 7.5, fill: '#DC2626', delay: '1.1s' },
  { x: 420, y: 32, r: 8.5, fill: '#F7C600', delay: '0.6s' },
  { x: 500, y: 23, r: 7, fill: '#DC2626', delay: '1.4s' },
  { x: 580, y: 31, r: 8, fill: '#F7C600', delay: '0.3s' },
  { x: 660, y: 22, r: 7, fill: '#EF4444', delay: '0.8s' },
  { x: 740, y: 31, r: 8.5, fill: '#F7C600', delay: '1.2s' },
  { x: 820, y: 23, r: 7, fill: '#DC2626', delay: '0.5s' },
  { x: 900, y: 31, r: 8, fill: '#F7C600', delay: '1.0s' },
  { x: 980, y: 22, r: 7.5, fill: '#DC2626', delay: '0.1s' },
  { x: 1060, y: 31, r: 8, fill: '#F7C600', delay: '0.7s' },
  { x: 1135, y: 23, r: 7, fill: '#EF4444', delay: '1.3s' },
];

export function FestiveTopBanner() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="no-print relative bg-gradient-to-r from-[#7F1D1D] via-[#B91C1C] to-[#7F1D1D] text-white border-b-2 border-[#F7C600] overflow-hidden">
      <div className="relative max-w-[1200px] mx-auto px-5 md:px-8 py-2.5 flex items-center justify-center text-center pr-10">
        <p className="text-[11px] sm:text-xs font-bold tracking-wide text-white leading-snug">
          🎄 Joyeuses Fêtes !{' '}
          <span className="text-[#FDE047]">HAÏDA VSL</span> vous souhaite une bonne et heureuse
          année 2027 🎉
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Masquer le bandeau de fête"
          className="absolute right-3 md:right-6 p-1 text-amber-100 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function SantaHat({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M8 38 C12 16, 28 4, 46 10 C53 12, 57 18, 56 26 C52 20, 46 19, 41 22 C37 25, 34 31, 34 38 Z"
        fill="#DC2626"
      />
      <path
        d="M14 35 C18 20, 30 10, 44 13 C38 15, 30 22, 26 35 Z"
        fill="#EF4444"
        opacity="0.55"
      />
      <circle cx="55" cy="28" r="6.5" fill="#FFFFFF" />
      <circle cx="54" cy="27" r="6.5" fill="#F8FAFC" opacity="0.7" />
      <rect x="4" y="34" width="38" height="12" rx="6" fill="#FFFFFF" />
      <rect x="5" y="40" width="36" height="5" rx="2.5" fill="#E2E8F0" opacity="0.55" />
    </svg>
  );
}

export function HeroChristmasGarland() {
  return (
    <div
      className="no-print relative w-full h-11 md:h-12 overflow-hidden pointer-events-none select-none z-10"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 48"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
      >
        <defs>
          <radialGradient id="baubleShine" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path
          d="M0 4 Q 75 26, 150 6 T 300 6 T 450 6 T 600 6 T 750 6 T 900 6 T 1050 6 T 1200 4"
          stroke="#14532D"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d="M0 4 Q 75 26, 150 6 T 300 6 T 450 6 T 600 6 T 750 6 T 900 6 T 1050 6 T 1200 4"
          stroke="#16A34A"
          strokeWidth="5"
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
        <path
          d="M0 6 Q 75 28, 150 8 T 300 8 T 450 8 T 600 8 T 750 8 T 900 8 T 1050 8 T 1200 6"
          stroke="#F7C600"
          strokeWidth="1.4"
          strokeOpacity="0.7"
        />
        {HERO_BAUBLES.map((b, idx) => (
          <g key={idx}>
            <line
              x1={b.x}
              y1={b.y - b.r - 6}
              x2={b.x}
              y2={b.y - b.r + 1}
              stroke="#F7C600"
              strokeWidth="1.2"
            />
            <rect
              x={b.x - 2.5}
              y={b.y - b.r - 1}
              width="5"
              height="3"
              rx="1"
              fill="#FDE047"
            />
            <circle
              cx={b.x}
              cy={b.y}
              r={b.r}
              fill={b.fill}
              className="haida-bulb-glow"
              style={{ animationDelay: b.delay }}
            />
            <circle cx={b.x - b.r * 0.25} cy={b.y - b.r * 0.25} r={b.r * 0.45} fill="url(#baubleShine)" />
          </g>
        ))}
      </svg>
    </div>
  );
}

export function FestiveSparklesOverlay() {
  return (
    <div
      className="no-print fixed inset-0 pointer-events-none z-30 overflow-hidden"
      aria-hidden="true"
    >
      {SNOWFLAKES.map((flake, index) => (
        <span
          key={index}
          className="haida-snowflake"
          style={{
            left: flake.left,
            fontSize: `${flake.size}px`,
            color: flake.color,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            textShadow:
              flake.color === '#FFFFFF'
                ? '0 0 6px rgba(255,255,255,0.75)'
                : `0 0 7px ${flake.color}`,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}

export function FestiveGarland() {
  return (
    <div
      className="no-print relative w-full h-7 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 28"
        preserveAspectRatio="none"
        className="w-full h-full block"
        fill="none"
      >
        <path
          d="M0 6 Q 60 22, 120 8 T 240 8 T 360 8 T 480 8 T 600 8 T 720 8 T 840 8 T 960 8 T 1080 8 T 1200 6"
          stroke="#F7C600"
          strokeOpacity="0.55"
          strokeWidth="1.2"
        />
        {GARLAND_BULBS.map((bulb, idx) => (
          <g key={idx}>
            <circle
              cx={bulb.x}
              cy={bulb.y}
              r="5.5"
              fill={bulb.color}
              opacity="0.25"
              className="haida-bulb-glow"
              style={{ animationDelay: bulb.delay }}
            />
            <circle
              cx={bulb.x}
              cy={bulb.y}
              r="2.8"
              fill={bulb.color}
              className="haida-bulb-glow"
              style={{ animationDelay: bulb.delay }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
