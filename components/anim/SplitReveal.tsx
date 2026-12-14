"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import { gsap, SplitText, useGSAP, whenIntroDone } from "@/lib/gsap";

/**
 * Splits text into characters (masked per line) and slides them up into view.
 * mode "scroll" plays when it enters the viewport; "intro" plays after the
 * preloader. Text stays real, selectable text for SEO and screen readers.
 */
export default function SplitReveal({
  as: Tag = "h2",
  children,
  className = "",
  mode = "scroll",
  delay = 0,
  stagger = 0.025,
  type = "chars",
}: {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  mode?: "scroll" | "intro";
  delay?: number;
  stagger?: number;
  type?: "chars" | "words" | "lines";
}) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(() => {
    const el = ref.current!;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let tween: gsap.core.Tween | undefined;
      const split = SplitText.create(el, {
        type: type === "chars" ? "lines,words,chars" : type === "words" ? "lines,words" : "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          const targets = type === "chars" ? self.chars : type === "words" ? self.words : self.lines;
          gsap.set(el, { visibility: "visible" });
          tween?.kill();
          tween = gsap.from(targets, {
            yPercent: 115,
            rotate: type === "chars" ? 6 : 0,
            duration: type === "lines" ? 1 : 0.85,
            ease: "power4.out",
            stagger,
            delay,
            paused: mode === "intro",
            scrollTrigger: mode === "scroll" ? { trigger: el, start: "top 88%", once: true } : undefined,
          });
          if (mode === "intro") whenIntroDone(() => tween?.play());
          return tween;
        },
      });
      return () => split.revert();
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(el, { visibility: "visible" }); });
  }, { scope: ref });

  return (
    <Tag ref={ref} className={className} data-hide="">
      {children}
    </Tag>
  );
}
