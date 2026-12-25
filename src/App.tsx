import { useCallback, useEffect, useRef, useState } from 'react';
import { EnvelopeOverlay } from './components/EnvelopeOverlay';
import { InvitationCard } from './components/InvitationCard';

export default function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(false);
  const [envelopeDismissed, setEnvelopeDismissed] = useState(false);
  const [envelopeHidden, setEnvelopeHidden] = useState(false);
  const [cardEntered, setCardEntered] = useState(false);
  const [revealCycle, setRevealCycle] = useState(0);

  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const handleOpenEnvelope = useCallback(() => {
    if (envelopeOpen) return;
    setEnvelopeOpen(true);

    const dismissTimer = window.setTimeout(() => {
      setEnvelopeDismissed(true);
      setCardEntered(true);
      setRevealCycle((prev) => prev + 1);
    }, 950);

    const hideTimer = window.setTimeout(() => {
      setEnvelopeHidden(true);
    }, 1800);

    timersRef.current = [dismissTimer, hideTimer];
  }, [envelopeOpen]);

  const handleReplayEnvelope = useCallback(() => {
    clearTimers();
    setCardEntered(false);
    setEnvelopeHidden(false);
    setEnvelopeDismissed(false);
    setEnvelopeOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearTimers]);

  return (
    <>
      <EnvelopeOverlay
        isOpen={envelopeOpen}
        isDismissed={envelopeDismissed}
        isHidden={envelopeHidden}
        onOpen={handleOpenEnvelope}
      />

      <InvitationCard
        isEntered={cardEntered}
        revealCycle={revealCycle}
        onReplayEnvelope={handleReplayEnvelope}
      />
    </>
  );
}
