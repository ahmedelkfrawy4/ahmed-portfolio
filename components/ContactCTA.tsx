"use client";

import { useRef, useState } from "react";
import { Copy, Check, Download, Linkedin, Phone } from "lucide-react";
import ContactForm from "./ContactForm";
import Magnet from "./Magnet";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { BOOKING_URL, CV_URL, EMAIL, LINKEDIN, LOCATION_LINE, PHONE, PHONE_DISPLAY } from "@/lib/site";

export default function ContactCTA() {
  const root = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  useGSAP(() => {
    const q = gsap.utils.selector(root);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.set(q("[data-hide]"), { visibility: "visible" });
      const split = SplitText.create(q("[data-big]"), { type: "lines,chars", mask: "lines" });
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 70%", once: true } });
      tl.fromTo(q("[data-panel]"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.2, ease: "expo.inOut" })
        .from(split.chars, { yPercent: 120, rotate: 10, stagger: 0.025, duration: 0.9, ease: "power4.out" }, "-=0.7")
        .from(q("[data-in]"), { y: 30, autoAlpha: 0, stagger: 0.08, duration: 0.7 }, "-=0.5");
      // The big email scrambles on hover
      const mail = q("[data-mail]")[0] as HTMLElement;
      const onEnter = () => gsap.to(mail, { duration: 0.8, scrambleText: { text: EMAIL, chars: "ELKFRAWY01", speed: 0.5 } });
      mail.addEventListener("pointerenter", onEnter);
      return () => { split.revert(); mail.removeEventListener("pointerenter", onEnter); };
    });
    mm.add("(prefers-reduced-motion: reduce)", () => { gsap.set(q("[data-hide]"), { visibility: "visible" }); });
  }, { scope: root });

  return (
    <section ref={root} id="contact" className="relative px-5 md:px-8 pb-24">
      <div data-panel className="mx-auto max-w-[1400px] overflow-hidden rounded-2xl bg-[#D4FF3A] text-[#0A0A0A]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-7 md:p-14">
            <p data-in className="font-[family-name:var(--font-hand)] text-xl md:text-2xl -rotate-2">{LOCATION_LINE.replace("Cairo, Egypt · ", "")}</p>
            <h2 data-big data-hide className="display text-[clamp(3.6rem,9vw,8.5rem)] mt-2">Let&rsquo;s build something.</h2>

            <button
              data-in
              onClick={copy}
              data-cursor-label={copied ? "Copied" : "Copy"}
              className="group mt-8 flex items-center gap-4 text-left"
            >
              <span data-mail className="display text-[clamp(1.6rem,3.6vw,3rem)] break-all">{EMAIL}</span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#0A0A0A] text-[#D4FF3A]">
                {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
              </span>
            </button>

            <div data-in className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-bold">
              <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 link-underline"><Phone className="size-4" />{PHONE_DISPLAY}</a>
              <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 link-underline"><Linkedin className="size-4" />/in/ahmedelkfrawy</a>
            </div>

            <div data-in className="mt-8 flex flex-wrap gap-3">
              <Magnet><a href={CV_URL} download className="btn btn-ink"><Download className="size-4" aria-hidden /> Download CV (PDF)</a></Magnet>
              {BOOKING_URL && <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ink">Book an intro call ↗</a>}
            </div>
          </div>
          <div className="lg:col-span-5 bg-[#0A0A0A] p-5 md:p-8 lg:m-3 lg:rounded-xl">
            <p data-in className="mono text-[var(--color-fg-subtle)] mb-4">Or send a message · I reply within 24h</p>
            <div data-in className="text-[var(--color-fg)]"><ContactForm /></div>
          </div>
        </div>
      </div>
    </section>
  );
}
