"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitReveal from "./anim/SplitReveal";

const steps = [
  { n: "01", title: "Understand", body: "Stakeholder interviews, competitor analysis and user research to find the real problem.", icon: "M13 4a9 9 0 1 0 0.01 0M20 20l8 8" },
  { n: "02", title: "Structure", body: "Information architecture, user flows and wireframes before any visual polish.", icon: "M4 4h10v10H4zM18 4h10v10H18zM4 18h24v10H4z" },
  { n: "03", title: "Design and test", body: "High-fidelity UI on a shared design system, prototypes, and usability testing with real users.", icon: "M6 26 L22 10 l4 4 L10 30 H6zM19 13l4 4" },
  { n: "04", title: "Ship with developers", body: "Developer-ready handoff, QA against the design, then measure and iterate.", icon: "M10 22 L4 16 l6-6M22 22l6-6-6-6M18 6l-4 20" },
];

const tools = ["Figma", "FigJam", "Adobe XD", "Sketch", "Photoshop", "Illustrator", "Miro", "InVision", "Zeplin"];

export default function HowIWork() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // Desktop: pin and light the steps up one by one as you scroll.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: q("[data-pin]")[0], start: "top top", end: "+=1400", pin: true, scrub: 0.6 },
      });
      tl.fromTo(q("[data-line]"), { scaleX: 0 }, { scaleX: 1, ease: "none", duration: 4 }, 0);
      q("[data-step]").forEach((s, i) => {
        tl.fromTo(s, { autoAlpha: 0.18, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.6 }, i * 1)
          .from(s.querySelector("path"), { drawSVG: "0%", duration: 0.8 }, i * 1)
          .fromTo(s.querySelector("[data-dot]"), { scale: 0 }, { scale: 1, duration: 0.3, ease: "back.out(3)" }, i * 1);
      });
      tl.from(q("[data-extra] > *"), { y: 30, autoAlpha: 0, stagger: 0.2, duration: 0.6 }, 3.6)
        .from(q("[data-tool]"), { scale: 0, autoAlpha: 0, stagger: 0.06, duration: 0.3, ease: "back.out(2.5)" }, 4);
    });

    // Mobile: simple stagger
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.from(q("[data-step], [data-extra] > *"), {
        y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.8,
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      });
      gsap.from(q("[data-step] path"), { drawSVG: "0%", duration: 1.2, stagger: 0.15, scrollTrigger: { trigger: root.current, start: "top 75%", once: true } });
    });
  }, { scope: root });

  return (
    <section ref={root} id="how-i-work" className="relative">
      <div data-pin className="lg:h-screen flex flex-col justify-center px-5 md:px-8 py-20 lg:py-0">
        <div className="mx-auto w-full max-w-[1400px]">
          <div className="mb-10 md:mb-14 flex flex-wrap items-end justify-between gap-6">
            <SplitReveal className="display distress text-[clamp(3.2rem,7vw,6.5rem)]">
              How I <span className="lime">work.</span>
            </SplitReveal>
            <p className="hand text-xl md:text-2xl -rotate-3 !text-[var(--color-fg-muted)]">research → structure → design → ship</p>
          </div>

          <div className="relative">
            <div className="absolute left-0 right-0 top-0 hidden lg:block h-[2px] bg-white/10">
              <div data-line className="h-full origin-left bg-[#D4FF3A]" />
            </div>
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.n} data-step className={`relative px-0 sm:px-6 pt-8 pb-6 lg:pt-10 ${i ? "lg:border-l border-white/10" : "lg:pl-0"}`}>
                  <span data-dot className="absolute -top-[7px] left-0 sm:left-6 lg:left-auto hidden lg:block h-3.5 w-3.5 rounded-full bg-[#D4FF3A] shadow-[0_0_18px_#D4FF3A]" style={{ left: i ? 24 : 0 }} />
                  <svg viewBox="0 0 32 32" className="h-10 w-10 fill-none stroke-[#D4FF3A] stroke-[1.6] mb-6" aria-hidden><path d={s.icon} /></svg>
                  <p className="display text-[64px] text-white/10 leading-none absolute right-4 top-8">{s.n}</p>
                  <h3 className="display text-3xl mb-3">{s.n} {s.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[var(--color-fg-muted)] max-w-[30ch]">{s.body}</p>
                </li>
              ))}
            </ol>
          </div>

          <div data-extra className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8 border-t border-white/10 pt-8">
            <p className="text-[var(--color-fg-muted)] leading-relaxed">
              <b className="lime font-bold uppercase tracking-wide text-sm">AI in my workflow. </b>
              I design flows in Figma, then use Claude to turn them into clickable HTML prototypes and handoff notes, which I review and fix by hand before anything reaches developers. It lets teams test real interactions early.
            </p>
            <p className="text-[var(--color-fg-muted)] leading-relaxed">
              <b className="lime font-bold uppercase tracking-wide text-sm">Arabic-first. </b>
              Every product is designed in Arabic and English with RTL from the start, not mirrored at the end.
            </p>
            <div>
              <p className="lime font-bold uppercase tracking-wide text-sm mb-3">Tools</p>
              <ul className="flex flex-wrap gap-2">
                {tools.map((t) => (
                  <li key={t} data-tool className="rounded-md border border-white/15 px-3 py-1.5 text-sm hover:bg-[#D4FF3A] hover:text-[#0A0A0A] transition-colors">{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
