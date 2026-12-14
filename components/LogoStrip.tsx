"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// TODO: swap names for logo files when available (/public/logos).
const teams = ["Roma MPH", "MTN", "Brandi", "Magdi Yacoub Heart Foundation", "Sectors"];
const sectors = ["Fintech", "E-commerce", "Healthcare", "Education"];
const vibes = ["Available for work", "Open to relocation", "Arabic-first", "Cairo, Egypt"];

/**
 * Caution-tape pile-up: three torn tapes crossing each other.
 * Black/lime (sectors) and white (availability) run underneath at opposite
 * angles; the lime "Teams I've designed with" tape sits on top.
 * Each scrolls forever; page scrolling speeds them up and flips direction.
 */
export default function LogoStrip() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const loops = gsap.utils.toArray<HTMLElement>("[data-track]", root.current).map((track) => {
        const reverse = track.dataset.dir === "right";
        return gsap.fromTo(
          track,
          { xPercent: reverse ? -50 : 0 },
          { xPercent: reverse ? 0 : -50, duration: Number(track.dataset.speed || 30), ease: "none", repeat: -1 },
        );
      });
      let dir = 1;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          dir = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
          loops.forEach((t) => {
            gsap.to(t, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true });
            gsap.to(t, { timeScale: dir, duration: 1.2, delay: 0.2, overwrite: false });
          });
        },
      });
      gsap.from("[data-tape]", {
        scaleX: 0,
        transformOrigin: (i: number) => (i % 2 ? "100% 50%" : "0% 50%"),
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.12,
        scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
      });
      return () => st.kill();
    });
  }, { scope: root });

  const Row = ({ items, sep }: { items: string[]; sep: string }) => (
    <>
      {[0, 1].map((k) => (
        <span key={k} className="flex shrink-0 items-center gap-7 pr-7" aria-hidden={k === 1}>
          {[...items, ...items].map((t, i) => (
            <span key={i} className="flex items-center gap-7 whitespace-nowrap">
              {t}<span className="opacity-60">{sep}</span>
            </span>
          ))}
        </span>
      ))}
    </>
  );

  return (
    <section ref={root} aria-label="Teams I've designed with" className="relative h-[260px] md:h-[340px] overflow-hidden">
      {/* 1 · black tape with lime border — sectors (top, under) */}
      <div className="absolute inset-x-[-6%] top-[14%] md:top-[22%] rotate-[5deg]">
        <div data-tape className="torn border-y-2 border-[#D4FF3A] bg-[#0A0A0A] text-[#D4FF3A] py-2.5 md:py-3 overflow-hidden">
          <div data-track data-dir="right" data-speed="38" className="display flex w-max text-lg md:text-2xl">
            <Row items={sectors} sep="✦" />
          </div>
        </div>
      </div>

      {/* 2 · white tape — availability (bottom, under) */}
      <div className="absolute inset-x-[-6%] top-[64%] md:top-[56%] -rotate-[5deg]">
        <div data-tape className="torn bg-[#F2F2EE] text-[#0A0A0A] py-2.5 md:py-3 overflow-hidden shadow-[0_12px_30px_rgba(0,0,0,.45)]">
          <div data-track data-dir="left" data-speed="34" className="display flex w-max text-lg md:text-2xl">
            <Row items={vibes} sep="✦" />
          </div>
        </div>
      </div>

      {/* 3 · lime tape — teams (middle, on top) */}
      <div className="absolute inset-x-[-6%] top-[38%] -rotate-1 z-10">
        <div data-tape className="torn bg-[#D4FF3A] text-[#0A0A0A] py-4 md:py-5 shadow-[0_20px_50px_rgba(0,0,0,.6)]">
          <div className="flex items-center">
            <span className="display relative z-10 shrink-0 bg-[#D4FF3A] pl-[7%] pr-6 text-xl md:text-3xl">
              Teams I&rsquo;ve designed with:
            </span>
            <div className="overflow-hidden">
              <div data-track data-dir="left" data-speed="28" className="display flex w-max text-xl md:text-3xl">
                <Row items={teams} sep="✕" />
              </div>
            </div>
          </div>
          <ul className="sr-only">{teams.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  );
}
