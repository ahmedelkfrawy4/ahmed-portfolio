"use client";

import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Download, MapPin } from "lucide-react";
import Magnet from "./Magnet";
import { BOOKING_URL, CV_URL, LOCATION_LINE, TITLE } from "@/lib/site";

// Real work instead of decoration: the mtnPayment installment picker on mobile.
const HERO_SCREEN = {
  src: "/projects/mtn-payment/mobile-plan.jpg",
  alt: "mtnPayment mobile checkout: choosing a 1, 2 or 3-month installment plan",
  href: "/projects/mtn-payment",
  label: "mtnPayment & MTN Wallet",
  caption: "Installment checkout · fintech · live",
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 md:px-8 pt-24 md:pt-28 pb-12 md:pb-16"
    >
      {/* Status row */}
      <div className="mx-auto mb-6 flex max-w-[1400px] flex-wrap items-center gap-x-4 gap-y-2 text-[var(--color-fg-muted)]">
        <div className="mono flex items-center gap-2">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </span>
          Available for work
        </div>
        <div className="mono flex items-center gap-2">
          <MapPin className="size-3" /> {LOCATION_LINE}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 lg:grid-cols-12">
        {/* Left: type */}
        <div className="lg:col-span-7">
          <p className="mono text-[var(--color-fg-muted)] mb-4">
            {TITLE} · Portfolio 2026
          </p>
          <h1 className="display text-[clamp(2.75rem,7.5vw,7rem)] leading-[1.04]">
            I design{" "}
            <span className="italic">digital</span>{" "}
            experiences that{" "}
            <span className="whitespace-nowrap">
            <span className="relative inline-block">
              <span className="relative z-10">sell</span>
              <svg
                className="absolute -bottom-1 left-0 h-3 w-full"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d="M2 8 Q 50 2 100 6 T 198 6"
                  stroke="#F5B841"
                  strokeWidth="6"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            ,</span> heal, and teach.
          </h1>

          <p className="mt-6 max-w-xl text-base md:text-lg text-[var(--color-fg-muted)] leading-relaxed">
            I&rsquo;m <span className="text-[var(--color-fg)] font-medium">Ahmed Elkfrawy</span>,
            a product designer with 5 years of shipping Arabic-first and
            bilingual products across e-commerce, fintech, healthcare and
            education. Most recently, I helped a platform at{" "}
            <span className="text-[var(--color-fg)] font-medium">Roma MPH</span>{" "}
            grow sales by{" "}
            <span className="text-[var(--color-fg)] font-medium">over 40%</span>{" "}
            in Q1 2026.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Magnet>
              <a href="#work" className="btn-pill btn-primary">
                See selected work <span aria-hidden>→</span>
              </a>
            </Magnet>
            <Magnet>
              <a href={CV_URL} download className="btn-pill btn-ghost">
                <Download className="size-4" aria-hidden /> Download CV
              </a>
            </Magnet>
            {BOOKING_URL && (
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline text-sm text-[var(--color-fg)]"
              >
                Book an intro call ↗
              </a>
            )}
          </div>
        </div>

        {/* Right: a real shipped screen */}
        <div className="relative lg:col-span-5">
          <Link
            href={HERO_SCREEN.href}
            data-cursor="hover"
            className="group relative block overflow-hidden rounded-[40px] bg-[#0F2A1C] px-8 pt-28 pb-0 md:px-14 md:pt-28"
            aria-label={`Open the ${HERO_SCREEN.label} case study`}
          >
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-[62%] max-w-[260px] translate-y-6 transition-transform duration-500 group-hover:translate-y-2"
            >
              <div
                className="relative w-full overflow-hidden rounded-[34px] border-[6px] border-[#EAF6EF] bg-[#F8FAFC] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"
                style={{ aspectRatio: "340 / 876" }}
              >
                <Image
                  src={HERO_SCREEN.src}
                  alt={HERO_SCREEN.alt}
                  fill
                  priority
                  sizes="260px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Caption chip */}
            <div className="absolute left-5 top-5 md:left-6 md:top-6 flex flex-col gap-1 rounded-2xl bg-[#EAF6EF]/95 px-4 py-3 text-[#0F2A1C] backdrop-blur">
              <span className="display text-lg leading-none">{HERO_SCREEN.label}</span>
              <span className="mono text-[11px] opacity-80">{HERO_SCREEN.caption}</span>
            </div>
            <span className="absolute right-5 top-5 md:right-6 md:top-6 grid h-10 w-10 place-items-center rounded-full bg-[#2BC275] text-[#0F2A1C] transition-transform duration-300 group-hover:rotate-45">
              <ArrowUpRight className="size-4" />
            </span>
          </Link>
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        className="mx-auto mt-10 flex max-w-[1400px] items-center gap-2 text-[var(--color-fg-muted)]"
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="size-4" />
        <span className="mono">scroll</span>
      </motion.div>
    </section>
  );
}
