"use client";

import { useEffect, useState } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  passed: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, passed: false };
}

export function Countdown({ target }: { target: string }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(target));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (timeLeft?.passed) {
    return (
      <p className="font-script text-3xl text-maroon tracking-wide">
        Happily Married
      </p>
    );
  }

  const items = [
    { label: "Days", value: timeLeft ? String(timeLeft.days) : "—" },
    {
      label: "Hours",
      value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "—",
    },
    {
      label: "Minutes",
      value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "—",
    },
    {
      label: "Seconds",
      value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "—",
    },
  ];

  return (
    <div
      className="grid grid-cols-4 gap-2 sm:gap-3"
      role="timer"
      aria-live="off"
      aria-label="Countdown to the wedding"
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col items-center rounded-sm border border-gold/45 bg-parchment-light/55 px-1.5 py-3 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)]"
        >
          <span className="tabular-nums text-2xl font-semibold leading-none text-maroon">
            {item.value}
          </span>
          <span className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-ink/75">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
