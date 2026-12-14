"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

/**
 * Custom cursor: a lime dot that follows tightly and a ring that trails.
 * Grows over links/buttons; shows a label over elements with data-cursor="view"
 * (or any data-cursor-label). Desktop / fine pointers only.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const d = dot.current!, r = ring.current!, l = label.current!;
    gsap.set([d, r], { xPercent: -50, yPercent: -50, autoAlpha: 1 });
    const dx = gsap.quickTo(d, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(r, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(r, "y", { duration: 0.5, ease: "power3" });

    let mode = "";
    const move = (e: PointerEvent) => {
      dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
      const t = (e.target as HTMLElement)?.closest?.("[data-cursor], a, button, input, textarea, label") as HTMLElement | null;
      const text = t?.dataset.cursorLabel || (t?.dataset.cursor === "view" ? "View" : t?.dataset.cursor === "drag" ? "Drag" : "");
      const next = text ? "label:" + text : t ? "hover" : "";
      if (next === mode) return;
      mode = next;
      if (text) {
        l.textContent = text;
        gsap.to(r, { width: 92, height: 92, backgroundColor: "#D4FF3A", borderColor: "#D4FF3A", duration: 0.4 });
        gsap.to(l, { autoAlpha: 1, scale: 1, duration: 0.3 });
        gsap.to(d, { scale: 0, duration: 0.2 });
      } else if (t) {
        gsap.to(r, { width: 56, height: 56, backgroundColor: "rgba(212,255,58,0.12)", borderColor: "#D4FF3A", duration: 0.35 });
        gsap.to(l, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
        gsap.to(d, { scale: 1.4, duration: 0.2 });
      } else {
        gsap.to(r, { width: 34, height: 34, backgroundColor: "rgba(212,255,58,0)", borderColor: "rgba(242,242,238,0.5)", duration: 0.35 });
        gsap.to(l, { autoAlpha: 0, scale: 0.6, duration: 0.2 });
        gsap.to(d, { scale: 1, duration: 0.2 });
      }
    };
    const down = () => gsap.to(r, { scale: 0.8, duration: 0.15 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.3, ease: "back.out(3)" });
    const leave = () => gsap.to([d, r], { autoAlpha: 0, duration: 0.2 });
    const enter = () => gsap.to([d, r], { autoAlpha: 1, duration: 0.2 });
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("mouseleave", leave);
    document.addEventListener("mouseenter", enter);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("mouseleave", leave);
      document.removeEventListener("mouseenter", enter);
    };
  }, []);

  return (
    <>
      <div
        ref={ring}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[300] grid place-items-center rounded-full border invisible"
        style={{ width: 34, height: 34, borderColor: "rgba(242,242,238,0.5)" }}
      >
        <span ref={label} className="mono invisible text-[10px] font-bold text-[#0A0A0A]" />
      </div>
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[301] h-2 w-2 rounded-full bg-[#D4FF3A] invisible"
      />
    </>
  );
}
