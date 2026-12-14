"use client";

import { motion } from "motion/react";
import { Languages, Sparkles, Wrench } from "lucide-react";

const steps = [
  {
    n: "01",
    title: "Understand",
    body: "Stakeholder interviews, competitor analysis and user research to find the real problem.",
    bg: "#FFD6C4",
  },
  {
    n: "02",
    title: "Structure",
    body: "Information architecture, user flows and wireframes before any visual polish.",
    bg: "#F5B841",
  },
  {
    n: "03",
    title: "Design and test",
    body: "High-fidelity UI on a shared design system, prototypes, and usability testing with real users.",
    bg: "#D4FF3A",
  },
  {
    n: "04",
    title: "Ship with developers",
    body: "Developer-ready handoff, QA against the design, then measure and iterate.",
    bg: "#FBF7F0",
  },
];

const tools = [
  "Figma",
  "FigJam",
  "Adobe XD",
  "Sketch",
  "Photoshop",
  "Illustrator",
  "Miro",
  "InVision",
  "Zeplin",
];

export default function HowIWork() {
  return (
    <section
      id="how-i-work"
      className="relative border-t border-[var(--color-border)] px-5 md:px-8 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 md:mb-14">
          <p className="mono text-[var(--color-fg-muted)] mb-3">how I work · process</p>
          <h2 className="display text-5xl md:text-7xl">
            How I <span className="italic">work</span>.
          </h2>
        </div>

        {/* Four steps in a row */}
        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
          {steps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="force-light flex flex-col gap-6 rounded-[24px] border border-[var(--color-border)] p-6 md:p-7 text-[var(--color-plum)]"
              style={{ backgroundColor: s.bg }}
            >
              <span className="mono opacity-70">{s.n}</span>
              <div>
                <h3 className="display text-3xl leading-tight mb-2">{s.title}</h3>
                <p className="text-sm md:text-[15px] leading-relaxed opacity-85">{s.body}</p>
              </div>
            </motion.li>
          ))}
        </ol>

        {/* AI, Arabic-first and tools lines */}
        <div className="mt-8 md:mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 border-t border-[var(--color-border)] pt-8">
          <div className="flex gap-4">
            <Sparkles className="size-5 shrink-0 mt-1 text-[var(--color-fg)]" aria-hidden />
            <p className="text-[var(--color-fg-muted)] leading-relaxed">
              <span className="text-[var(--color-fg)] font-medium">AI in my workflow.</span>{" "}
              I design flows in Figma, then use Claude to turn them into clickable
              HTML prototypes and handoff notes, which I review and fix by hand
              before anything reaches developers. It lets teams test real
              interactions early.
            </p>
          </div>
          <div className="flex gap-4">
            <Languages className="size-5 shrink-0 mt-1 text-[var(--color-fg)]" aria-hidden />
            <p className="text-[var(--color-fg-muted)] leading-relaxed">
              <span className="text-[var(--color-fg)] font-medium">Arabic-first.</span>{" "}
              Every product is designed in Arabic and English with RTL from the
              start, not mirrored at the end.
            </p>
          </div>
          <div className="flex gap-4">
            <Wrench className="size-5 shrink-0 mt-1 text-[var(--color-fg)]" aria-hidden />
            <div>
              <p className="text-[var(--color-fg)] font-medium mb-3">Tools</p>
              <ul className="flex flex-wrap gap-2">
                {tools.map((t) => (
                  <li
                    key={t}
                    className="rounded-full border border-[var(--color-border)] px-3 py-1 text-sm text-[var(--color-fg)]"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
