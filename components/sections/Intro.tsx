"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { Sparkles } from "@/components/ui/Sparkles";
import { wedding } from "@/data/wedding";

export function Intro({ onScrollNext }: { onScrollNext: () => void }) {
  return (
    <section
      id="intro"
      aria-label="Opening Invitation"
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-hidden px-5 pt-14 pb-0"
    >
      <Sparkles className="z-10" />

      {/* Top auspicious caption */}
      <motion.div
        className="relative z-20 flex flex-col items-center text-center"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-[11px] font-medium uppercase tracking-[0.34em] text-gold">
          Wedding Invitation
        </p>
        <div className="gold-rule mt-3 w-28" />
        <p className="mt-3 text-sm tracking-[0.22em] text-maroon/90">
          {wedding.weddingDate.day} · 01 · {wedding.weddingDate.year}
        </p>
      </motion.div>

      {/* Center: Meeting hands */}
      <div className="relative z-20 my-auto flex w-full flex-col items-center justify-center py-6">
        <div className="relative flex h-44 w-full max-w-[448px] items-center justify-center">
          {/* Warm soft radiance where the hands meet */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(214,184,124,0.45) 0%, rgba(176,141,87,0.12) 48%, transparent 72%)",
            }}
            initial={{ opacity: 0, scale: 0.45 }}
            animate={{ opacity: [0, 0.9, 0.65], scale: [0.45, 1.12, 1] }}
            transition={{ duration: 1.6, delay: 1.9, ease: "easeOut" }}
          />

          <motion.div
            className="pointer-events-none absolute left-[-6%] top-1/2 w-[58%] -translate-y-1/2"
            initial={{ x: "-60%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
          >
            <Image
              src="/art/hand-left.webp"
              alt=""
              width={420}
              height={220}
              priority
              className="h-auto w-full select-none object-contain"
            />
          </motion.div>

          <motion.div
            className="pointer-events-none absolute right-[-6%] top-1/2 w-[58%] -translate-y-1/2"
            initial={{ x: "60%", opacity: 0 }}
            animate={{ x: "0%", opacity: 1 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
          >
            <Image
              src="/art/hand-right.webp"
              alt=""
              width={420}
              height={220}
              priority
              className="h-auto w-full select-none object-contain"
            />
          </motion.div>
        </div>

        {/* Couple names fade in gently as hands meet */}
        <motion.div
          className="mt-2 text-center"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 1.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-script text-[2.35rem] leading-tight text-maroon">
            {wedding.bride.displayName}
            <span className="mx-2 text-[1.8rem] text-gold">&amp;</span>
            {wedding.groom.displayName}
          </p>
        </motion.div>
      </div>

      {/* Bottom silhouette, foliage & scroll prompt */}
      <div className="relative z-20 -mx-5 flex w-[calc(100%+2.5rem)] flex-col items-center">
        <motion.button
          type="button"
          onClick={onScrollNext}
          className="mb-1 flex flex-col items-center gap-1 px-4 py-1 text-[11px] uppercase tracking-[0.28em] text-ink/70 transition-colors hover:text-maroon focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 2.4 }}
          aria-label="Scroll to invitation"
        >
          <span>Scroll to Open</span>
          <motion.span
            animate={{ y: [0, 4, 0] }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="h-4 w-4 text-gold" strokeWidth={1.6} />
          </motion.span>
        </motion.button>

        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <Image
            src="/art/intro-bottom.webp"
            alt=""
            width={900}
            height={360}
            priority
            className="h-auto w-full select-none object-contain object-bottom"
          />
        </motion.div>
      </div>
    </section>
  );
}
