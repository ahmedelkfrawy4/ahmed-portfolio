"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";
import { Draggable } from "gsap/Draggable";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Draggable, useGSAP);
  gsap.defaults({ ease: "power3.out", duration: 0.9 });
}

export const MOTION_OK = "(prefers-reduced-motion: no-preference)";
export const REDUCED = "(prefers-reduced-motion: reduce)";

/** Resolves once the intro preloader has finished (or immediately if none). */
export function whenIntroDone(cb: () => void) {
  if (typeof window === "undefined") return;
  const w = window as unknown as { __introDone?: boolean };
  if (w.__introDone) cb();
  else window.addEventListener("intro:done", cb, { once: true });
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, ScrambleTextPlugin, Draggable, useGSAP };
