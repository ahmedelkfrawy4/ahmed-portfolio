"use client";

import { useRef } from "react";
import { Download } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import SplitReveal from "./anim/SplitReveal";
import { CV_URL } from "@/lib/site";

// Current roles first, then past roles newest first. One line of result per stop, from the CV only.
const stops = [
  {
    when: "Feb 2025 – present",
    where: "Roma MPH",
    role: "UX/UI Designer · full-time · Cairo",
    result:
      "Contributed to a platform that grew sales by over 40% in Q1 2026. Fittra Clinic, Stream and Training, the Fittra Center dashboard and a virtual wallet product, all on one shared design system.",
  },
  {
    when: "May 2023 – present",
    where: "Freelance",
    role: "UI/UX Designer · remote",
    result:
      "Healthcare (Mondecare), tourism (Baba Guide), education (Injaz), fashion (Geni) and portfolios (Almoin): audits, user interviews and usability testing.",
  },
  {
    when: "Aug – Dec 2025",
    where: "Brandi",
    role: "UX/UI Designer · part-time, remote · Baghdad, Iraq",
    result:
      "Led UX/UI for a new e-commerce app from concept to public launch. Live on Google Play and the App Store.",
  },
  {
    when: "Jul 2024 – Jan 2025",
    where: "MTN (Manage The Now)",
    role: "UI/UX Designer · full-time · Cairo",
    result:
      "Led design of two major platforms: 30% increase in sales and 94% user satisfaction. Key project: MTN Institute.",
  },
  {
    when: "Dec 2022 – Feb 2023",
    where: "Magdi Yacoub Heart Foundation",
    role: "UI/UX Designer · internship · Aswan",
    result:
      "Redesigned the complaint management process and developed the OVR system and a patient-feedback mobile interface.",
  },
  {
    when: "Aug 2021 – Apr 2022",
    where: "Sectors",
    role: "UI/UX Designer · full-time · Cairo",
    result:
      "Responsive websites, mobile apps, dashboards and admin views; helped launch the company's online teaching platform.",
  },
  {
    when: "Sep – Dec 2020",
    where: "ITI Alexandria",
    role: "UI/UX Design Diploma",
    result: "Intensive UI/UX training, alongside a B.Sc. in Management Information Systems (Alexandria Academy, Excellent).",
  },
];

const NOW = new Set(["Roma MPH", "Freelance"]);

function highlight(text: string) {
  return text.split(/(over 40%|30%|94%)/).map((part, i) =>
    /^(over 40%|30%|94%)$/.test(part) ? <b key={i} className="lime font-semibold">{part}</b> : part,
  );
}

export default function Process() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(q("[data-progress]"), { scaleY: 0 }, {
        scaleY: 1, ease: "none",
        scrollTrigger: { trigger: q("[data-list]")[0], start: "top 70%", end: "bottom 60%", scrub: true },
      });
      q("[data-row]").forEach((row) => {
        const when = row.querySelector("[data-when]") as HTMLElement;
        const final = when.textContent || "";
        const tl = gsap.timeline({ scrollTrigger: { trigger: row, start: "top 85%", once: true } });
        tl.from(row, { autoAlpha: 0, x: -40, duration: 0.8, ease: "power4.out" })
          .to(when, { duration: 0.9, scrambleText: { text: final, chars: "0123456789—", speed: 0.6 } }, 0)
          .from(row.querySelector("[data-title]"), { yPercent: 110, duration: 0.7, ease: "power4.out" }, 0.1)
          .fromTo(row.querySelector("[data-node]"), { scale: 0 }, { scale: 1, duration: 0.4, ease: "back.out(3)" }, 0.2);
      });
      gsap.to(q("[data-now]"), { opacity: 0.45, repeat: -1, yoyo: true, duration: 0.9, ease: "sine.inOut" });
    });
  }, { scope: root });

  return (
    <section ref={root} id="experience" className="relative px-5 md:px-8 py-24 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono text-[var(--color-fg-subtle)] mb-3">5 years · current roles first</p>
            <SplitReveal className="display distress text-[clamp(3.2rem,7vw,6.5rem)]">
              Experience<span className="lime">.</span>
            </SplitReveal>
          </div>
          <a href={CV_URL} download className="btn btn-out"><Download className="size-4" aria-hidden /> Download CV</a>
        </div>

        <ol data-list className="relative border-t border-white/10">
          <span className="absolute left-0 top-0 bottom-0 w-[2px] bg-white/10 hidden md:block" aria-hidden>
            <span data-progress className="absolute inset-0 origin-top bg-[#D4FF3A]" />
          </span>
          {stops.map((s) => (
            <li
              key={s.where}
              data-row
              className="group relative grid grid-cols-1 md:grid-cols-[200px_minmax(0,320px)_1fr_auto] gap-x-8 gap-y-2 border-b border-white/10 py-6 md:py-7 md:pl-10 transition-colors duration-300 hover:bg-white/[.03]"
            >
              <span data-node className="absolute left-[-6px] top-9 hidden md:block h-3.5 w-3.5 rounded-full border-2 border-[#D4FF3A] bg-[#0A0A0A] group-hover:bg-[#D4FF3A] transition-colors" aria-hidden />
              <span data-when className="mono text-[#D4FF3A] pt-2">{s.when}</span>
              <div>
                <div className="overflow-hidden"><h3 data-title className="display text-3xl md:text-[34px]">{s.where}</h3></div>
                <p className="mt-1.5 text-[13px] text-[var(--color-fg-subtle)]">{s.role}</p>
              </div>
              <p className="text-base md:text-[17px] leading-relaxed text-[var(--color-fg-muted)] max-w-2xl">{highlight(s.result)}</p>
              <span className="pt-1">{NOW.has(s.where) && <span data-now className="chip chip-solid">Now</span>}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
