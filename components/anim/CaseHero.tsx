"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP, whenIntroDone } from "@/lib/gsap";

/** Clip-wipes the case-study hero in, then lets the image drift on scroll. */
export default function CaseHero({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(ref.current, { visibility: "visible" });
      const tl = gsap.timeline({ paused: true });
      tl.fromTo(ref.current, { clipPath: "inset(18% 10% 18% 10% round 24px)", y: 80 }, { clipPath: "inset(0% 0% 0% 0% round 16px)", y: 0, duration: 1.4, ease: "expo.out", delay: 0.5 });
      whenIntroDone(() => tl.play());
      const img = ref.current!.querySelector("[data-parallax]");
      if (img) {
        gsap.fromTo(img, { yPercent: -6, scale: 1.12 }, {
          yPercent: 6, ease: "none",
          scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(ref.current, { visibility: "visible" }); });
  }, { scope: ref });
  return <div ref={ref} data-hide="">{children}</div>;
}
