"use client";

import { motion } from "motion/react";
import { CalendarPlus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Countdown } from "@/components/ui/Countdown";
import { wedding } from "@/data/wedding";

export function SaveTheDate() {
  return (
    <section
      id="save-the-date"
      aria-label="Save the Date"
      className="relative px-6 py-20 text-center"
    >
      <Reveal>
        <div className="flex items-center justify-center gap-3">
          <div className="gold-rule w-12" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.34em] text-gold">
            Save The Date
          </p>
          <div className="gold-rule w-12" />
        </div>
        <h2 className="mt-3 font-script text-[2.75rem] leading-tight text-maroon">
          Wedding
        </h2>
      </Reveal>

      {/* Hero Date Lockup */}
      <motion.div
        className="mx-auto mt-6 flex max-w-xs flex-col items-center rounded-sm border border-gold/40 bg-parchment-light/50 px-6 py-8 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)]"
        initial={{ opacity: 0, scale: 0.86 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-ink/75">
          {wedding.weddingDate.weekday}
        </p>

        <div className="my-2 flex items-center justify-center gap-4">
          <span className="h-px w-8 bg-gold/60" />
          <span className="text-[5.5rem] font-semibold leading-none tracking-tight text-maroon">
            {wedding.weddingDate.day}
          </span>
          <span className="h-px w-8 bg-gold/60" />
        </div>

        <p className="text-xl font-semibold tracking-[0.16em] uppercase text-ink">
          {wedding.weddingDate.month} {wedding.weddingDate.year}
        </p>

        <div className="gold-rule my-4 w-20" />

        <p className="text-base font-medium tracking-[0.14em] text-maroon/90">
          {wedding.weddingDate.time}
        </p>
      </motion.div>

      {/* Live Countdown */}
      <Reveal delay={0.2} className="mx-auto mt-8 max-w-sm">
        <Countdown target={wedding.weddingAt} />
      </Reveal>

      {/* Add to Google Calendar */}
      <Reveal delay={0.32} className="mt-8">
        <a
          href={wedding.calendarUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-maroon px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-parchment-light shadow-[0_8px_20px_rgba(110,20,35,0.22)] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-maroon-deep focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-parchment"
        >
          <CalendarPlus className="h-4 w-4 text-gold-light" strokeWidth={1.7} />
          <span>Add to Google Calendar</span>
        </a>
      </Reveal>
    </section>
  );
}
