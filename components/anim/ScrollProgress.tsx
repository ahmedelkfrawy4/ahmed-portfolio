"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Thin lime reading-progress bar along the top of case-study pages. */
export default function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.fromTo(ref.current, { scaleX: 0 }, {
      scaleX: 1, ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
    });
  });
  return <div ref={ref} aria-hidden className="fixed left-0 right-0 top-0 z-[70] h-[3px] origin-left scale-x-0 bg-[#D4FF3A]" />;
}
