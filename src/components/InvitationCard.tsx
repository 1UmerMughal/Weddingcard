import { useEffect, useState } from 'react';
import {
  CalendarPlus,
  Download,
  MapPin,
  RotateCcw,
  Share2,
} from 'lucide-react';
import {
  INVITATION_DETAILS,
  buildShareMessage,
  downloadCalendarIcs,
} from '../lib/invitation';
import { CountdownTimer } from './CountdownTimer';
import { FloralCorners } from './FloralCorners';

interface InvitationCardProps {
  isEntered: boolean;
  revealCycle: number;
  onReplayEnvelope: () => void;
}

export function InvitationCard({
  isEntered,
  revealCycle,
  onReplayEnvelope,
}: InvitationCardProps) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [showBrideName, setShowBrideName] = useState(false);
  const [showWithWord, setShowWithWord] = useState(false);
  const [showGroomName, setShowGroomName] = useState(false);
  const [shareFeedback, setShareFeedback] = useState('');

  useEffect(() => {
    if (!isEntered) {
      setVisibleCount(0);
      setShowBrideName(false);
      setShowWithWord(false);
      setShowGroomName(false);
      return;
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisibleCount(12);
      setShowBrideName(true);
      setShowWithWord(true);
      setShowGroomName(true);
      return;
    }

    const timers: number[] = [];
    const totalSections = 9;
    for (let i = 1; i <= totalSections; i++) {
      timers.push(
        window.setTimeout(() => {
          setVisibleCount(i);
        }, 160 + (i - 1) * 140)
      );
    }

    timers.push(window.setTimeout(() => setShowBrideName(true), 680));
    timers.push(window.setTimeout(() => setShowWithWord(true), 1320));
    timers.push(window.setTimeout(() => setShowGroomName(true), 1650));

    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [isEntered, revealCycle]);

  const handleShare = async () => {
    const currentUrl = window.location.href;
    const shareText = buildShareMessage(currentUrl);
    const shareData = {
      title: 'Barat Invitation — Manahil Javed Khan & Syed Moheet Ali',
      text: `You are cordially invited to the Barat Ceremony of ${INVITATION_DETAILS.brideName} & ${INVITATION_DETAILS.groomName} on ${INVITATION_DETAILS.eventDateDisplay} at ${INVITATION_DETAILS.venueDisplay}.`,
      url: currentUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShareFeedback('Invitation shared.');
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    try {
      await navigator.clipboard.writeText(shareText);
      setShareFeedback('Invitation details copied — ready to paste in WhatsApp.');
    } catch {
      setShareFeedback('Copy the link from your browser address bar to share this invitation.');
    }
  };

  const revealClass = (index: number) =>
    `reveal-section ${visibleCount >= index ? 'is-visible' : ''}`;

  return (
    <main className="min-h-screen w-full invitation-backdrop flex flex-col items-center justify-start px-3 py-6 sm:px-6 sm:py-10 relative overflow-x-hidden">
      <article
        className={`invitation-card-shell relative w-full max-w-[600px] rounded-md ivory-paper-surface shadow-[0_24px_70px_-20px_rgba(62,0,18,0.28)] overflow-hidden border border-gold-foil/55 opacity-0 scale-95 ${
          isEntered ? 'is-entered' : ''
        }`}
      >
        {/* Animated Gold Foil Double Border SVG */}
        <svg
          className="pointer-events-none absolute inset-0 w-full h-full z-20"
          viewBox="0 0 600 1200"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <rect
            x="12"
            y="12"
            width="576"
            height="1176"
            fill="none"
            stroke="#C9A24D"
            strokeWidth="1.6"
            vectorEffect="non-scaling-stroke"
            className="gold-border-draw"
          />
          <rect
            x="20"
            y="20"
            width="560"
            height="1160"
            fill="none"
            stroke="#EBC168"
            strokeWidth="0.9"
            opacity="0.8"
            vectorEffect="non-scaling-stroke"
            className="gold-border-draw"
          />
        </svg>

        {/* Corner Watercolor Peonies, Roses & Eucalyptus Leaves */}
        <FloralCorners />

        {/* Subtle Floating Golden Sparkles */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden" aria-hidden="true">
          <span className="sparkle-particle absolute top-28 left-8 w-1.5 h-1.5 rounded-full bg-gold-shimmer" />
          <span
            className="sparkle-particle absolute top-1/3 right-10 w-2 h-2 rounded-full bg-gold-foil"
            style={{ animationDelay: '1.4s' }}
          />
          <span
            className="sparkle-particle absolute top-2/3 left-10 w-1.5 h-1.5 rounded-full bg-gold-shimmer"
            style={{ animationDelay: '2.6s' }}
          />
          <span
            className="sparkle-particle absolute bottom-28 right-12 w-2 h-2 rounded-full bg-gold-foil"
            style={{ animationDelay: '3.5s' }}
          />
        </div>

        {/* Invitation Content */}
        <div className="relative z-30 px-7 py-12 sm:px-12 sm:py-14 flex flex-col items-center text-center gap-6">
          {/* Bismillah & Sacred Verses */}
          <section className={`${revealClass(1)} flex flex-col items-center gap-2 pt-6 max-w-prose`}>
            <p
              className="font-arabic font-bold text-[28px] sm:text-[32px] text-burgundy-dark leading-relaxed"
              dir="rtl"
              lang="ar"
            >
              {INVITATION_DETAILS.bismillah}
            </p>

            <p
              className="font-arabic text-[22px] sm:text-2xl text-burgundy-dark mt-2 leading-relaxed"
              dir="rtl"
              lang="ar"
            >
              {INVITATION_DETAILS.quranArabic}
            </p>
            <p className="font-serif-editorial italic text-base text-on-surface-variant">
              {INVITATION_DETAILS.quranTranslation}
            </p>

            <p
              className="font-arabic text-[21px] sm:text-[23px] text-burgundy-dark mt-2 leading-relaxed"
              dir="rtl"
              lang="ar"
            >
              {INVITATION_DETAILS.hadithArabic}
            </p>
            <p className="font-serif-editorial italic text-base text-on-surface-variant">
              {INVITATION_DETAILS.hadithTranslation}
            </p>
          </section>

          {/* Gold Ornamental Divider with Central Burgundy Diamond */}
          <div
            className={`${revealClass(2)} w-full max-w-xs flex items-center justify-center gap-2.5`}
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-gold-foil" />
            <span className="w-2 h-2 rotate-45 border border-gold-foil" />
            <span className="w-3.5 h-3.5 rotate-45 bg-burgundy-dark border border-gold-foil shadow-sm" />
            <span className="w-2 h-2 rotate-45 border border-gold-foil" />
            <span className="h-px flex-1 bg-gold-foil" />
          </div>

          {/* Host & Barat Ceremony Intro */}
          <section className={`${revealClass(3)} flex flex-col items-center gap-2 max-w-prose`}>
            <p className="font-serif-editorial font-semibold text-xl sm:text-[22px] text-burgundy-dark leading-snug">
              {INVITATION_DETAILS.hostLine}
            </p>
            <p className="font-serif-editorial text-lg text-on-surface leading-relaxed">
              {INVITATION_DETAILS.requestLine}
            </p>
            <p className="font-serif-editorial font-bold text-sm sm:text-[15px] uppercase tracking-[0.2em] text-gold-deep border-y border-gold-foil/65 py-1.5 px-5 my-1.5">
              {INVITATION_DETAILS.ceremonyLabel}
            </p>
            <p className="font-serif-editorial italic text-lg text-on-surface-variant">
              {INVITATION_DETAILS.daughterLine}
            </p>
          </section>

          {/* Romantic Calligraphy Name Animation */}
          <section className="w-full min-w-0 flex flex-col items-center gap-2 py-1">
            <div
              className={`signature-reveal flex flex-col items-center ${
                showBrideName ? 'is-visible' : ''
              }`}
            >
              <h1 className="font-display text-[44px] sm:text-[58px] text-burgundy-dark gold-shimmer-text leading-[1.12] px-2">
                {INVITATION_DETAILS.brideName}
              </h1>
              <p className="font-serif-editorial text-base text-on-surface-variant mt-1">
                {INVITATION_DETAILS.brideParent}
              </p>
            </div>

            <span
              className={`reveal-section font-serif-editorial italic text-2xl text-gold-deep my-0.5 ${
                showWithWord ? 'is-visible' : ''
              }`}
            >
              with
            </span>

            <div
              className={`signature-reveal flex flex-col items-center ${
                showGroomName ? 'is-visible' : ''
              }`}
            >
              <h2 className="font-display text-[44px] sm:text-[58px] text-burgundy-dark gold-shimmer-text leading-[1.12] px-2">
                {INVITATION_DETAILS.groomName}
              </h2>
              <p className="font-serif-editorial text-base text-on-surface-variant mt-1">
                {INVITATION_DETAILS.groomParent}
              </p>
            </div>
          </section>

          {/* Date & Venue */}
          <section className={`${revealClass(4)} flex flex-col items-center gap-1`}>
            <p className="font-serif-editorial font-semibold text-2xl sm:text-[26px] text-burgundy-dark">
              {INVITATION_DETAILS.eventDateDisplay}
            </p>
            <p className="font-serif-editorial text-lg text-on-surface">
              {INVITATION_DETAILS.venueDisplay}
            </p>
          </section>

          {/* Event Schedule (Burgundy Rich Card with Gold Hairline Dividers) */}
          <section className={`${revealClass(5)} w-full`} aria-label="Event Schedule">
            <div className="bg-burgundy-rich text-on-primary-container border border-gold-foil rounded-md p-4 sm:p-6 shadow-lg">
              <div className="grid grid-cols-3 divide-x divide-gold-foil/40 items-stretch">
                {INVITATION_DETAILS.schedule.map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col items-center justify-center px-1.5 sm:px-3 gap-1"
                  >
                    <span className="font-serif-editorial font-semibold text-[11px] sm:text-xs uppercase tracking-[0.1em] text-gold-shimmer leading-snug">
                      {item.label}
                    </span>
                    <span className="font-serif-editorial text-base sm:text-lg text-white tabular-nums whitespace-nowrap">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Live Countdown Timer */}
          <section
            className={`${revealClass(6)} w-full flex flex-col items-center gap-3`}
            aria-label="Countdown to Barat"
          >
            <p className="font-serif-editorial font-semibold text-xs uppercase tracking-[0.16em] text-gold-deep">
              Counting Down to the Blessed Evening
            </p>
            <CountdownTimer />
          </section>

          {/* Interactive Actions */}
          <section
            className={`${revealClass(7)} w-full flex flex-col gap-3 pt-1`}
            aria-label="Invitation Actions"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <a
                href={INVITATION_DETAILS.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-sm bg-surface-container-low text-burgundy-dark border border-gold-foil font-serif-editorial font-bold text-xs uppercase tracking-[0.11em] transition-colors duration-200 hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-foil whitespace-nowrap"
              >
                <MapPin className="w-3.5 h-3.5 text-gold-deep shrink-0" aria-hidden="true" />
                <span>View Venue</span>
              </a>

              <a
                href={INVITATION_DETAILS.googleCalendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold-shimmer min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-sm bg-surface-container-low text-burgundy-dark border border-gold-foil font-serif-editorial font-bold text-xs uppercase tracking-[0.11em] transition-colors duration-200 hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-foil whitespace-nowrap"
              >
                <CalendarPlus className="w-3.5 h-3.5 text-gold-deep shrink-0" aria-hidden="true" />
                <span>Add to Calendar</span>
              </a>

              <button
                type="button"
                onClick={handleShare}
                className="btn-gold-shimmer min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-sm bg-surface-container-low text-burgundy-dark border border-gold-foil font-serif-editorial font-bold text-xs uppercase tracking-[0.11em] transition-colors duration-200 hover:bg-secondary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-foil whitespace-nowrap cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-gold-deep shrink-0" aria-hidden="true" />
                <span>Share Invitation</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-4 text-xs font-serif-editorial text-on-surface-variant">
              <button
                type="button"
                onClick={downloadCalendarIcs}
                className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-gold-foil/60 hover:text-burgundy-dark transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-gold-deep shrink-0" aria-hidden="true" />
                <span>Download .ics file</span>
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onReplayEnvelope}
                className="inline-flex items-center gap-1.5 underline underline-offset-4 decoration-gold-foil/60 hover:text-burgundy-dark transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-gold-deep shrink-0" aria-hidden="true" />
                <span>Replay envelope</span>
              </button>
            </div>

            {shareFeedback && (
              <p
                className="font-serif-editorial text-sm text-leaf-green"
                role="status"
                aria-live="polite"
              >
                {shareFeedback}
              </p>
            )}
          </section>

          {/* Gold Ornamental Divider */}
          <div
            className={`${revealClass(8)} w-full max-w-xs flex items-center justify-center gap-2.5`}
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-gold-foil" />
            <span className="w-2.5 h-2.5 rotate-45 bg-burgundy-dark border border-gold-foil" />
            <span className="h-px flex-1 bg-gold-foil" />
          </div>

          {/* Closing Quote & R.S.V.P. Contacts */}
          <footer
            className={`${revealClass(9)} flex flex-col items-center gap-2.5 pb-6 max-w-prose`}
          >
            <p className="font-serif-editorial italic text-lg text-on-surface leading-relaxed">
              {INVITATION_DETAILS.closingQuote}
            </p>
            <p className="font-serif-editorial font-bold text-sm uppercase tracking-[0.2em] text-burgundy-dark mt-1">
              R.S.V.P.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-1.5 sm:gap-6 font-serif-editorial text-base text-on-surface-variant">
              {INVITATION_DETAILS.contacts.map((contact) => (
                <a
                  key={contact.displayPhone}
                  href={contact.telHref}
                  className="hover:text-burgundy-dark transition-colors tabular-nums underline-offset-4 hover:underline"
                >
                  {contact.name}: {contact.displayPhone}
                </a>
              ))}
            </div>
          </footer>
        </div>
      </article>
    </main>
  );
}
