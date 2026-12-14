"use client";

import { useEffect, useState } from "react";

/**
 * Intro: counter 0→100 and the wordmark, then a lime panel wipes away.
 *
 * Runs on pure CSS from the very first paint (see `.preloader` in globals.css),
 * so it never waits for JavaScript to download. A tiny inline script in
 * <head> decides whether to show it (once per session, never for reduced
 * motion) by adding `html.intro`. This component only tells the rest of the
 * page when the intro has finished (`intro:done`) and then removes itself.
 */
const DURATION = 2650; // ms — keep in sync with the CSS timings

export default function Preloader() {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const w = window as unknown as { __introDone?: boolean; __introStart?: number };
    const done = () => {
      w.__introDone = true;
      window.dispatchEvent(new Event("intro:done"));
      setGone(true);
    };
    if (!document.documentElement.classList.contains("intro")) {
      done();
      return;
    }
    const elapsed = Date.now() - (w.__introStart ?? Date.now());
    const t = window.setTimeout(done, Math.max(0, DURATION - elapsed));
    return () => window.clearTimeout(t);
  }, []);

  if (gone) return null;
  return (
    <div className="preloader" aria-hidden>
      <div className="preloader-lime" />
      <div className="preloader-panel">
        <div className="mono flex justify-between text-[var(--color-fg-subtle)]">
          <span>Ahmed Elkfrawy</span>
          <span>Portfolio 2026</span>
        </div>
        <div className="flex items-end justify-between gap-6">
          <div className="display flex overflow-hidden text-[18vw] md:text-[12vw] leading-[0.85]">
            {"ELKFRAWY.".split("").map((c, i) => (
              <span key={i} className={`preloader-letter ${c === "." ? "text-[#D4FF3A]" : ""}`} style={{ ["--i" as string]: i }}>
                {c}
              </span>
            ))}
          </div>
          <span className="preloader-num display text-5xl md:text-7xl tabular-nums text-[#D4FF3A]" />
        </div>
        <div className="h-[3px] w-full overflow-hidden bg-white/10">
          <div className="preloader-bar h-full w-full bg-[#D4FF3A]" />
        </div>
      </div>
    </div>
  );
}
