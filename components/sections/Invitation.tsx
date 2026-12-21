"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

export function Invitation() {
  return (
    <section
      id="invitation"
      aria-label="Formal Invitation"
      className="relative px-4 py-16"
    >
      <motion.div
        className="relative mx-auto w-full max-w-[416px] overflow-hidden rounded-sm bg-parchment-light/70 shadow-[0_14px_45px_rgba(59,42,32,0.1)]"
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Decorative floral arch frame */}
        <Image
          src="/art/frame.webp"
          alt=""
          fill
          sizes="(max-width: 448px) 100vw, 416px"
          className="pointer-events-none select-none object-fill"
        />

        {/* Invitation Copy */}
        <div className="relative z-10 flex flex-col items-center px-10 pt-28 pb-20 text-center">
          <Reveal delay={0.1}>
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              {wedding.greeting}
            </p>
            <p className="mt-4 text-[15.5px] leading-[1.7] text-ink/90">
              {wedding.blessing}
            </p>
          </Reveal>

          <Reveal delay={0.22} className="my-6 w-full">
            <div className="gold-rule mx-auto w-24" />
          </Reveal>

          {/* Bride */}
          <Reveal delay={0.28} className="space-y-1.5">
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-gold">
              {wedding.bride.intro}
            </p>
            <h2 className="font-script text-[2.7rem] leading-[1.12] text-maroon">
              {wedding.bride.name}
            </h2>
            <p className="text-[14px] leading-relaxed text-ink/85">
              {wedding.bride.grandparents}
            </p>
            <p className="text-[15px] font-medium leading-relaxed text-ink">
              {wedding.bride.parents}
            </p>
            <p className="text-[13.5px] italic leading-relaxed text-ink/75">
              {wedding.bride.address}
            </p>
          </Reveal>

          {/* Connector */}
          <Reveal delay={0.38} className="my-5 flex items-center gap-3">
            <div className="h-px w-10 bg-gold/50" />
            <span className="text-xs font-semibold uppercase tracking-[0.28em] text-maroon">
              with
            </span>
            <div className="h-px w-10 bg-gold/50" />
          </Reveal>

          {/* Groom */}
          <Reveal delay={0.44} className="space-y-1.5">
            <h2 className="font-script text-[2.7rem] leading-[1.12] text-maroon">
              {wedding.groom.name}
            </h2>
            <p className="text-[15px] font-medium leading-relaxed text-ink">
              {wedding.groom.parents}
            </p>
            <p className="text-[13.5px] italic leading-relaxed text-ink/75">
              {wedding.groom.address}
            </p>
          </Reveal>

          <Reveal delay={0.54} className="my-6 w-full">
            <div className="gold-rule mx-auto w-24" />
          </Reveal>

          <Reveal delay={0.6}>
            <p className="text-[15px] leading-[1.75] text-ink/90">
              {wedding.message}
            </p>
          </Reveal>
        </div>
      </motion.div>
    </section>
  );
}
