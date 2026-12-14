"use client";

import { motion } from "motion/react";
import { Download } from "lucide-react";
import { CV_URL } from "@/lib/site";

// Newest first. One line of result per stop, from the CV only.
const stops = [
  {
    when: "Feb 2025 – present",
    where: "Roma MPH",
    role: "UX/UI Designer · full-time · Cairo",
    result:
      "Contributed to a platform that grew sales by over 40% in Q1 2026. Fittra Clinic, Stream and Training, the Fittra Center dashboard and a virtual wallet product, all on one shared design system.",
  },
  {
    when: "Aug – Dec 2025",
    where: "Brandi",
    role: "UX/UI Designer · part-time, remote · Baghdad, Iraq",
    result:
      "Led UX/UI for a new e-commerce app from concept to public launch. Live on Google Play and the App Store.",
  },
  {
    when: "May 2023 – present",
    where: "Freelance",
    role: "UI/UX Designer · remote",
    result:
      "Healthcare (Mondecare), tourism (Baba Guide), education (Injaz), fashion (Geni) and portfolios (Almoin): audits, user interviews and usability testing.",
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

export default function Process() {
  return (
    <section
      id="experience"
      className="relative border-t border-[var(--color-border)] px-5 md:px-8 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="mono text-[var(--color-fg-muted)] mb-3">experience · newest first</p>
            <h2 className="display text-5xl md:text-7xl mb-6">
              Experience<span className="italic">.</span>
            </h2>
            <p className="text-[var(--color-fg-muted)] max-w-sm mb-8">
              5 years across e-commerce, fintech, healthcare and education.
            </p>
            <a href={CV_URL} download className="btn-pill btn-ghost">
              <Download className="size-4" aria-hidden /> Download CV
            </a>
          </div>
        </div>

        <ol className="lg:col-span-8 relative border-l-2 border-[var(--color-border)] ml-1.5">
          {stops.map((s, i) => (
            <motion.li
              key={s.where}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: 0.04 * i, ease: [0.22, 1, 0.36, 1] }}
              className="relative pl-8 md:pl-10 pb-10 last:pb-0"
            >
              <span
                aria-hidden
                className={`absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-2 border-[var(--color-fg)] ${
                  i === 0 ? "bg-[var(--color-acid)]" : "bg-[var(--color-bg)]"
                }`}
              />
              <p className="mono text-[var(--color-fg-subtle)] mb-1">{s.when}</p>
              <h3 className="display text-2xl md:text-3xl leading-tight">{s.where}</h3>
              <p className="text-sm text-[var(--color-fg-muted)] mb-2">{s.role}</p>
              <p className="text-base md:text-lg text-[var(--color-fg)] leading-relaxed max-w-2xl">
                {s.result}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
