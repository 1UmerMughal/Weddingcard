import { useEffect, useState } from 'react';
import { INVITATION_DETAILS } from '../lib/invitation';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isComplete: boolean;
}

const TARGET_TIMESTAMP = new Date(INVITATION_DETAILS.targetIsoPkt).getTime();

function computeTimeLeft(): TimeLeft {
  const diff = TARGET_TIMESTAMP - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isComplete: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isComplete: false,
  };
}

function padTwo(value: number): string {
  return value < 10 ? `0${value}` : String(value);
}

export function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => computeTimeLeft());

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(computeTimeLeft());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  if (timeLeft.isComplete) {
    return (
      <div className="w-full max-w-md py-4 px-5 rounded-sm bg-surface-container-low border border-gold-foil text-center">
        <p className="font-serif-editorial italic text-xl text-burgundy-dark">
          The blessed evening has arrived.
        </p>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: padTwo(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-md">
      {units.map((unit) => (
        <div
          key={unit.label}
          className="flex flex-col items-center justify-center py-3 px-1 sm:px-2 rounded-sm bg-surface-container-low border border-gold-foil"
        >
          <span className="font-serif-editorial font-semibold text-2xl sm:text-[26px] leading-tight text-burgundy-dark tabular-nums">
            {unit.value}
          </span>
          <span className="font-serif-editorial font-semibold text-[11px] sm:text-xs uppercase tracking-[0.12em] text-on-surface-variant mt-0.5">
            {unit.label}
          </span>
        </div>
      ))}
    </div>
  );
}
