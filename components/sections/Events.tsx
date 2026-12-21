"use client";

import Image from "next/image";
import { MapPin, Clock } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { wedding } from "@/data/wedding";

export function Events() {
  return (
    <section
      id="celebrations"
      aria-label="Wedding Celebrations"
      className="relative px-6 py-20"
    >
      <Reveal className="text-center">
        <div className="flex items-center justify-center gap-3">
          <div className="gold-rule w-10" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-gold">
            Schedule
          </p>
          <div className="gold-rule w-10" />
        </div>
        <h2 className="mt-3 font-script text-[2.65rem] leading-tight text-maroon">
          Wedding Celebrations
        </h2>
      </Reveal>

      {/* Four Event Rows */}
      <ol className="mx-auto mt-10 max-w-sm divide-y divide-gold/30 border-y border-gold/35">
        {wedding.events.map((event, idx) => (
          <li key={event.name}>
            <Reveal
              delay={idx * 0.1}
              y={22}
              className="flex items-center gap-4 py-5"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-parchment-light/60 p-1.5">
                <Image
                  src={event.icon}
                  alt=""
                  width={52}
                  height={52}
                  className="h-full w-full select-none object-contain"
                />
              </div>

              <div className="min-w-0 flex-1 text-left">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-gold">
                  {event.day}
                </p>
                <h3 className="mt-0.5 text-[1.45rem] font-semibold leading-tight text-maroon">
                  {event.name}
                </h3>
                <p className="mt-0.5 text-[14.5px] text-ink/85">{event.date}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      {/* Venue Block */}
      <Reveal delay={0.35} className="mx-auto mt-12 max-w-sm">
        <div className="rounded-sm border border-gold/45 bg-parchment-light/55 px-6 py-7 text-center shadow-[inset_0_0_0_1px_rgba(255,255,255,0.45)]">
          <div className="mx-auto mb-3 flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 bg-parchment/70 text-maroon">
            <MapPin className="h-5 w-5" strokeWidth={1.6} />
          </div>

          <h3 className="text-xs font-semibold uppercase tracking-[0.32em] text-gold">
            Venue
          </h3>
          <p className="mt-2 text-lg font-semibold leading-snug text-maroon">
            {wedding.venue.name}
          </p>
          <p className="mt-2 inline-flex items-center gap-1.5 text-[15px] text-ink/85">
            <Clock className="h-4 w-4 text-gold" strokeWidth={1.6} />
            <span>{wedding.venue.time}</span>
          </p>

          <div className="mt-5">
            <a
              href={wedding.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-b border-maroon/40 pb-0.5 text-xs font-semibold uppercase tracking-[0.22em] text-maroon transition-colors hover:border-maroon hover:text-maroon-deep"
            >
              <span>View on Google Maps</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
