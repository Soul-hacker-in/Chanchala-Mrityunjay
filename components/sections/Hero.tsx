"use client";

import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

export function Hero() {
  return (
    <section
      id="hero"
      aria-label="Couple Introduction"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-[13.5rem] text-center"
    >
      {/* Hanging lamps / bells swaying gently at the top */}
      <div
        aria-hidden="true"
        className="lamp-sway pointer-events-none absolute inset-x-0 top-0 z-10 flex justify-center"
      >
        <Image
          src="/art/lamps.webp"
          alt=""
          width={900}
          height={280}
          className="h-auto w-full select-none object-contain object-top"
        />
      </div>

      {/* Subtle corner gold accents */}
      <div className="relative z-20 flex w-full flex-col items-center">
        <Reveal delay={0.05}>
          <div className="flex flex-col items-center">
            <Image
              src="/art/ganesha.svg"
              alt="Lord Ganesha symbol"
              width={86}
              height={86}
              className="h-[86px] w-[86px] select-none object-contain"
            />
            <p className="mt-2 text-sm font-semibold tracking-[0.2em] text-maroon">
              {wedding.invocation}
            </p>
          </div>
        </Reveal>

        {/* Sacred Shloks */}
        <Reveal delay={0.18} className="mt-6 max-w-xs">
          <div className="space-y-3 text-[13.5px] italic leading-relaxed text-ink/85">
            <p>
              {wedding.shlokVishnu[0]}
              <br />
              {wedding.shlokVishnu[1]}
            </p>
            <div className="gold-rule mx-auto w-16 opacity-70" />
            <p>
              {wedding.shlokGanesh[0]}
              <br />
              {wedding.shlokGanesh[1]}
            </p>
          </div>
        </Reveal>

        {/* Ornamental divider */}
        <Reveal delay={0.28} className="mt-8 w-full">
          <div className="flex items-center justify-center gap-3">
            <div className="gold-rule w-16" />
            <span className="text-[11px] uppercase tracking-[0.28em] text-gold">
              Shubh Vivah
            </span>
            <div className="gold-rule w-16" />
          </div>
        </Reveal>

        {/* Couple Names */}
        <Reveal delay={0.38} className="mt-7">
          <h1 className="flex flex-col items-center">
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Sou.
            </span>
            <span className="font-script text-[3.45rem] leading-[1.08] text-maroon">
              {wedding.bride.displayName}
            </span>
            <span className="my-1.5 font-script text-[2.2rem] leading-none text-gold">
              &amp;
            </span>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-gold">
              Chi.
            </span>
            <span className="font-script text-[3.45rem] leading-[1.08] text-maroon">
              {wedding.groom.displayName}
            </span>
          </h1>
        </Reveal>

        {/* Joined hands mini motif */}
        <Reveal delay={0.5} className="mt-6 flex items-center justify-center">
          <div className="flex w-52 items-center justify-center opacity-90">
            <Image
              src="/art/hand-left.webp"
              alt=""
              width={210}
              height={110}
              className="h-auto w-1/2 select-none object-contain"
            />
            <Image
              src="/art/hand-right.webp"
              alt=""
              width={210}
              height={110}
              className="-ml-4 h-auto w-1/2 select-none object-contain"
            />
          </div>
        </Reveal>

        <Reveal delay={0.6} className="mt-4">
          <p className="text-[13px] font-medium uppercase tracking-[0.26em] text-ink/75">
            {wedding.weddingDate.weekday} · {wedding.weddingDate.day}{" "}
            {wedding.weddingDate.month} {wedding.weddingDate.year}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
