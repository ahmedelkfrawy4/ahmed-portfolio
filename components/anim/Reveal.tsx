"use client";

import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/** Fades and lifts its direct children in, staggered, when scrolled into view. */
export default function Reveal({
  children,
  className = "",
  y = 40,
  stagger = 0.08,
  start = "top 85%",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  y?: number;
  stagger?: number;
  start?: string;
  as?: "div" | "ul" | "ol" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const kids = ref.current!.children;
      gsap.set(ref.current, { visibility: "visible" });
      gsap.from(kids, {
        y, autoAlpha: 0, stagger, duration: 0.9, ease: "power3.out",
        scrollTrigger: { trigger: ref.current, start, once: true },
      });
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(ref.current, { visibility: "visible" }); });
    ScrollTrigger.refresh();
  }, { scope: ref });
  const T = Tag as "div";
  return <T ref={ref} className={className} data-hide="">{children}</T>;
}
