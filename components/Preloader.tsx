"use client";

import { useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * Intro: a 0→100 counter and the wordmark, then a lime panel wipes the screen
 * away. Runs once per browser session; skipped for reduced motion.
 * Fires `intro:done` so the hero can start its own entrance.
 */
export default function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const [gone, setGone] = useState(false);

  useGSAP(() => {
    const w = window as unknown as { __introDone?: boolean };
    const done = () => {
      w.__introDone = true;
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("intro-seen") === "1"; } catch {}
    if (reduced || seen) { done(); return; }
    try { sessionStorage.setItem("intro-seen", "1"); } catch {}

    const counter = { v: 0 };
    const num = root.current!.querySelector("[data-num]")!;
    const tl = gsap.timeline({ onComplete: done });
    tl.from("[data-word] span", { yPercent: 110, stagger: 0.05, duration: 0.7, ease: "power4.out" })
      .to(counter, {
        v: 100, duration: 1.1, ease: "power2.inOut",
        onUpdate: () => { num.textContent = String(Math.round(counter.v)).padStart(3, "0"); },
      }, 0.1)
      .to("[data-bar]", { scaleX: 1, duration: 1.1, ease: "power2.inOut" }, 0.1)
      .to("[data-word] span", { yPercent: -110, stagger: 0.03, duration: 0.5, ease: "power3.in" }, "+=0.1")
      .to("[data-panel]", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.2")
      .to("[data-lime]", { yPercent: -100, duration: 0.9, ease: "expo.inOut" }, "-=0.75");
  }, { scope: root });

  if (gone) return null;
  return (
    <div ref={root} className="fixed inset-0 z-[400] pointer-events-none" aria-hidden>
      <div data-lime className="absolute inset-0 bg-[#D4FF3A]" />
      <div data-panel className="absolute inset-0 bg-[#0A0A0A] flex flex-col justify-between p-6 md:p-10">
        <div className="mono text-[var(--color-fg-subtle)] flex justify-between">
          <span>Ahmed Elkfrawy</span><span>Portfolio 2026</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div data-word className="display text-[18vw] md:text-[12vw] leading-[0.85] overflow-hidden flex">
            {"ELKFRAWY".split("").map((c, i) => <span key={i} className="inline-block">{c}</span>)}
            <span className="inline-block text-[#D4FF3A]">.</span>
          </div>
          <span data-num className="display text-[#D4FF3A] text-5xl md:text-7xl tabular-nums">000</span>
        </div>
        <div className="h-[3px] w-full bg-white/10 overflow-hidden">
          <div data-bar className="h-full w-full origin-left scale-x-0 bg-[#D4FF3A]" />
        </div>
      </div>
    </div>
  );
}
