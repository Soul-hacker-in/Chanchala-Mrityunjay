"use client";

import type { CSSProperties } from "react";

// Deterministic positions so server and client HTML always match (no hydration mismatch).
const SPARKLES = [
  { top: "10%", left: "12%", size: 4, delay: "0.0s", duration: "4.6s", peak: 0.65 },
  { top: "16%", left: "82%", size: 5, delay: "1.1s", duration: "5.2s", peak: 0.72 },
  { top: "24%", left: "26%", size: 3, delay: "2.2s", duration: "4.2s", peak: 0.55 },
  { top: "28%", left: "70%", size: 4, delay: "0.5s", duration: "5.4s", peak: 0.68 },
  { top: "35%", left: "8%", size: 3, delay: "1.8s", duration: "4.8s", peak: 0.58 },
  { top: "39%", left: "90%", size: 4, delay: "2.9s", duration: "5.0s", peak: 0.62 },
  { top: "43%", left: "46%", size: 6, delay: "0.7s", duration: "3.9s", peak: 0.85 },
  { top: "46%", left: "54%", size: 5, delay: "1.6s", duration: "4.1s", peak: 0.78 },
  { top: "49%", left: "34%", size: 3, delay: "2.4s", duration: "4.7s", peak: 0.6 },
  { top: "52%", left: "64%", size: 3.5, delay: "0.3s", duration: "4.5s", peak: 0.64 },
  { top: "57%", left: "18%", size: 4.5, delay: "3.1s", duration: "5.3s", peak: 0.7 },
  { top: "61%", left: "80%", size: 3.5, delay: "1.3s", duration: "4.4s", peak: 0.56 },
  { top: "66%", left: "40%", size: 4, delay: "2.7s", duration: "4.9s", peak: 0.66 },
  { top: "71%", left: "58%", size: 3, delay: "0.9s", duration: "5.1s", peak: 0.55 },
  { top: "75%", left: "24%", size: 5, delay: "2.0s", duration: "4.6s", peak: 0.72 },
  { top: "79%", left: "74%", size: 4, delay: "3.4s", duration: "5.0s", peak: 0.6 },
  { top: "14%", left: "50%", size: 4, delay: "1.9s", duration: "4.8s", peak: 0.66 },
  { top: "32%", left: "59%", size: 3, delay: "0.4s", duration: "5.5s", peak: 0.58 },
  { top: "55%", left: "48%", size: 5.5, delay: "2.1s", duration: "3.8s", peak: 0.8 },
  { top: "84%", left: "48%", size: 3.5, delay: "1.2s", duration: "4.7s", peak: 0.55 },
];

export function Sparkles({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {SPARKLES.map((s, i) => (
        <span
          key={i}
          className="sparkle-dot absolute block rounded-full"
          style={
            {
              top: s.top,
              left: s.left,
              width: `${s.size}px`,
              height: `${s.size}px`,
              background:
                i % 3 === 0
                  ? "radial-gradient(circle, #f8e5b2 0%, #c9a15a 55%, transparent 100%)"
                  : "radial-gradient(circle, #fff7df 0%, #b08d57 60%, transparent 100%)",
              "--sparkle-delay": s.delay,
              "--sparkle-duration": s.duration,
              "--sparkle-peak": String(s.peak),
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
