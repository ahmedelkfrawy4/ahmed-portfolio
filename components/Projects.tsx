"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects, statusLabel } from "@/lib/projects";
import { FEATURED as FEATURED_LIST } from "@/lib/home";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import SplitReveal from "./anim/SplitReveal";

const FEATURED = new Set(FEATURED_LIST.map((f) => f.project));

export default function Projects() {
  const root = useRef<HTMLElement>(null);
  const rest = projects
    .filter((p) => !FEATURED.has(p.slug))
    .sort((a, b) => Number(!a.hero.image) - Number(!b.hero.image));

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set("[data-tile]", { y: 80, autoAlpha: 0, rotate: () => gsap.utils.random(-3, 3) });
      ScrollTrigger.batch("[data-tile]", {
        start: "top 90%",
        once: true,
        onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, rotate: 0, stagger: 0.1, duration: 0.9, ease: "power4.out" }),
      });
      // Image follows the pointer slightly inside each tile
      gsap.utils.toArray<HTMLElement>("[data-tile]").forEach((tile) => {
        const img = tile.querySelector("[data-img]");
        if (!img) return;
        const xTo = gsap.quickTo(img, "x", { duration: 0.6 });
        const yTo = gsap.quickTo(img, "y", { duration: 0.6 });
        tile.addEventListener("pointermove", (e) => {
          const r = tile.getBoundingClientRect();
          xTo(((e.clientX - r.left) / r.width - 0.5) * -18);
          yTo(((e.clientY - r.top) / r.height - 0.5) * -12);
        });
        tile.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="projects" className="relative px-5 md:px-8 py-20 md:py-28">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <SplitReveal className="display text-[clamp(2.8rem,5.5vw,4.5rem)]">
            More <span className="lime">work.</span>
          </SplitReveal>
          <p className="mono text-[var(--color-fg-subtle)]">{rest.length} more case studies</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              data-tile
              data-cursor="view"
              className="group block overflow-hidden rounded-xl border border-white/10 bg-[#141414] transition-colors duration-300 hover:border-[#D4FF3A]"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                {p.hero.image ? (
                  <div data-img className="absolute -inset-4">
                    <Image
                      src={p.hero.image}
                      alt={`${p.name} cover`}
                      fill
                      sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
                      className="object-cover grayscale-[.4] transition duration-500 group-hover:grayscale-0 group-hover:scale-105"
                    />
                  </div>
                ) : (
                  <div className="absolute inset-0 grid place-items-center bg-[repeating-linear-gradient(135deg,#141414_0_14px,#181818_14px_28px)]">
                    <p className="display text-center text-4xl leading-[.95]">Patient<br /><span className="lime">care suite</span></p>
                  </div>
                )}
              </div>
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <div className="min-w-0">
                  <h3 className="display text-2xl leading-tight">{p.name}</h3>
                  <p className="mono mt-1 truncate text-[10px] text-[var(--color-fg-subtle)]">{p.sector}</p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <span className={`chip ${p.status === "live" ? "" : "chip-muted"}`}>{statusLabel[p.status]}</span>
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 transition duration-300 group-hover:bg-[#D4FF3A] group-hover:text-[#0A0A0A] group-hover:border-[#D4FF3A]">
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <p className="hand mt-10 text-2xl md:text-3xl -rotate-1 !text-[var(--color-fg)]">
          want a deep-dive on something not listed?{" "}
          <a href="#contact" className="lime link-underline">just ask ↗</a>
        </p>
      </div>
    </section>
  );
}
