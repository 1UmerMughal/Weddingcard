import { Mail } from 'lucide-react';
import { INVITATION_DETAILS } from '../lib/invitation';

interface EnvelopeOverlayProps {
  isOpen: boolean;
  isDismissed: boolean;
  isHidden: boolean;
  onOpen: () => void;
}

export function EnvelopeOverlay({
  isOpen,
  isDismissed,
  isHidden,
  onOpen,
}: EnvelopeOverlayProps) {
  if (isHidden) {
    return null;
  }

  return (
    <div
      className={`envelope-overlay fixed inset-0 z-50 flex flex-col items-center justify-center px-6 py-8 invitation-backdrop ${
        isDismissed ? 'is-dismissed' : ''
      }`}
      role="region"
      aria-label="Wedding Invitation Envelope"
    >
      <p className="font-serif-editorial italic text-2xl sm:text-[26px] text-burgundy-dark text-center mb-8 tracking-wide">
        You are cordially invited
      </p>

      <div className="envelope-stage w-full max-w-sm">
        <button
          type="button"
          onClick={onOpen}
          disabled={isOpen}
          aria-label="Tap to open wedding invitation envelope"
          className={`envelope-float relative w-full aspect-[4/3] rounded-md bg-burgundy-rich border border-gold-foil shadow-2xl cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-foil focus-visible:ring-offset-4 focus-visible:ring-offset-ivory-paper text-left overflow-hidden ${
            isOpen ? 'envelope-open' : ''
          }`}
        >
          {/* Inner ivory invitation preview card sliding out */}
          <div className="envelope-letter-preview absolute inset-x-4 top-4 bottom-4 rounded-sm ivory-paper-surface border border-gold-foil flex flex-col items-center justify-center p-4 opacity-95 shadow-inner">
            <span
              className="font-arabic text-xl sm:text-2xl text-burgundy-dark text-center leading-relaxed"
              dir="rtl"
              lang="ar"
            >
              {INVITATION_DETAILS.bismillah}
            </span>
            <span className="font-display text-3xl sm:text-[34px] text-burgundy-dark mt-1 leading-tight">
              {INVITATION_DETAILS.brideShort} &amp; {INVITATION_DETAILS.groomShort}
            </span>
          </div>

          {/* Envelope pocket body */}
          <div className="absolute inset-x-0 bottom-0 h-3/5 bg-burgundy-dark border-t border-gold-foil/60 z-10">
            <div className="absolute inset-3 border border-gold-foil/35 rounded-sm pointer-events-none" />
          </div>

          {/* Envelope triangular diagonal fold lines */}
          <svg
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full z-10 pointer-events-none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="300"
              x2="200"
              y2="145"
              stroke="rgba(201,162,77,0.28)"
              strokeWidth="1"
            />
            <line
              x1="400"
              y1="300"
              x2="200"
              y2="145"
              stroke="rgba(201,162,77,0.28)"
              strokeWidth="1"
            />
          </svg>

          {/* Envelope top triangular flap */}
          <div className="envelope-flap absolute inset-x-0 top-0 h-[56%] z-20 pointer-events-none">
            <svg
              viewBox="0 0 400 180"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-md"
              aria-hidden="true"
            >
              <polygon
                points="0,0 400,0 200,175"
                fill="#5B1426"
                stroke="#C9A24D"
                strokeWidth="2"
              />
              <polygon
                points="14,5 386,5 200,162"
                fill="none"
                stroke="#EBC168"
                strokeWidth="0.9"
                opacity="0.65"
              />
            </svg>
          </div>

          {/* Metallic Gold Wax Seal with M & S */}
          <div
            className="wax-seal seal-shimmer absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 z-30 w-20 h-20 rounded-full flex items-center justify-center"
            aria-hidden="true"
          >
            <span className="font-serif-editorial font-bold text-xl text-burgundy-dark tracking-wider">
              {INVITATION_DETAILS.sealMonogram}
            </span>
          </div>
        </button>
      </div>

      <button
        type="button"
        onClick={onOpen}
        disabled={isOpen}
        className="tap-pulse mt-9 inline-flex items-center justify-center gap-2.5 px-7 py-3 min-h-[44px] rounded-full border border-gold-foil bg-ivory-paper/90 text-burgundy-dark font-serif-editorial font-bold text-sm uppercase tracking-[0.16em] shadow-sm transition-colors duration-200 hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-foil whitespace-nowrap shrink-0 cursor-pointer disabled:cursor-default"
      >
        <Mail className="w-4 h-4 text-gold-deep shrink-0" aria-hidden="true" />
        <span>Tap to Open Invitation</span>
      </button>

      <p className="mt-5 font-serif-editorial text-sm text-on-surface-variant tracking-wide">
        {INVITATION_DETAILS.brideShort} &amp; {INVITATION_DETAILS.groomShort} · 12 January 2027
      </p>
    </div>
  );
}
