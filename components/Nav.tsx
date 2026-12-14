"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { EMAIL, TITLE } from "@/lib/site";

const links = [
  { label: "Work", href: "/#work" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Nav() {
  const bar = useRef<HTMLElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  // Hide on scroll down, show on scroll up; solid background after the hero.
  useGSAP(() => {
    gsap.from(bar.current, { yPercent: -120, duration: 0.9, ease: "power4.out", delay: 0.2 });
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate(self) {
        const y = self.scroll();
        bar.current?.classList.toggle("is-solid", y > 60);
        if (open) return;
        gsap.to(bar.current, {
          yPercent: self.direction === 1 && y > 300 ? -130 : 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        });
      },
    });
    return () => st.kill();
  }, { dependencies: [open] });

  // Full-screen lime menu on mobile
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    if (open) lenis?.stop(); else lenis?.start();
    if (!open || !panel.current) return;
    const tl = gsap.timeline();
    tl.fromTo(panel.current, { clipPath: "circle(0% at 92% 4%)" }, { clipPath: "circle(150% at 92% 4%)", duration: 0.7, ease: "power3.inOut" })
      .from(panel.current.querySelectorAll("[data-item]"), { yPercent: 120, stagger: 0.06, duration: 0.6, ease: "power4.out" }, "-=0.3");
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("keydown", onKey); tl.kill(); };
  }, [open]);

  return (
    <>
      <header
        ref={bar}
        className="group fixed inset-x-0 top-0 z-50 px-4 md:px-8 pt-3 md:pt-4"
      >
        <div className="mx-auto flex max-w-[1400px] items-center justify-between rounded-xl border border-transparent px-3 md:px-5 py-2.5 transition-colors duration-500 group-[.is-solid]:border-white/10 group-[.is-solid]:bg-[#0A0A0A]/80 group-[.is-solid]:backdrop-blur-md">
          <Link href="/" className="flex items-baseline gap-3" data-cursor-label="Home">
            <span className="display text-2xl md:text-[28px] tracking-wide">
              Elkfrawy<span className="lime">.</span>
            </span>
            <span className="mono hidden lg:inline text-[10px] text-[var(--color-fg-subtle)]">{TITLE}</span>
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="group/l relative overflow-hidden text-sm font-medium text-[var(--color-fg-muted)] hover:text-[var(--color-fg)]">
                <span className="block transition-transform duration-300 group-hover/l:-translate-y-full">{l.label}</span>
                <span aria-hidden className="absolute inset-0 translate-y-full text-[var(--color-acid)] transition-transform duration-300 group-hover/l:translate-y-0">{l.label}</span>
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Link href="/#contact" className="btn btn-lime !py-2.5 !px-4 !text-xs">
              Say hi <span aria-hidden>→</span>
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              className="md:hidden grid h-10 w-10 place-items-center rounded-lg border border-white/15"
            >
              <Menu className="size-4" />
            </button>
          </div>
        </div>
      </header>

      {open && (
        <div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="fixed inset-0 z-[60] bg-[#D4FF3A] text-[#0A0A0A] flex flex-col p-6"
        >
          <div className="flex items-center justify-between">
            <span className="display text-2xl">Elkfrawy.</span>
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-lg bg-[#0A0A0A] text-[#D4FF3A]">
              <X className="size-5" />
            </button>
          </div>
          <nav className="mt-10 flex flex-col">
            {links.map((l, i) => (
              <div key={l.href} className="overflow-hidden border-b border-black/15">
                <a data-item href={l.href} onClick={() => setOpen(false)} className="display flex items-baseline justify-between py-3 text-6xl">
                  {l.label}
                  <span className="mono text-black/50">0{i + 1}</span>
                </a>
              </div>
            ))}
          </nav>
          <p className="hand mt-auto text-2xl !text-[#0A0A0A] -rotate-2">{EMAIL}</p>
        </div>
      )}
    </>
  );
}
