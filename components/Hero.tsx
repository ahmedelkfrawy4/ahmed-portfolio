"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, Download } from "lucide-react";
import Magnet from "./Magnet";
import Smiley from "./anim/Smiley";
import { gsap, SplitText, useGSAP, whenIntroDone } from "@/lib/gsap";
import { BOOKING_URL, CV_URL, LOCATION_LINE, TITLE } from "@/lib/site";

const BARS = [3,1,4,2,1,3,1,5,2,1,3,1,4,2,1,3,2,1,4,1,3,2,1,5,1,3,2,3];

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(q("[data-hide]"), { visibility: "visible" });
      const split = SplitText.create(q("[data-headline]"), { type: "lines,chars", mask: "lines" });
      const num = q("[data-count]")[0] as HTMLElement;
      const counter = { v: 0 };

      const tl = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      tl.from(q("[data-status] > *"), { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.6 })
        .from(q("[data-eyebrow]"), { x: -30, autoAlpha: 0, duration: 0.6 }, "<0.1")
        .from(split.chars, { yPercent: 120, rotate: 8, stagger: 0.018, duration: 0.9 }, "<0.1")
        .fromTo(q("[data-marker]"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.9, ease: "power2.inOut" }, "-=0.45")
        .from(q("[data-underline] path"), { drawSVG: "0%", duration: 0.8, ease: "power2.inOut" }, "-=0.35")
        .from(q("[data-sub], [data-ctas] > *, [data-badge]"), { y: 26, autoAlpha: 0, stagger: 0.07, duration: 0.7, ease: "power3.out" }, "-=0.6")
        .fromTo(q("[data-portrait]"), { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "expo.inOut" }, 0.25)
        .from(q("[data-portrait] img"), { scale: 1.35, duration: 1.6, ease: "expo.out" }, "<0.2")
        .from(q("[data-note]"), { autoAlpha: 0, rotate: -20, scale: 0.6, duration: 0.7, ease: "back.out(2)" }, "-=0.6")
        .from(q("[data-proof]"), { y: -260, rotate: 25, autoAlpha: 0, duration: 1.1, ease: "bounce.out" }, "-=0.9")
        .to(counter, { v: 40, duration: 1.2, ease: "power2.out", onUpdate: () => { num.textContent = String(Math.round(counter.v)); } }, "-=0.5")
        .from(q("[data-bar]"), { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.015, duration: 0.3 }, "-=0.9")
        .from(q("[data-smiley]"), { scale: 0, rotate: -90, duration: 0.9, ease: "back.out(2.2)" }, "-=0.8")
        .from(q("[data-scroll]"), { autoAlpha: 0, y: -10, duration: 0.5 }, "-=0.4");
      whenIntroDone(() => tl.play());

      // Scroll: parallax layers drift at different speeds as the hero leaves
      const st = { trigger: root.current, start: "top top", end: "bottom top", scrub: true };
      if (window.matchMedia("(min-width: 1024px)").matches) {
        gsap.to(q("[data-portrait]"), { yPercent: 18, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-proof]"), { yPercent: -60, rotate: -14, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-smiley]"), { yPercent: -120, rotate: 40, ease: "none", scrollTrigger: st });
        gsap.to(q("[data-copy]"), { yPercent: -10, autoAlpha: 0.2, ease: "none", scrollTrigger: { ...st, start: "30% top" } });
      } else {
        // Phones: gentle drift only, the copy never fades
        gsap.to(q("[data-portrait] img"), { yPercent: 8, ease: "none", scrollTrigger: { trigger: q("[data-portrait]")[0], start: "top top", end: "bottom top", scrub: true } });
        gsap.to(q("[data-proof]"), { yPercent: -18, ease: "none", scrollTrigger: { trigger: q("[data-portrait]")[0], start: "top top", end: "bottom top", scrub: true } });
      }
      gsap.to(q("[data-scroll] svg"), { y: 6, repeat: -1, yoyo: true, duration: 0.8, ease: "sine.inOut" });

      // Proof card tilts toward the pointer
      const card = q("[data-proof]")[0] as HTMLElement;
      const rx = gsap.quickTo(card, "rotationY", { duration: 0.6 });
      const ry = gsap.quickTo(card, "rotationX", { duration: 0.6 });
      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        rx(((e.clientX - (r.left + r.width / 2)) / r.width) * 18);
        ry(-((e.clientY - (r.top + r.height / 2)) / r.height) * 18);
      };
      const reset = () => { rx(0); ry(0); };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", reset);
      return () => { split.revert(); card.removeEventListener("pointermove", onMove); card.removeEventListener("pointerleave", reset); };
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(q("[data-hide]"), { visibility: "visible" }); });
  }, { scope: root });

  return (
    <section ref={root} id="top" className="relative overflow-hidden px-5 md:px-8 pt-28 md:pt-32 short:pt-24 pb-14 md:pb-20">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          {/* Copy */}
          <div data-copy className="lg:col-span-7 relative z-10">
            <div data-status data-hide className="mono mb-6 lg:mb-8 short:mb-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-[var(--color-fg-muted)]">
              <span className="flex items-center gap-2">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D4FF3A] opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#D4FF3A]" />
                </span>
                Available for work
              </span>
              <span>{LOCATION_LINE}</span>
            </div>
            <p data-eyebrow data-hide className="hand text-xl md:text-2xl short:text-xl -rotate-2 mb-3">{TITLE} →</p>
            <h1 data-headline data-hide className="display distress text-[clamp(3.6rem,10.5vw,9.6rem)] short:text-[clamp(2.8rem,9.2vh,6rem)]">
              <span className="short:block">I design </span><span className="short:block">products </span><span className="short:block">that <span className="lime">sell,</span></span>
            </h1>
            <div className="relative mt-1 inline-block">
              <p data-marker data-hide className="hand text-[clamp(2.4rem,5.5vw,4.6rem)] short:text-[clamp(1.6rem,4.8vh,3.2rem)] leading-none -rotate-3">
                heal &amp; teach.
              </p>
              <svg data-underline viewBox="0 0 430 24" className="mt-1 block w-[min(430px,80vw)] short:w-[min(430px,36vh)]" aria-hidden>
                <path d="M4 16 C80 6 160 20 240 10 S380 8 426 12" stroke="#D4FF3A" strokeWidth="7" fill="none" strokeLinecap="round" />
              </svg>
            </div>

            <p data-sub data-hide className="mt-7 short:mt-4 max-w-xl short:max-w-2xl text-base md:text-lg short:text-base leading-relaxed text-[var(--color-fg-muted)]">
              I&rsquo;m <b className="text-[var(--color-fg)] font-semibold">Ahmed Elkfrawy</b>, a product designer with 5 years of shipping
              Arabic-first and bilingual products across e-commerce, fintech, healthcare and education. Most recently, I helped a
              platform at <b className="text-[var(--color-fg)] font-semibold">Roma MPH</b> grow sales by{" "}
              <b className="lime">over 40%</b> in Q1 2026.
            </p>

            <div data-ctas className="mt-8 short:mt-5 flex flex-wrap items-center gap-3">
              <Magnet><a href="#work" className="btn btn-lime" data-hide>See selected work <span aria-hidden>→</span></a></Magnet>
              <Magnet><a href={CV_URL} download className="btn btn-out" data-hide><Download className="size-4" aria-hidden /> Download CV</a></Magnet>
              {BOOKING_URL && (
                <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="link-underline text-sm" data-hide>Book an intro call ↗</a>
              )}
            </div>

            <ul className="mt-10 short:mt-6 flex flex-wrap gap-y-4">
              {[
                { t: "5 years\nshipping", d: "M4 24 L8 8 L16 16 L24 8 L28 24 Z" },
                { t: "Arabic-first\n& RTL", d: "M16 4a12 12 0 1 0 0.01 0M4 16h24M16 4c5 4 5 20 0 24M16 4c-5 4-5 20 0 24" },
                { t: "Shipped to\napp stores", d: "M18 3 L7 18 h8 l-2 11 L25 13 h-8 z" },
              ].map((b, i) => (
                <li key={i} data-badge data-hide className={`px-6 ${i ? "border-l border-white/15" : "pl-0"}`}>
                  <svg viewBox="0 0 32 32" className="h-7 w-7 fill-none stroke-[var(--color-fg)] stroke-[1.6]" aria-hidden><path d={b.d} /></svg>
                  <p className="mt-2 whitespace-pre-line text-[11px] font-bold uppercase tracking-[0.1em]">{b.t}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Art */}
          <div className="lg:col-span-5 relative order-first lg:order-none pb-[150px] sm:pb-[170px] lg:pb-0 lg:min-h-[620px] [perspective:900px]">
            <div data-portrait data-hide className="relative h-[min(440px,112vw)] w-full overflow-hidden rounded-2xl lg:absolute lg:right-0 lg:top-0 lg:h-[600px] short:h-[min(600px,calc(100svh-140px))] lg:w-[88%]">
              <Image
                src="/ahmed.jpg"
                alt="Ahmed Elkfrawy"
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover grayscale contrast-[1.3] brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0A0A0A]" />
            </div>

            <p data-note data-hide className="hand absolute right-4 top-5 lg:top-6 rotate-[-6deg] text-base sm:text-lg md:text-2xl !text-[#F2F2EE] text-right leading-tight drop-shadow-[0_2px_8px_rgba(0,0,0,.8)]">
              no dark patterns.<br />just good UX.
            </p>

            <div
              data-proof
              data-hide
              data-cursor-label="Proof"
              className="torn-top absolute left-2 bottom-0 lg:bottom-auto lg:left-[-24px] lg:top-[300px] short:top-[clamp(170px,calc(100svh-460px),300px)] w-[min(232px,60vw)] sm:w-[260px] lg:w-[300px] short:w-[255px] -rotate-[4deg] lg:-rotate-[5deg] bg-[#D4FF3A] text-[#0A0A0A] px-5 pt-6 pb-5 lg:px-6 lg:pt-7 lg:pb-6 short:pt-5 short:pb-4 shadow-[0_30px_70px_rgba(0,0,0,.65)] [transform-style:preserve-3d]"
            >
              <p className="font-[family-name:var(--font-hand)] text-lg -rotate-2">the proof →</p>
              <p className="display text-[clamp(52px,15vw,76px)] lg:text-[96px] short:text-[72px] mt-1">+<span data-count>40</span>%</p>
              <p className="mt-1 text-[13px] lg:text-sm font-bold leading-snug">Sales growth in Q1 2026<br />on a Roma MPH platform</p>
              <div className="my-3 lg:my-4 short:my-2.5 border-t-2 border-dashed border-black/40" />
              <div className="flex items-end gap-5">
                <div><p className="display text-[32px] lg:text-4xl short:text-[30px]">30%</p><p className="text-[11px] font-bold uppercase tracking-wide">more sales</p></div>
                <div><p className="display text-[32px] lg:text-4xl short:text-[30px]">94%</p><p className="text-[11px] font-bold uppercase tracking-wide">satisfaction</p></div>
              </div>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-[10px] font-bold tracking-[0.12em] opacity-70">BOTH AT MTN · 2024–25</p>
              <div className="mt-3 lg:mt-4 short:mt-2.5 flex h-5 lg:h-6 short:h-4 items-end gap-[2px]" aria-hidden>
                {BARS.map((w, i) => <span key={i} data-bar className="block h-full bg-[#0A0A0A]" style={{ width: w }} />)}
              </div>
            </div>

            <div data-smiley data-hide className="absolute right-4 bottom-6 lg:-bottom-2 lg:right-2 origin-bottom-right scale-[.62] sm:scale-75 lg:scale-100 short:scale-75">
              <Smiley size={130} />
            </div>
          </div>
        </div>

        <div data-scroll data-hide className="mono mt-10 flex items-center gap-2 text-[var(--color-fg-subtle)]">
          <ArrowDown className="size-4" /> scroll
        </div>
      </div>
    </section>
  );
}
