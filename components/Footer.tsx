"use client";

import { useRef } from "react";
import { Download } from "lucide-react";
import { gsap, useGSAP } from "@/lib/gsap";
import { CV_URL, EMAIL, LINKEDIN, PHONE } from "@/lib/site";

const contact = [
  { label: "Email", href: `mailto:${EMAIL}` },
  { label: "Phone", href: `tel:${PHONE}` },
  { label: "LinkedIn", href: LINKEDIN },
];
const sections = [
  { label: "Work", href: "/#work" },
  { label: "How I work", href: "/#how-i-work" },
  { label: "Experience", href: "/#experience" },
  { label: "About", href: "/#about" },
  { label: "Contact", href: "/#contact" },
];

export default function Footer() {
  const root = useRef<HTMLElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from("[data-letter]", {
        yPercent: 100, stagger: 0.05, ease: "none",
        scrollTrigger: { trigger: "[data-word]", start: "top bottom", end: "bottom bottom", scrub: 0.6 },
      });
    });
  }, { scope: root });

  return (
    <footer ref={root} className="relative overflow-hidden border-t border-white/10 bg-[#050505] px-5 md:px-8 pt-16 pb-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div>
            <p className="mono lime mb-4">Get in touch</p>
            <ul className="space-y-2 text-sm">
              {contact.map((l) => (
                <li key={l.label}>
                  <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel={l.href.startsWith("http") ? "noopener noreferrer" : undefined} className="link-underline">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mono lime mb-4">Jump to</p>
            <ul className="space-y-2 text-sm">
              {sections.map((l) => <li key={l.label}><a href={l.href} className="link-underline">{l.label}</a></li>)}
            </ul>
          </div>
          <div className="col-span-2 md:text-right">
            <p className="mono text-[var(--color-fg-subtle)]">Product designer · Cairo, Egypt</p>
            <a href={CV_URL} download className="btn btn-lime mt-5"><Download className="size-4" aria-hidden /> Download CV</a>
          </div>
        </div>

        <div data-word className="display distress mt-14 flex overflow-hidden text-[clamp(5rem,21vw,22rem)] leading-[0.82]" aria-label="Elkfrawy">
          {"ELKFRAWY".split("").map((c, i) => <span key={i} data-letter className="inline-block" aria-hidden>{c}</span>)}
          <span data-letter className="inline-block text-[#D4FF3A]" aria-hidden>.</span>
        </div>

        <div className="mt-6 flex flex-col md:flex-row md:justify-between gap-3 border-t border-white/10 pt-6 text-xs text-[var(--color-fg-subtle)]">
          <span>© {new Date().getFullYear()} Ahmed Elkfrawy. Designed and built in Cairo.</span>
          <span>Set in Anton, Inter and Permanent Marker. Animated with GSAP.</span>
        </div>
      </div>
    </footer>
  );
}
