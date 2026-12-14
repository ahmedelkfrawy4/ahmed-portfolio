"use client";

import { gsap, SplitText, ScrollTrigger, useGSAP, whenIntroDone } from "@/lib/gsap";

/**
 * All case-study page motion, driven by data-attributes in the server-rendered
 * markup. Reduced-motion visitors get the static page.
 */
export default function CaseAnimations() {
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const $ = (s: string) => gsap.utils.toArray<HTMLElement>(s);
      const splits: SplitText[] = [];

      // Hero
      const hero = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
      $("[data-split-intro]").forEach((el) => {
        const sp = SplitText.create(el, { type: "lines,chars", mask: "lines" });
        splits.push(sp);
        hero.from(sp.chars, { yPercent: 120, rotate: 8, stagger: 0.025, duration: 0.9 }, 0.1);
      });
      hero
        .from($("main [data-fade]").slice(0, 2), { autoAlpha: 0, y: 20, stagger: 0.1, duration: 0.7 }, 0.3)
        .fromTo("[data-hero-img]", { clipPath: "inset(30% 12% 30% 12% round 24px)", y: 80, autoAlpha: 0 }, { clipPath: "inset(0% 0% 0% 0% round 16px)", y: 0, autoAlpha: 1, duration: 1.3, ease: "expo.out" }, 0.45)
        .from("[data-sticker]", { y: -160, rotate: 30, autoAlpha: 0, duration: 1, ease: "bounce.out" }, 0.9)
        .from("[data-hero-phone]", { x: 140, y: 80, rotate: 30, autoAlpha: 0, duration: 1.1, ease: "back.out(1.4)" }, 1);
      whenIntroDone(() => hero.play());
      gsap.fromTo("[data-parallax]", { yPercent: -5, scale: 1.1 }, {
        yPercent: 5, ease: "none",
        scrollTrigger: { trigger: "[data-hero-img]", start: "top bottom", end: "bottom top", scrub: true },
      });

      // TL;DR ticket rips in
      gsap.timeline({ scrollTrigger: { trigger: "[data-ticket]", start: "top 85%", once: true } })
        .from("[data-ticket]", { scaleX: 0, transformOrigin: "0% 50%", duration: 1, ease: "expo.out" })
        .from("[data-cell]", { y: 20, autoAlpha: 0, stagger: 0.07, duration: 0.5 }, "-=0.5")
        .from("[data-bar]", { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.02, duration: 0.25 }, "-=0.4");

      // Section headlines
      $("[data-split]").forEach((el) => {
        const sp = SplitText.create(el, { type: "lines,chars", mask: "lines" });
        splits.push(sp);
        gsap.from(sp.chars, { yPercent: 120, rotate: 6, stagger: 0.018, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });
      $("[data-note]").forEach((el) => gsap.from(el, { autoAlpha: 0, rotate: -15, scale: 0.8, duration: 0.8, ease: "back.out(2)", scrollTrigger: { trigger: el, start: "top 90%", once: true } }));

      // Overview statement + brush underline
      $("[data-statement]").forEach((el) => {
        // No line mask here: it would crop the brush underline below the text.
        const sp = SplitText.create(el, { type: "lines" });
        splits.push(sp);
        gsap.from(sp.lines, { y: 40, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } });
      });
      $("[data-brush] path").forEach((p) => gsap.from(p, { drawSVG: "0%", duration: 0.9, delay: 0.6, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 85%", once: true } }));
      $("main [data-fade]").slice(2).forEach((el) => gsap.from(el, { y: 40, autoAlpha: 0, duration: 0.9, scrollTrigger: { trigger: el, start: "top 88%", once: true } }));

      // Issue notes drop in and get taped + stamped
      $("[data-issue]").forEach((card, i) => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 88%", once: true }, delay: i * 0.12 });
        tl.from(card, { y: -120, rotate: gsap.utils.random(-12, 12), autoAlpha: 0, duration: 0.9, ease: "back.out(1.3)" })
          .from(card.querySelector("[data-tape]"), { scaleX: 0, duration: 0.35, ease: "power2.out" }, "-=0.2")
          .from(card.querySelector("[data-stamp]"), { scale: 2.6, autoAlpha: 0, rotate: -30, duration: 0.35, ease: "power4.in" }, "-=0.05");
      });

      // Solution: screen tilts in, callouts tick on
      $("[data-sol-img]").forEach((el) => gsap.from(el, { y: 80, rotate: -6, autoAlpha: 0, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 85%", once: true } }));
      $("[data-callout]").forEach((el, i) => {
        gsap.timeline({ scrollTrigger: { trigger: el, start: "top 90%", once: true }, delay: (i % 4) * 0.08 })
          .from(el, { x: 50, autoAlpha: 0, duration: 0.7 })
          .from(el.querySelector("[data-num]"), { scale: 0, rotate: -180, duration: 0.5, ease: "back.out(2.5)" }, "-=0.5");
      });

      // Process track draws as you scroll
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      gsap.fromTo("[data-track-line]", { [desktop ? "scaleX" : "scaleY"]: 0 }, {
        [desktop ? "scaleX" : "scaleY"]: 1, ease: "none",
        scrollTrigger: { trigger: "[data-track]", start: "top 75%", end: desktop ? "top 30%" : "bottom 60%", scrub: 0.6 },
      });
      $("[data-step]").forEach((el, i) => {
        gsap.timeline({ scrollTrigger: { trigger: desktop ? "[data-track]" : el, start: desktop ? `top ${75 - i * 7}%` : "top 85%", once: true } })
          .from(el.querySelector("[data-node]"), { scale: 0, duration: 0.4, ease: "back.out(3)" })
          .from(el.querySelectorAll("p"), { y: 20, autoAlpha: 0, stagger: 0.08, duration: 0.5 }, "-=0.2");
      });

      // Screens
      ScrollTrigger.batch("[data-shot]", {
        start: "top 90%", once: true,
        onEnter: (els) => gsap.fromTo(els, { y: 80, autoAlpha: 0, clipPath: "inset(10% 0 0 0)" }, { y: 0, autoAlpha: 1, clipPath: "inset(0% 0 0 0)", stagger: 0.08, duration: 1, ease: "power4.out" }),
      });
      gsap.set("[data-shot]", { autoAlpha: 0 });

      // Outcome wall: lines slam in
      $("[data-outcome]").forEach((row, i) => {
        gsap.from(row.querySelector("[data-outcome-text]"), { yPercent: 110, duration: 0.8, ease: "power4.out", delay: i * 0.08, scrollTrigger: { trigger: row, start: "top 92%", once: true } });
      });

      // Next project
      gsap.fromTo("[data-next-img]", { scale: 1.25 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "[data-next]", start: "top bottom", end: "bottom bottom", scrub: true } });
      $("[data-next-title]").forEach((el) => {
        const sp = SplitText.create(el, { type: "lines,chars", mask: "lines" });
        splits.push(sp);
        gsap.from(sp.chars, { yPercent: 120, stagger: 0.03, duration: 0.8, ease: "power4.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
      });

      return () => splits.forEach((s) => s.revert());
    });
  });
  return null;
}
