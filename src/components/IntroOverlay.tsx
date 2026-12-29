import { useEffect, useRef, useState } from 'react';
import { SALON_INFO } from '../data/salonData';

function PolishBottleSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      {/* Cap */}
      <rect x="38" y="10" width="20" height="32" rx="4" fill="#C2479B" />
      <rect x="41" y="14" width="4" height="24" rx="2" fill="#FFD8EB" fillOpacity="0.45" />
      {/* Neck */}
      <rect x="42" y="42" width="12" height="6" fill="#C9CCD6" />
      {/* Glass body */}
      <rect x="24" y="48" width="48" height="38" rx="10" fill="#E9DDF2" fillOpacity="0.92" />
      {/* Glossy shade inside */}
      <rect x="29" y="57" width="38" height="24" rx="6" fill="#A32C81" />
      {/* Specular highlight */}
      <path d="M35 61 V75" stroke="#FFD8EB" strokeWidth="3.2" strokeLinecap="round" opacity="0.7" />
    </svg>
  );
}

function AlmondNailSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      {/* Sculpted almond tip */}
      <path
        d="M48 10 C64 26 70 50 66 78 C64 84 32 84 30 78 C26 50 32 26 48 10 Z"
        fill="#E9DDF2"
        stroke="#C2479B"
        strokeWidth="2.5"
      />
      {/* Cat-eye shimmer band */}
      <path
        d="M34 62 Q48 44 62 32"
        stroke="#C2479B"
        strokeWidth="8"
        strokeLinecap="round"
        opacity="0.78"
      />
      {/* French glazed highlight */}
      <path
        d="M37 26 C42 18 54 18 59 26"
        stroke="#FFD8EB"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <circle cx="48" cy="48" r="3" fill="#FFFFFF" />
    </svg>
  );
}

function FineBrushSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 56" fill="none" className={className} aria-hidden="true">
      {/* Handle */}
      <rect x="10" y="23" width="60" height="10" rx="5" fill="#E9DDF2" />
      <rect x="64" y="22" width="12" height="12" rx="2" fill="#C9CCD6" />
      {/* Precision liner bristles */}
      <path d="M76 24 L102 27.5 L76 32 Z" fill="#C2479B" />
      {/* Gloss droplet */}
      <circle cx="104" cy="28" r="3" fill="#FFD8EB" />
      <line x1="20" y1="26" x2="54" y2="26" stroke="#C2479B" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

function LashWandSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 56" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="24" width="46" height="8" rx="4" fill="#C9CCD6" />
      <line x1="54" y1="28" x2="72" y2="28" stroke="#E9DDF2" strokeWidth="2.6" />
      {/* Spoolie bristles */}
      {[74, 79, 84, 89, 94, 99].map((x, idx) => (
        <line
          key={x}
          x1={x}
          y1={idx === 0 || idx === 5 ? 21 : 17}
          x2={x}
          y2={idx === 0 || idx === 5 ? 35 : 39}
          stroke={idx % 2 === 0 ? '#FFD8EB' : '#C2479B'}
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

function OilDropperSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
      {/* Pipette bulb */}
      <path d="M40 16 C40 8 56 8 56 16 V28 H40 Z" fill="#C2479B" />
      {/* Collar */}
      <rect x="35" y="28" width="26" height="9" rx="3" fill="#C9CCD6" />
      {/* Glass tube */}
      <path d="M43 37 H53 L50 70 H46 Z" fill="#E9DDF2" fillOpacity="0.9" />
      {/* Oil droplet */}
      <path d="M48 73 C53 80 54 84 48 87 C42 84 43 80 48 73 Z" fill="#FFD8EB" />
    </svg>
  );
}

function NailFileSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 112 40" fill="none" className={className} aria-hidden="true">
      <rect x="8" y="10" width="96" height="20" rx="10" fill="#E9DDF2" stroke="#C2479B" strokeWidth="2" />
      <line x1="20" y1="20" x2="92" y2="20" stroke="#C2479B" strokeWidth="2" strokeDasharray="4 4" opacity="0.7" />
    </svg>
  );
}

function SparkStarSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16 2 L19.2 12.8 L30 16 L19.2 19.2 L16 30 L12.8 19.2 L2 16 L12.8 12.8 Z" />
    </svg>
  );
}

interface IntroOverlayProps {
  onComplete: () => void;
}

export function IntroOverlay({ onComplete }: IntroOverlayProps) {
  const [phase, setPhase] = useState<'playing' | 'opening' | 'done'>('playing');
  const skipTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setPhase('done');
      onComplete();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const openTimer = window.setTimeout(() => {
      setPhase('opening');
      document.body.style.overflow = prevOverflow;
    }, 2350);

    const doneTimer = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 3150);

    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
      if (skipTimerRef.current !== null) {
        window.clearTimeout(skipTimerRef.current);
      }
      document.body.style.overflow = prevOverflow;
    };
  }, [onComplete]);

  const handleSkip = () => {
    document.body.style.overflow = '';
    setPhase('opening');
    if (skipTimerRef.current !== null) {
      window.clearTimeout(skipTimerRef.current);
    }
    skipTimerRef.current = window.setTimeout(() => {
      setPhase('done');
      onComplete();
    }, 520);
  };

  if (phase === 'done') return null;

  const isOpening = phase === 'opening';

  return (
    <div
      role="dialog"
      aria-label="Beyond Nails Mysore intro animation"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden ${
        isOpening ? 'pointer-events-none' : ''
      }`}
    >
      {/* Top Curtain Half */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-1/2 bg-[#16081E] border-b border-orchid/30 transition-transform duration-[760ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
        style={{
          transform: isOpening ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
        }}
      />

      {/* Bottom Curtain Half */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#16081E] border-t border-orchid/30 transition-transform duration-[760ms] ease-[cubic-bezier(0.76,0,0.24,1)] will-change-transform"
        style={{
          transform: isOpening ? 'translate3d(0, 100%, 0)' : 'translate3d(0, 0, 0)',
        }}
      />

      {/* Ambient radial orchid stage glow */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
        style={{
          background:
            'radial-gradient(ellipse 58% 48% at 50% 50%, rgba(194, 71, 155, 0.24), transparent 72%)',
        }}
      />

      {/* Moving Nail & Lash Studio Accessories Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="intro-orbit-a absolute top-[12%] left-[8%] md:left-[12%] w-20 sm:w-28 md:w-32 drop-shadow-[0_14px_30px_rgba(194,71,155,0.28)]">
          <PolishBottleSvg className="w-full h-full" />
        </div>

        <div className="intro-orbit-b absolute top-[14%] right-[8%] md:right-[13%] w-20 sm:w-28 md:w-32 drop-shadow-[0_14px_30px_rgba(194,71,155,0.22)]">
          <AlmondNailSvg className="w-full h-full" />
        </div>

        <div className="intro-orbit-c absolute bottom-[16%] left-[10%] md:left-[16%] w-24 sm:w-32 md:w-36 drop-shadow-[0_12px_28px_rgba(0,0,0,0.45)]">
          <FineBrushSvg className="w-full h-full" />
        </div>

        <div className="intro-orbit-d absolute bottom-[15%] right-[9%] md:right-[14%] w-24 sm:w-32 md:w-36 drop-shadow-[0_12px_28px_rgba(194,71,155,0.25)]">
          <LashWandSvg className="w-full h-full" />
        </div>

        <div className="hidden sm:block intro-orbit-b absolute top-[50%] left-[5%] md:left-[9%] w-20 md:w-24 opacity-80">
          <OilDropperSvg className="w-full h-full" />
        </div>

        <div className="hidden sm:block intro-orbit-a absolute top-[48%] right-[6%] md:right-[10%] w-24 md:w-28 opacity-85">
          <NailFileSvg className="w-full h-full" />
        </div>

        <SparkStarSvg className="studio-badge-spin absolute top-[28%] left-[30%] w-5 h-5 text-secondary-container/80" />
        <SparkStarSvg className="studio-badge-spin absolute bottom-[30%] right-[28%] w-6 h-6 text-orchid" />
        <SparkStarSvg className="studio-badge-spin absolute top-[24%] right-[33%] w-4 h-4 text-pale-lilac/70" />
      </div>

      {/* Center Company Name Opening Up */}
      <div
        className={`relative z-10 text-center px-6 flex flex-col items-center transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpening ? 'opacity-0 scale-110' : 'opacity-100 scale-100'
        }`}
      >
        <div className="intro-line-expand w-44 sm:w-64 h-px bg-gradient-to-r from-transparent via-orchid to-transparent mb-4" />

        <h1 className="intro-title-open font-display font-semibold text-[clamp(2.75rem,8.5vw,6.25rem)] leading-[1.02] text-pure-white drop-shadow-[0_10px_40px_rgba(194,71,155,0.35)]">
          {SALON_INFO.brand}
        </h1>

        <div className="intro-line-expand w-44 sm:w-64 h-px bg-gradient-to-r from-transparent via-secondary-container to-transparent mt-4" />

        <p className="intro-sub-rise mt-4 font-label text-xs sm:text-sm font-semibold uppercase tracking-[0.26em] text-secondary-container">
          Nail &amp; Lash Studio · Mysuru
        </p>
      </div>

      {/* Skip Intro Button */}
      {!isOpening && (
        <button
          type="button"
          onClick={handleSkip}
          className="absolute bottom-6 right-6 z-20 rounded-full border border-white/25 bg-[#16081E]/80 backdrop-blur-sm px-4 py-2 font-label text-xs font-semibold uppercase tracking-[0.08em] text-on-dark-surface-variant hover:border-orchid hover:text-pure-white transition-colors cursor-pointer"
        >
          Skip Intro
        </button>
      )}
    </div>
  );
}
