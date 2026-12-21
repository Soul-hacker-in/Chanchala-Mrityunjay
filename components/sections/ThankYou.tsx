"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { RotateCcw, Share2, Navigation, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

export function ThankYou({ onReplay }: { onReplay: () => void }) {
  const [copied, setCopied] = useState(false);
  const footerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"],
  });

  // Subtle parallax on temple & foliage art (transform only).
  const artY = useTransform(scrollYProgress, [0, 1], [34, 0]);

  async function handleShare() {
    const shareData = {
      title: "Chanchala ♥ Mrityunjay | Wedding Invitation",
      text: "You are warmly invited to the wedding of Sou. Chanchala & Chi. Mrityunjay on 28 January 2027 in Rewa (M.P.).",
      url: window.location.href,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard blocked in restricted context; fail quietly.
    }
  }

  return (
    <section
      id="thank-you"
      aria-label="Closing and Family Compliments"
      className="relative overflow-hidden px-6 pt-20 text-center"
    >
      {/* With Best Compliments From */}
      <Reveal className="mx-auto max-w-sm">
        <div className="flex items-center justify-center gap-3">
          <div className="gold-rule w-10" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-gold">
            With Best Compliments From
          </p>
          <div className="gold-rule w-10" />
        </div>

        <ul className="mt-6 space-y-3.5 text-[15px] leading-relaxed text-ink/90">
          {wedding.family.map((group) => (
            <li key={group.names}>
              {group.relation ? (
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-maroon/80">
                  {group.relation}
                </p>
              ) : null}
              <p className="text-[15.5px] text-ink">{group.names}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.18} className="mx-auto my-10 w-full max-w-xs">
        <div className="gold-rule" />
      </Reveal>

      {/* Host Regards */}
      <Reveal delay={0.24}>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">
          {wedding.host.label}
        </p>
        <p className="mt-2 text-2xl font-semibold text-maroon">
          {wedding.host.name}
        </p>
        <p className="mt-1 text-[14.5px] italic text-ink/80">
          {wedding.host.address}
        </p>
      </Reveal>

      {/* Closing Thank You */}
      <Reveal delay={0.34} className="mt-10">
        <h2 className="font-script text-[3rem] leading-tight text-maroon">
          Thank You
        </h2>
        <p className="mx-auto mt-2 max-w-xs text-[15.5px] leading-relaxed text-ink/85">
          Your presence and blessings mean the world to our families.
        </p>
      </Reveal>

      {/* Action Buttons: Replay, Share, Directions */}
      <Reveal delay={0.44} className="mt-9">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-maroon/40 bg-parchment-light/70 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-maroon transition-colors hover:border-maroon hover:bg-parchment-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Replay</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-parchment-light shadow-[0_6px_18px_rgba(110,20,35,0.2)] transition-colors hover:bg-maroon-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-gold-light" strokeWidth={2} />
                <span>Link Copied</span>
              </>
            ) : (
              <>
                <Share2
                  className="h-3.5 w-3.5 text-gold-light"
                  strokeWidth={1.8}
                />
                <span>Share</span>
              </>
            )}
          </button>

          <a
            href={wedding.venue.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-maroon/40 bg-parchment-light/70 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-maroon transition-colors hover:border-maroon hover:bg-parchment-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <Navigation className="h-3.5 w-3.5" strokeWidth={1.8} />
            <span>Directions</span>
          </a>
        </div>
      </Reveal>

      {/* Temple & foliage footer artwork with light parallax */}
      <div
        ref={footerRef}
        className="relative -mx-6 mt-12 w-[calc(100%+3rem)] overflow-hidden pt-2"
      >
        <motion.div style={{ y: artY }}>
          <Image
            src="/art/footer.webp"
            alt="Traditional Indian temple and floral foliage"
            width={900}
            height={420}
            className="h-auto w-full select-none object-contain object-bottom"
          />
        </motion.div>
      </div>
    </section>
  );
}
