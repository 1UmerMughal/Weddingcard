import { useEffect, useState } from 'react';
import { FLORAL_ASSETS } from '../lib/invitation';

function FallbackBotanicalCorner({ position }: { position: 'top-right' | 'bottom-left' }) {
  const isTopRight = position === 'top-right';
  return (
    <svg
      viewBox="0 0 220 220"
      className={`w-full h-full opacity-75 ${isTopRight ? '' : 'rotate-180'}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M220 20C180 28 148 56 128 96M200 0C165 36 146 66 136 112M220 62C188 78 164 106 148 142"
        stroke="#1F4F3C"
        strokeWidth="1.4"
      />
      <circle cx="176" cy="48" r="24" fill="#5B1426" fillOpacity="0.16" />
      <circle cx="176" cy="48" r="14" fill="#5B1426" fillOpacity="0.28" />
      <circle cx="142" cy="36" r="16" fill="#C9A24D" fillOpacity="0.2" />
      <circle cx="188" cy="92" r="15" fill="#5B1426" fillOpacity="0.14" />
      <ellipse cx="116" cy="38" rx="18" ry="8" transform="rotate(-24 116 38)" fill="#1F4F3C" fillOpacity="0.22" />
      <ellipse cx="192" cy="134" rx="16" ry="7" transform="rotate(64 192 134)" fill="#1F4F3C" fillOpacity="0.2" />
    </svg>
  );
}

export function FloralCorners() {
  const [parallaxOffset, setParallaxOffset] = useState(0);
  const [topRightError, setTopRightError] = useState(false);
  const [bottomLeftError, setBottomLeftError] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setParallaxOffset(window.scrollY || 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Top-Right Watercolor Floral Cluster */}
      <div
        className="floral-bloom-tr pointer-events-none absolute -top-2 -right-2 w-48 h-48 sm:w-64 sm:h-64 z-10"
        aria-hidden="true"
      >
        <div
          className="w-full h-full will-change-transform"
          style={{ transform: `translateY(${(parallaxOffset * 0.06).toFixed(1)}px)` }}
        >
          {topRightError ? (
            <FallbackBotanicalCorner position="top-right" />
          ) : (
            <img
              src={FLORAL_ASSETS.topRight}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setTopRightError(true)}
              className="w-full h-full object-contain object-right-top mix-blend-multiply select-none"
            />
          )}
        </div>
      </div>

      {/* Bottom-Left Watercolor Floral Cluster */}
      <div
        className="floral-bloom-bl pointer-events-none absolute -bottom-2 -left-2 w-48 h-48 sm:w-64 sm:h-64 z-10"
        aria-hidden="true"
      >
        <div
          className="w-full h-full will-change-transform"
          style={{ transform: `translateY(${(-parallaxOffset * 0.05).toFixed(1)}px)` }}
        >
          {bottomLeftError ? (
            <FallbackBotanicalCorner position="bottom-left" />
          ) : (
            <img
              src={FLORAL_ASSETS.bottomLeft}
              alt=""
              referrerPolicy="no-referrer"
              onError={() => setBottomLeftError(true)}
              className="w-full h-full object-contain object-left-bottom mix-blend-multiply select-none"
            />
          )}
        </div>
      </div>
    </>
  );
}
