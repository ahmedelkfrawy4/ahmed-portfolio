"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, Draggable, useGSAP } from "@/lib/gsap";
import SplitReveal from "./anim/SplitReveal";

const stickers = [
  { id: "years", className: "right-0 top-8 rotate-[5deg] bg-[#D4FF3A] text-[#0A0A0A] w-[210px]", big: "5 yrs", small: "5 teams · 4 sectors" },
  { id: "city", className: "right-4 top-[210px] -rotate-[4deg] bg-[#141414] border border-white/15 w-[220px]", big: "Alexandria → Cairo", small: "open to relocation", lime: true },
  { id: "figma", className: "left-[22%] bottom-0 rotate-[3deg] bg-[#141414] border border-white/15", big: "Figma is home." },
];

export default function AboutPreview() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: q("[data-art]")[0], start: "top 75%", once: true } });
      tl.fromTo(q("[data-photo]"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.1, ease: "expo.inOut" })
        .from(q("[data-photo] img"), { scale: 1.3, duration: 1.4, ease: "expo.out" }, "<0.2")
        .from(q("[data-sticker]"), {
          x: () => gsap.utils.random(-200, 200), y: () => gsap.utils.random(-150, 150),
          rotate: () => gsap.utils.random(-60, 60), scale: 0.4, autoAlpha: 0,
          stagger: 0.12, duration: 1, ease: "back.out(1.6)",
        }, "-=0.8");
      gsap.to(q("[data-photo]"), {
        yPercent: -8, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    // Stickers can be thrown around (desktop)
    mm.add("(hover: hover) and (pointer: fine)", () => {
      const d = Draggable.create(q("[data-sticker]"), {
        bounds: q("[data-art]")[0],
        onPress() { gsap.to(this.target, { scale: 1.06, rotate: 0, zIndex: 20, duration: 0.2 }); },
        onRelease() { gsap.to(this.target, { scale: 1, rotate: gsap.utils.random(-6, 6), duration: 0.5, ease: "back.out(3)" }); },
      });
      return () => d.forEach((x) => x.kill());
    });
  }, { scope: root });

  return (
    <section ref={root} id="about" className="relative px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        <div className="lg:col-span-7">
          <p className="hand text-xl -rotate-2 mb-2">about</p>
          <SplitReveal className="display distress text-[clamp(2.8rem,6vw,5.6rem)]">
            The quiet translator between users <span className="lime">&amp; teams.</span>
          </SplitReveal>
          <SplitReveal as="p" type="lines" stagger={0.08} className="mt-8 max-w-2xl text-lg md:text-xl leading-relaxed text-[var(--color-fg-muted)]">
            I&rsquo;m Ahmed, a product designer from Alexandria, now in Cairo. I turn messy research into clear, Arabic-first
            interfaces that people trust, from checkouts and wallets to patient-feedback tools. Different stakes, same job:{" "}
            <span className="hand text-xl md:text-2xl">ship the human-centred version.</span>
          </SplitReveal>
        </div>

        <div data-art className="relative lg:col-span-5 h-[500px]">
          <div data-photo className="absolute left-4 top-0 h-[400px] w-[300px] -rotate-[3deg] overflow-hidden rounded-xl border-[6px] border-[#F2F2EE]">
            <Image src="/ahmed.jpg" alt="Ahmed Elkfrawy" fill sizes="300px" className="object-cover grayscale contrast-[1.3]" />
          </div>
          {stickers.map((s) => (
            <div key={s.id} data-sticker data-cursor="drag" className={`absolute rounded-xl px-5 py-4 shadow-[0_20px_40px_rgba(0,0,0,.5)] ${s.className}`}>
              <p className="display text-3xl md:text-4xl leading-none">
                {s.lime ? <>Alexandria → <span className="lime">Cairo</span></> : s.id === "figma" ? <>Figma <span className="lime">is home.</span></> : s.big}
              </p>
              {s.small && <p className="mono mt-2 text-[10px] font-bold opacity-80">{s.small}</p>}
            </div>
          ))}
          <p className="hand absolute -left-2 bottom-24 hidden lg:block text-lg -rotate-12 !text-[var(--color-fg-subtle)]">drag us ↗</p>
        </div>
      </div>
    </section>
  );
}
