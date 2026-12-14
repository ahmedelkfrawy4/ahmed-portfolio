"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { getProject, statusLabel } from "@/lib/projects";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitReveal from "./anim/SplitReveal";

// The three case studies that match the roles Ahmed targets.
// Only attach a number to a card when the CV ties that number to that project.
const featured = [
  { slug: "mtn-payment", sector: "Fintech", title: "mtnPayment & MTN Wallet", oneLiner: "One secure checkout: pay in full, by transfer or in installments, then top up and pay from a wallet.", facts: ["Arabic/RTL", "Web + mobile", "Checkout + wallet live"] },
  { slug: "brandi", sector: "E-commerce", title: "Brandi", oneLiner: "An e-commerce app for Iraq, from concept to launch.", facts: ["Full UX cycle", "Mobile-first", "Google Play + App Store"] },
  { slug: "fittra-clinic", sector: "Healthcare", title: "Fittra Clinic", oneLiner: "A calm, women-first wellness brand, designed Arabic-first.", facts: ["Arabic-first", "Web, responsive", "fittraclinic.com"] },
];

export default function FeaturedWork() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();

    // Desktop: pin the section and scroll the cards sideways.
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const distance = () => el.scrollWidth - window.innerWidth;
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: q("[data-pin]")[0],
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const n = Math.min(featured.length, Math.floor(self.progress * featured.length) + 1);
            const c = q("[data-current]")[0];
            if (c && c.textContent !== `0${n}`) {
              gsap.fromTo(c, { yPercent: 100 }, { yPercent: 0, duration: 0.3 });
              c.textContent = `0${n}`;
            }
            gsap.set(q("[data-progress]"), { scaleX: self.progress });
          },
        },
      });
      q("[data-card]").forEach((card) => {
        gsap.fromTo(card.querySelector("[data-img] img"), { scale: 1.25, xPercent: -8 }, {
          scale: 1.05, xPercent: 8, ease: "none",
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "right left", scrub: true },
        });
        gsap.from(card.querySelectorAll("[data-in]"), {
          y: 40, autoAlpha: 0, stagger: 0.07, duration: 0.7,
          scrollTrigger: { trigger: card, containerAnimation: tween, start: "left 75%", toggleActions: "play none none reverse" },
        });
      });
    });

    // Mobile / tablet: cards stack and reveal with a clip wipe.
    mm.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      q("[data-card]").forEach((card) => {
        gsap.fromTo(card, { clipPath: "inset(12% 6% 12% 6% round 16px)", y: 60 }, {
          clipPath: "inset(0% 0% 0% 0% round 16px)", y: 0, duration: 1.1, ease: "expo.out",
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        });
        gsap.fromTo(card.querySelector("[data-img] img"), { yPercent: -8 }, {
          yPercent: 8, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="work" className="relative">
      <div data-pin className="relative lg:h-screen lg:overflow-hidden flex flex-col justify-center py-16 lg:py-0">
        <div className="mx-auto w-full max-w-[1400px] px-5 md:px-8 mb-8 lg:mb-10 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="hand text-xl -rotate-2 mb-2">selected work</p>
            <SplitReveal className="display distress text-[clamp(3.2rem,7vw,6.5rem)]">
              Featured <span className="lime">work.</span>
            </SplitReveal>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <span className="display text-3xl overflow-hidden h-[1em] leading-none"><span data-current className="inline-block">01</span></span>
            <span className="display text-3xl text-[var(--color-fg-subtle)]">/ 0{featured.length}</span>
            <span className="relative h-[3px] w-40 bg-white/10 overflow-hidden"><span data-progress className="absolute inset-0 origin-left scale-x-0 bg-[#D4FF3A]" /></span>
          </div>
        </div>

        <div ref={track} className="flex flex-col gap-6 px-5 md:px-8 lg:flex-row lg:w-max lg:gap-8 lg:pl-[max(32px,calc((100vw-1400px)/2+32px))] lg:pr-[10vw]">
          {featured.map((f, i) => {
            const p = getProject(f.slug);
            if (!p) return null;
            return (
              <article
                key={f.slug}
                data-card
                className="group relative grid grid-cols-1 overflow-hidden rounded-2xl border border-white/10 bg-[#141414] lg:w-[min(1080px,78vw)] lg:h-[min(600px,66vh)] lg:grid-cols-[1.35fr_1fr]"
              >
                <Link href={`/projects/${p.slug}`} data-img data-cursor="view" className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-full" aria-label={`Read the ${f.title} case study`}>
                  {p.hero.image && (
                    <Image src={p.hero.image} alt={`${f.title} cover`} fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition-[filter] duration-500 saturate-[.85] group-hover:saturate-100" />
                  )}
                  <span className="chip chip-solid absolute top-4 left-4">● {statusLabel[p.status]}</span>
                  <span className="display absolute bottom-3 right-4 text-[120px] leading-none text-white/10">0{i + 1}</span>
                </Link>
                <div className="flex flex-col gap-5 p-6 md:p-9">
                  <span data-in className="chip self-start">{f.sector}</span>
                  <h3 data-in className="display text-[clamp(2.4rem,4vw,3.6rem)]">{f.title}</h3>
                  <p data-in className="text-[var(--color-fg-muted)] leading-relaxed">{f.oneLiner}</p>
                  <ul data-in className="flex flex-wrap gap-2">
                    {f.facts.map((x) => <li key={x} className="mono rounded border border-white/15 px-2.5 py-1.5 text-[10px] text-[var(--color-fg-muted)]">{x}</li>)}
                  </ul>
                  {p.liveLinks && p.liveLinks.length > 0 && (
                    <div data-in className="flex flex-wrap gap-x-4 gap-y-2">
                      {p.liveLinks.map((l) => (
                        <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="mono inline-flex items-center gap-1.5 text-[10px] text-[var(--color-fg-subtle)] hover:text-[#D4FF3A]">
                          <ExternalLink className="size-3" />{l.label}
                        </a>
                      ))}
                    </div>
                  )}
                  <Link data-in href={`/projects/${p.slug}`} className="btn btn-lime mt-auto self-start">
                    Read the case study <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
                  </Link>
                </div>
              </article>
            );
          })}
          <Link
            href="#projects"
            data-card
            data-cursor-label="More"
            className="torn-left hidden lg:flex lg:w-[32vw] lg:h-[min(600px,66vh)] flex-col justify-end bg-[#D4FF3A] text-[#0A0A0A] p-10 pl-16"
          >
            <span className="hand !text-[#0A0A0A] text-2xl -rotate-2">keep going →</span>
            <span className="display text-7xl mt-2">6 more<br />case studies</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
