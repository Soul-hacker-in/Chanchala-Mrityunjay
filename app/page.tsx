"use client";

import { useState } from "react";
import { useLenis } from "lenis/react";
import { Intro } from "@/components/sections/Intro";
import { Hero } from "@/components/sections/Hero";
import { Invitation } from "@/components/sections/Invitation";
import { SaveTheDate } from "@/components/sections/SaveTheDate";
import { Events } from "@/components/sections/Events";
import { ThankYou } from "@/components/sections/ThankYou";

export default function HomePage() {
  const [introKey, setIntroKey] = useState(0);
  const lenis = useLenis();

  function scrollToHero() {
    const hero = document.getElementById("hero");
    if (!hero) return;
    if (lenis) {
      lenis.scrollTo(hero, { duration: 1.1 });
    } else {
      hero.scrollIntoView({ behavior: "smooth" });
    }
  }

  function handleReplay() {
    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    setIntroKey((k) => k + 1);
  }

  return (
    <main className="parchment-column">
      <Intro key={introKey} onScrollNext={scrollToHero} />
      <Hero />
      <Invitation />
      <SaveTheDate />
      <Events />
      <ThankYou onReplay={handleReplay} />
    </main>
  );
}
