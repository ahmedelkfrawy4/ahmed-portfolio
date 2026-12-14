"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { getProject, statusLabel } from "@/lib/projects";
import { readableOn } from "@/lib/color";

// The three case studies that match the roles Ahmed targets:
// fintech, e-commerce, and Arabic-first healthcare.
// Only attach a number to a card when the CV ties that number to that project.
const featured: {
  slug: string;
  sector: string;
  title: string;
  oneLiner: string;
  facts: string[];
}[] = [
  {
    slug: "mtn-payment",
    sector: "Fintech",
    title: "mtnPayment & MTN Wallet",
    oneLiner:
      "One secure checkout: pay in full, by transfer or in installments, then top up and pay from a wallet.",
    facts: ["Fintech", "Arabic/RTL + mobile", "Checkout + wallet live"],
  },
  {
    slug: "brandi",
    sector: "E-commerce",
    title: "Brandi",
    oneLiner: "An e-commerce app for Iraq, from concept to launch.",
    facts: ["Full UX cycle", "Mobile-first", "Live on Google Play and App Store"],
  },
  {
    slug: "fittra-clinic",
    sector: "Healthcare",
    title: "Fittra Clinic",
    oneLiner: "A calm, women-first wellness brand, designed Arabic-first.",
    facts: ["Healthcare", "Arabic-first", "Live: fittraclinic.com"],
  },
];

export default function FeaturedWork() {
  return (
    <section
      id="work"
      className="relative border-t border-[var(--color-border)] px-5 md:px-8 py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-10 md:mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="mono text-[var(--color-fg-muted)] mb-3">
              selected work · 3 case studies
            </p>
            <h2 className="display text-5xl md:text-7xl">
              Featured <span className="italic">work</span>.
            </h2>
          </div>
          <p className="max-w-sm text-[var(--color-fg-muted)]">
            Fintech, e-commerce and Arabic-first healthcare: three shipped
            products, each with the full story behind it.
          </p>
        </div>

        <div className="flex flex-col gap-6 md:gap-8">
          {featured.map((f, i) => {
            const p = getProject(f.slug);
            if (!p) return null;
            const flip = i % 2 === 1;
            return (
              <motion.article
                key={f.slug}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 overflow-hidden rounded-[32px] border border-[var(--color-border)] lg:grid-cols-12"
                style={{ backgroundColor: p.hero.bg, color: p.hero.fg }}
              >
                {/* Visual */}
                <Link
                  href={`/projects/${p.slug}`}
                  data-cursor="hover"
                  className={`group relative block aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[440px] ${
                    flip ? "lg:order-2" : ""
                  }`}
                  aria-label={`Read the ${f.title} case study`}
                >
                  {p.hero.image && (
                    <Image
                      src={p.hero.image}
                      alt={`${f.title} cover`}
                      fill
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                </Link>

                {/* Text */}
                <div className="flex flex-col gap-6 p-7 md:p-10 lg:col-span-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="mono opacity-75">{f.sector}</span>
                    <span
                      className="mono rounded-full px-2.5 py-1 text-[11px]"
                      style={{ backgroundColor: p.hero.accent, color: readableOn(p.hero.accent) }}
                    >
                      {statusLabel[p.status]}
                    </span>
                  </div>

                  <div>
                    <h3 className="display text-4xl md:text-5xl leading-[0.98] mb-3">
                      {f.title}
                    </h3>
                    <p className="display italic text-lg md:text-xl leading-snug opacity-90">
                      {f.oneLiner}
                    </p>
                  </div>

                  <ul className="flex flex-wrap gap-2">
                    {f.facts.map((fact) => (
                      <li
                        key={fact}
                        className="rounded-full border px-3 py-1 text-xs"
                        style={{ borderColor: p.hero.fg }}
                      >
                        {fact}
                      </li>
                    ))}
                  </ul>

                  {p.liveLinks && p.liveLinks.length > 0 && (
                    <div className="flex flex-wrap gap-x-4 gap-y-2">
                      {p.liveLinks.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="hover"
                          className="mono inline-flex items-center gap-1.5 text-xs opacity-85 hover:opacity-100 link-underline"
                        >
                          <ExternalLink className="size-3" />
                          {l.label}
                        </a>
                      ))}
                    </div>
                  )}

                  <div className="mt-auto pt-2">
                    <Link
                      href={`/projects/${p.slug}`}
                      data-cursor="hover"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium transition-opacity hover:opacity-90"
                      style={{ backgroundColor: p.hero.accent, color: readableOn(p.hero.accent) }}
                    >
                      Read the case study
                      <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
