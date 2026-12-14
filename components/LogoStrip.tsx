"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

// TODO: swap names for logo files when available (/public/logos).
const teams = ["Roma MPH", "MTN", "Brandi", "Magdi Yacoub Heart Foundation", "Sectors"];
const vibes = ["Available for work", "Open to relocation", "Arabic-first", "Product Designer (UI/UX)", "Cairo, Egypt"];

/**
 * Two crossing torn-paper tapes that scroll forever in opposite directions.
 * Scrolling the page speeds them up and flips their direction.
 */
export default function LogoStrip() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const loops = gsap.utils.toArray<HTMLElement>("[data-track]", root.current).map((track, i) =>
        gsap.to(track, { xPercent: i === 0 ? -50 : 0, startAt: { xPercent: i === 0 ? 0 : -50 }, duration: i === 0 ? 28 : 34, ease: "none", repeat: -1 }),
      );
      let dir = 1;
      const st = ScrollTrigger.create({
        trigger: root.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate(self) {
          if (self.direction !== dir) dir = self.direction;
          const boost = Math.min(Math.abs(self.getVelocity()) / 220, 6);
          loops.forEach((t) => {
            gsap.to(t, { timeScale: dir * (1 + boost), duration: 0.2, overwrite: true });
            gsap.to(t, { timeScale: dir, duration: 1.2, delay: 0.2, overwrite: false });
          });
        },
      });
      gsap.from("[data-tape]", {
        scaleX: 0, transformOrigin: (i: number) => (i ? "100% 50%" : "0% 50%"), duration: 1.1, ease: "expo.out", stagger: 0.15,
        scrollTrigger: { trigger: root.current, start: "top 90%", once: true },
      });
      return () => st.kill();
    });
  }, { scope: root });

  const Row = ({ items, sep }: { items: string[]; sep: string }) => (
    <>
      {[0, 1].map((k) => (
        <span key={k} className="flex shrink-0 items-center gap-8 pr-8" aria-hidden={k === 1}>
          {items.map((t) => (
            <span key={t} className="flex items-center gap-8 whitespace-nowrap">
              {t}<span className="opacity-60">{sep}</span>
            </span>
          ))}
        </span>
      ))}
    </>
  );

  return (
    <section ref={root} aria-label="Teams I've designed with" className="relative py-14 md:py-20 overflow-hidden">
      {/* back tape */}
      <div data-tape className="torn absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.2deg] bg-[#1B1B1B] text-[var(--color-fg-muted)] py-3">
        <div data-track className="display flex w-max text-xl md:text-2xl">
          <Row items={vibes} sep="✦" />
        </div>
      </div>
      {/* front tape */}
      <div data-tape className="torn relative mx-[-5%] -rotate-[1.6deg] bg-[#D4FF3A] text-[#0A0A0A] py-5 md:py-6 shadow-[0_20px_50px_rgba(0,0,0,.5)]">
        <div className="flex items-center">
          <span className="display relative z-10 shrink-0 bg-[#D4FF3A] pl-[7%] pr-6 text-2xl md:text-3xl">Teams I&rsquo;ve designed with:</span>
          <div className="overflow-hidden">
            <div data-track className="display flex w-max text-2xl md:text-3xl">
              <Row items={teams} sep="✕" />
            </div>
          </div>
        </div>
        <ul className="sr-only">{teams.map((t) => <li key={t}>{t}</li>)}</ul>
      </div>
    </section>
  );
}
