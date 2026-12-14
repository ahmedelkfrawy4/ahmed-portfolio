"use client";

import { useRef } from "react";
import { Linkedin } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitReveal from "./anim/SplitReveal";

type Praise = {
  name: string;
  role: string;
  relation: string;
  initials: string;
  href: string;
  accent: string;
  quote: string;
};

// Real LinkedIn recommendations — name links to each person's profile.
const praise: Praise[] = [
  {
    name: "Amr Ayad",
    role: "Software Team Leader",
    relation: "managed Ahmed directly",
    initials: "AA",
    href: "https://www.linkedin.com/in/amrahmedmohmed/",
    accent: "#F5B841",
    quote:
      "As Ahmed's direct manager, I was consistently impressed by his professionalism, creative problem-solving, and eagerness to improve. He brings fresh ideas and a positive, solutions-focused mindset to every challenge — a rare balance of technical skill, initiative, and team spirit. Highly recommended!",
  },
  {
    name: "Ahmed Esmail",
    role: "Software Engineer · Frontend",
    relation: "same team · 2025",
    initials: "AE",
    href: "https://www.linkedin.com/in/ahmed-esmail-a28152239/",
    accent: "#FFD6C4",
    quote:
      "One of the most talented UI/UX designers I've collaborated with. He translates complex requirements into clean, intuitive, visually stunning designs, with a deep understanding of user behavior. Detail-oriented and open to feedback — if you want someone who can elevate your product through smart, user-focused design, I highly recommend him.",
  },
  {
    name: "Youssef Alaa Omar",
    role: "Security Engineer @ Roma MPH",
    relation: "same team",
    initials: "YO",
    href: "https://www.linkedin.com/in/youssef-alaa-omar/",
    accent: "#D4FF3A",
    quote:
      "Truly a talented UI/UX designer. He understands user needs and translates them into intuitive, appealing designs that balance usability and aesthetics. Collaborative, open to feedback, and full of creative solutions that add real value.",
  },
  {
    name: "Mazin Islam",
    role: "Frontend Engineer @ Robusta Studio",
    relation: "same team · 2025",
    initials: "MI",
    href: "https://www.linkedin.com/in/mazin-islam-88658b22b/",
    accent: "#F5B841",
    quote:
      "I'm consistently impressed by Ahmed's professionalism and innovative thinking. His dedication to continuous learning shines through in his work — it's inspiring to collaborate with someone so passionate and skilled.",
  },
  {
    name: "Hesham Gamal",
    role: "Senior Frontend Developer @ BG",
    relation: "same team · 2022",
    initials: "HG",
    href: "https://www.linkedin.com/in/shypoup/",
    accent: "#FFD6C4",
    quote:
      "Very talented and a genuinely hard worker. He's clever about communicating with developers and shaping his work so it's easy to build.",
  },
  {
    name: "Muhammad ElZedy",
    role: "Senior DevOps Engineer @ VOIS",
    relation: "cross-team collaborator",
    initials: "ME",
    href: "https://www.linkedin.com/in/mohamed-el-zedy/",
    accent: "#D4FF3A",
    quote:
      "A talented UX/UI designer with a great eye for detail and strong user empathy. He combines creativity with practical thinking, always delivering clean, intuitive, impactful designs. A pleasure to collaborate with — highly recommended.",
  },
];

export default function Testimonials() {
  const root = useRef<HTMLElement>(null);
  // Three columns that drift at different speeds on desktop.
  const cols = [0, 1, 2].map((c) => praise.filter((_, i) => i % 3 === c));

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(q("[data-quote]"), {
        y: 70, autoAlpha: 0, rotate: () => gsap.utils.random(-4, 4), stagger: 0.12, duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: q("[data-grid]")[0], start: "top 80%", once: true },
      });
      gsap.from(q("[data-mark]"), {
        scale: 0, rotate: -45, stagger: 0.12, duration: 0.6, ease: "back.out(3)", delay: 0.3,
        scrollTrigger: { trigger: q("[data-grid]")[0], start: "top 80%", once: true },
      });
    });
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      [-60, 40, -30].forEach((y, i) => {
        gsap.fromTo(q(`[data-col="${i}"]`), { y: -y }, {
          y, ease: "none",
          scrollTrigger: { trigger: q("[data-grid]")[0], start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });
  }, { scope: root });

  return (
    <section ref={root} id="praise" className="relative px-5 md:px-8 py-24 md:py-32 overflow-hidden">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 md:mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="hand text-xl -rotate-2 mb-2">people I&rsquo;ve shipped with</p>
            <SplitReveal className="display distress text-[clamp(3rem,6.5vw,6rem)]">
              What teammates <span className="lime">say.</span>
            </SplitReveal>
          </div>
          <p className="max-w-xs text-[var(--color-fg-muted)]">
            A manager, engineers and cross-team partners. Every name links to LinkedIn.
          </p>
        </div>

        <div data-grid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-start">
          {cols.map((col, c) => (
            <div key={c} data-col={c} className="flex flex-col gap-5 md:contents lg:flex">
              {col.map((p) => {
                const first = p.name === "Amr Ayad";
                return (
                  <figure
                    key={p.name}
                    data-quote
                    className={`rounded-xl border bg-[#141414] p-6 md:p-7 ${first ? "border-[#D4FF3A]" : "border-white/10"}`}
                  >
                    <span data-mark className="display block text-6xl leading-[.6] text-[#D4FF3A] mb-3" aria-hidden>&ldquo;</span>
                    <blockquote className="text-[15px] md:text-base leading-relaxed text-[var(--color-fg)]/90">{p.quote}</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                      <span className="display grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#D4FF3A] text-base text-[#0A0A0A]" aria-hidden>{p.initials}</span>
                      <span className="min-w-0">
                        <a href={p.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1.5 font-semibold">
                          {p.name}<Linkedin className="size-3.5 opacity-70" />
                        </a>
                        <span className="block text-xs text-[var(--color-fg-subtle)] mt-0.5">{p.role} · {p.relation}</span>
                      </span>
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
