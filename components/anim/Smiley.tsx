"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Original drippy smiley. Wobbles, and its drips stretch, on a loop. */
export default function Smiley({ size = 150, className = "" }: { size?: number; className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.to(ref.current, { rotate: 8, duration: 2.4, yoyo: true, repeat: -1, ease: "sine.inOut", transformOrigin: "50% 40%" });
      gsap.to("[data-drip]", { scaleY: 1.5, duration: 1.6, yoyo: true, repeat: -1, ease: "sine.inOut", stagger: { each: 0.4, from: "random" }, transformOrigin: "50% 0%" });
      gsap.timeline({ repeat: -1, repeatDelay: 3.2 }).to("[data-eye]", { scaleY: 0.1, duration: 0.08, yoyo: true, repeat: 1, transformOrigin: "50% 50%" });
    });
  }, { scope: ref });
  return (
    <svg ref={ref} className={className} width={size} height={size * 1.13} viewBox="0 0 150 170" aria-hidden>
      <g fill="none" stroke="#D4FF3A" strokeWidth="7" strokeLinecap="round">
        <circle cx="75" cy="72" r="56" />
        <path d="M50 88 q25 24 50 0" />
      </g>
      <g fill="#D4FF3A">
        <ellipse data-eye cx="57" cy="60" rx="7" ry="11" />
        <ellipse data-eye cx="93" cy="60" rx="7" ry="11" />
        <g data-drip><rect x="40" y="122" width="7" height="32" rx="3.5" /><circle cx="43.5" cy="154" r="6" /></g>
        <g data-drip><rect x="72" y="127" width="7" height="20" rx="3.5" /></g>
        <g data-drip><rect x="104" y="118" width="7" height="42" rx="3.5" /><circle cx="107.5" cy="160" r="6" /></g>
      </g>
    </svg>
  );
}
