"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight, CheckCircle2, Lock, Radio } from "lucide-react";
import { projects, statusLabel, type ProjectStatus } from "@/lib/projects";
import { PhoneMock, BrowserMock } from "@/components/Mockups";

// Case studies already shown large in Featured work.
const FEATURED = new Set(["mtn-payment", "brandi", "fittra-clinic"]);

function StatusPill({ status }: { status: ProjectStatus }) {
  const Icon = status === "live" ? Radio : status === "internal" ? Lock : CheckCircle2;
  const style =
    status === "live"
      ? { backgroundColor: "var(--color-acid)", borderColor: "var(--color-acid)" }
      : { backgroundColor: "rgba(251,247,240,0.85)", borderColor: "rgba(43,27,61,0.3)" };
  return (
    <span
      className="mono inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] text-[var(--color-plum)] backdrop-blur-sm"
      style={style}
    >
      <Icon className="size-3" />
      {statusLabel[status]}
    </span>
  );
}

export default function Projects() {
  // Projects with real cover art first; placeholder-only pages last.
  const rest = projects
    .filter((p) => !FEATURED.has(p.slug))
    .sort((a, b) => Number(!a.hero.image) - Number(!b.hero.image));

  return (
    <section
      id="projects"
      className="relative border-t border-[var(--color-border)] px-5 md:px-8 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 md:mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono text-[var(--color-fg-muted)] mb-3">
              more work · {rest.length} case studies
            </p>
            <h2 className="display text-4xl md:text-6xl">
              More <span className="italic">work</span>.
            </h2>
          </div>
          <p className="max-w-sm text-[var(--color-fg-muted)]">
            EdTech, HR tech, travel, wellness and healthcare. Each card opens
            the full case study.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rest.map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/projects/${p.slug}`}
                data-cursor="hover"
                className="group block h-full overflow-hidden rounded-[24px] border border-[var(--color-border)] transition-transform duration-300 hover:-translate-y-1"
                style={{ backgroundColor: p.hero.bg, color: p.hero.fg }}
              >
                <div className="relative aspect-[16/9] overflow-hidden">
                  {p.hero.image ? (
                    <Image
                      src={p.hero.image}
                      alt={`${p.name} cover`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="absolute inset-0 grid place-items-center px-10 py-5">
                      <div className="w-full max-w-[36%]">
                        {p.mockups[0]?.type === "browser" ? (
                          <BrowserMock bg={p.hero.bg} fg={p.hero.fg} accent={p.hero.accent} />
                        ) : (
                          <PhoneMock bg={p.hero.bg} fg={p.hero.fg} accent={p.hero.accent} />
                        )}
                      </div>
                    </div>
                  )}
                  <span className="absolute top-4 right-4">
                    <StatusPill status={p.status} />
                  </span>
                </div>
                <div className="flex items-end justify-between gap-3 px-5 py-4 md:px-6 md:py-5">
                  <div className="min-w-0">
                    <p className="mono text-[11px] opacity-75 mb-1 truncate">{p.sector}</p>
                    <h3 className="display text-2xl leading-tight">{p.name}</h3>
                  </div>
                  <ArrowUpRight className="size-5 shrink-0 opacity-70 transition-transform duration-300 group-hover:rotate-45" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <p className="hand text-2xl md:text-3xl text-[var(--color-fg)] mt-10 -rotate-1">
          want a deep-dive on something not listed?{" "}
          <a href="#contact" className="text-[var(--color-fg-muted)] link-underline">
            just ask ↗
          </a>
        </p>
      </div>
    </section>
  );
}
