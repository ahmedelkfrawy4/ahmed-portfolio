import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, getProject, statusLabel } from "@/lib/projects";
import { stories } from "@/lib/stories";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ResponsivePairs from "@/components/ResponsivePairs";
import ArtifactsBlock from "@/components/ArtifactsBlock";
import JsonLd from "@/components/JsonLd";
import ScrollProgress from "@/components/anim/ScrollProgress";
import CaseAnimations from "@/components/case/CaseAnimations";

const SITE = "https://ahmedelkfrawy.com";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Not found" };
  const url = `/projects/${slug}`;
  const title = `${p.name} — ${p.sector} Case Study`;
  return {
    title,
    description: p.tagline,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: `${p.name} · Ahmed Elkfrawy`,
      description: p.tagline,
    },
    twitter: {
      card: "summary_large_image",
      title: `${p.name} · Ahmed Elkfrawy`,
      description: p.tagline,
    },
  };
}

function splitToSentences(text: string) {
  return text
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

const BARS = [3,1,4,2,1,3,1,5,2,1,3,1,4,2,1,3,2,4,1,3];

function Highlight({ text, word }: { text: string; word?: string }) {
  if (!word || !text.includes(word)) return <>{text}</>;
  const [a, b] = text.split(word);
  return (
    <>
      {a}
      <span className="relative whitespace-nowrap text-[#D4FF3A]">
        {word}
        <svg data-brush className="absolute left-0 -bottom-2 h-3 w-full" viewBox="0 0 300 16" preserveAspectRatio="none" aria-hidden>
          <path d="M3 11 C70 3 160 15 297 7" stroke="#D4FF3A" strokeWidth="5" fill="none" strokeLinecap="round" />
        </svg>
      </span>
      {b}
    </>
  );
}

function SectionHead({ n, label, title, note }: { n: string; label: string; title: [string, string]; note?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6">
      <div>
        <p className="mono lime">{n} · {label}</p>
        <h2 data-split className="display distress mt-3 text-[clamp(3rem,8.5vw,7.5rem)]">
          {title[0]}<br /><span className="lime">{title[1]}</span>
        </h2>
      </div>
      {note && <p data-note className="hand max-w-xs text-xl md:text-2xl -rotate-3 !text-[var(--color-fg-muted)] md:text-right">{note}</p>}
    </div>
  );
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const story = stories[slug];

  const idx = projects.indexOf(project);
  const num = String(idx + 1).padStart(2, "0");
  const total = String(projects.length).padStart(2, "0");
  // Next project skips pages that don't have real screens yet.
  const pool = projects.filter((p) => p.hero.image || p.slug === slug);
  const next = pool[(pool.indexOf(project) + 1) % pool.length];
  const shortName = (name: string) =>
    name.split(" — ")[0].split(" & ")[0].replace(/ (Mobile App|Educational Platform|Patient-Care Suite)$/, "");
  const [titleMain, titleSub] = project.name.split(" — ");

  const projectUrl = `${SITE}/projects/${project.slug}`;
  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.tagline,
    description: project.overview,
    url: projectUrl,
    ...(project.hero.image ? { image: `${SITE}${project.hero.image}` } : {}),
    creator: { "@id": `${SITE}/#person` },
    author: { "@id": `${SITE}/#person` },
    about: project.sector,
    keywords: project.services.join(", "),
    dateCreated: project.year,
  };
  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name: "Projects", item: `${SITE}/#projects` },
      { "@type": "ListItem", position: 3, name: project.name, item: projectUrl },
    ],
  };

  const sentences = splitToSentences(project.overview);
  // The big statement is the sentence with the highlighted phrase (or the first).
  const leadIdx = Math.max(0, story?.highlight ? sentences.findIndex((x) => x.includes(story.highlight!)) : 0);
  const lead = sentences[leadIdx];
  const restOverview = sentences.filter((_, i) => i !== leadIdx);
  const shots = project.mockups.filter((m) => m.image && !m.moreCount);
  const phones = shots.filter((m) => m.type === "phone");
  const browsers = shots.filter((m) => m.type === "browser");
  const more = project.mockups.reduce((n, m) => n + (m.moreCount ?? 0), 0);
  const heroPhone = phones[0];
  const live = project.liveLinks?.[0];
  const tldr = [
    project.roleTitle && ["My role", project.roleTitle],
    project.team && ["Team", project.team],
    ["Timeline", project.year],
    project.platforms && ["Platforms", project.platforms],
    ["Status", (project.status === "live" ? "● " : "") + statusLabel[project.status]],
    ["Client", project.client],
  ].filter(Boolean).slice(0, 5) as string[][];
  let sec = 0;
  const n = () => String(++sec).padStart(2, "0");

  return (
    <>
      <JsonLd data={creativeWorkLd} />
      <JsonLd data={breadcrumbLd} />
      <Nav />
      <ScrollProgress />
      <CaseAnimations />
      <main id="main-content" className="relative overflow-x-clip">
        {/* ───────── HERO ───────── */}
        <section className="relative px-5 md:px-8 pt-28 md:pt-32">
          <div className="mx-auto max-w-[1300px]">
            <div className="mono flex flex-wrap items-center justify-between gap-3 text-[var(--color-fg-subtle)]">
              <Link href="/#projects" className="inline-flex items-center gap-2 hover:text-[#D4FF3A] transition-colors">
                <ArrowLeft className="size-3.5" /> All projects
              </Link>
              <span className="lime">Case study {num} / {total}</span>
              <span className="hidden md:inline">{project.sector}</span>
            </div>

            <div className="relative mt-8">
              <p aria-hidden className="display pointer-events-none absolute -top-6 right-0 text-[clamp(10rem,30vw,26rem)] leading-[0.8] text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.1)]">
                {num}
              </p>
              <p data-fade className="hand text-xl md:text-2xl -rotate-2 mb-3">case study →</p>
              <h1 data-split-intro className="display distress relative text-[clamp(3.6rem,12vw,12rem)] leading-[0.86]">
                {titleMain}<span className="lime">.</span>
                {titleSub && <span className="block mt-3 text-[0.32em] leading-none text-[var(--color-fg-muted)]">— {titleSub}</span>}
              </h1>
              <p data-fade className="hand relative mt-5 max-w-4xl text-2xl md:text-[34px] leading-snug -rotate-1 !text-[var(--color-fg)]">
                {project.tagline}
              </p>
            </div>

            {/* Composite: cover + live sticker + phone */}
            {project.hero.image && (
            <div className="relative mt-12 md:mt-14 pb-10 md:pb-14">
              <div data-hero-img className="relative overflow-hidden rounded-2xl border border-white/10 md:-rotate-[1.2deg] md:mr-[90px]" style={{ aspectRatio: project.hero.imageAspect ?? "16 / 9", backgroundColor: project.hero.bg }}>
                {project.hero.image && (
                  <Image data-parallax src={project.hero.image} alt={`${project.name} cover`} fill priority sizes="(min-width:1300px) 1200px, 100vw" className="object-cover" />
                )}
              </div>
              {live && project.status === "live" && (
                <a data-sticker href={live.href} target="_blank" rel="noopener noreferrer" className="torn absolute right-2 md:right-10 -top-6 rotate-[4deg] bg-[#D4FF3A] text-[#0A0A0A] px-5 py-3 md:px-6 md:py-4 shadow-[0_20px_40px_rgba(0,0,0,.5)]">
                  <span className="mono block text-[10px] font-bold">● Live product</span>
                  <span className="display mt-1 block text-xl md:text-3xl">{live.label} ↗</span>
                </a>
              )}
              {heroPhone && (
                <div data-hero-phone className="absolute right-0 -bottom-2 hidden md:block w-[200px] lg:w-[230px] rotate-[7deg] overflow-hidden rounded-[30px] border-[6px] border-[#F2F2EE] bg-white shadow-[0_30px_80px_rgba(0,0,0,.7)]" style={{ aspectRatio: "9 / 19.5" }}>
                  <Image src={heroPhone.image!} alt={heroPhone.label} fill sizes="230px" className="object-cover object-top" />
                </div>
              )}
            </div>
            )}
          </div>
        </section>

        {/* ───────── TL;DR TICKET ───────── */}
        <section className="mt-10 md:mt-16 -rotate-1">
          <div data-ticket className="torn mx-[-2%] bg-[#D4FF3A] text-[#0A0A0A] px-[6%] py-6 md:py-7">
            <div className="mx-auto flex max-w-[1300px] flex-col gap-5 md:flex-row md:items-center">
              <p className="display shrink-0 text-4xl md:text-5xl md:pr-8 md:border-r-2 md:border-dashed md:border-black/50">TL;DR</p>
              <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-4 md:grid-cols-5">
                {tldr.map(([k, v]) => (
                  <div key={k} data-cell>
                    <dt className="mono text-[10px] font-bold opacity-70">{k}</dt>
                    <dd className="mt-1 text-sm md:text-[15px] font-bold leading-snug">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="hidden lg:flex h-8 items-end gap-[2px]" aria-hidden>
                {BARS.map((w, i) => <i key={i} data-bar className="block h-full bg-[#0A0A0A]" style={{ width: w }} />)}
              </div>
            </div>
          </div>
        </section>

        {/* ───────── OVERVIEW + ROLE ───────── */}
        <section className="px-5 md:px-8 pt-28 md:pt-36">
          <div className="mx-auto grid max-w-[1300px] grid-cols-1 gap-8 md:grid-cols-[220px_1fr] md:gap-12">
            <p className="mono lime">{n()} · Overview</p>
            <div>
              {story?.seeAlso && (
                <p data-fade className="mono mb-6 text-[var(--color-fg-muted)]">
                  {story.seeAlso.before}{" "}
                  <Link href={story.seeAlso.href} className="lime link-underline">{story.seeAlso.label} →</Link>
                </p>
              )}
              <p data-statement className="text-[clamp(1.8rem,4vw,3.4rem)] font-semibold leading-[1.15] tracking-[-0.02em]">
                <Highlight text={lead} word={story?.highlight} />
              </p>
              {restOverview.length > 0 && (
                <p data-fade className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-[var(--color-fg-muted)]">{restOverview.join(" ")}</p>
              )}
              {project.role && (
                <div data-fade className="mt-10 rounded-xl border border-white/10 bg-[#141414] p-6 md:p-8 border-l-4 border-l-[#D4FF3A]">
                  <p className="mono lime mb-3">My role</p>
                  <p className="lead text-lg md:text-2xl leading-snug">{project.role}</p>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ───────── PROBLEM ───────── */}
        {story && (
          <section className="px-5 md:px-8 pt-28 md:pt-36">
            <div className="mx-auto max-w-[1300px]">
              <SectionHead n={n()} label="The problem" title={story.problemTitle} note={story.problemNote} />
              <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-7">
                {story.issues.map((it, i) => (
                  <article key={it.who} data-issue className={`relative rounded-md border border-white/10 bg-[#141414] px-6 pb-7 pt-10 ${["md:-rotate-[1.5deg]", "md:rotate-1 md:mt-8", "md:-rotate-[0.6deg] md:mt-3"][i % 3]}`}>
                    <span data-tape aria-hidden className="absolute -top-3.5 left-1/2 h-7 w-28 -translate-x-1/2 -rotate-3 bg-[#D4FF3A]/90" />
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="display text-4xl">{it.who}</h3>
                      <span data-stamp className="display shrink-0 -rotate-6 border-2 border-[#D4FF3A] px-2.5 py-0.5 text-base text-[#D4FF3A]">Issue #0{i + 1}</span>
                    </div>
                    <p className="mt-4 text-base md:text-[17px] leading-relaxed text-[var(--color-fg)]/85">{it.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ───────── SOLUTION ───────── */}
        {story && (
          <section className="px-5 md:px-8 pt-28 md:pt-40">
            <div className="mx-auto max-w-[1300px]">
              <SectionHead n={n()} label="The solution" title={story.solutionTitle} />
              <div className={`mt-12 grid grid-cols-1 items-center gap-12 ${story.solutionImage ? (story.solutionImage.type === "phone" ? "lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-20" : "lg:grid-cols-[1.45fr_1fr]") : ""}`}>
                {story.solutionImage && (
                  <div data-sol-img className="relative mx-auto w-full">
                    {story.solutionImage.type === "phone" ? (
                      <div className="relative mx-auto w-[260px] lg:w-full max-w-[320px] -rotate-2 overflow-hidden rounded-[36px] border-[7px] border-[#F2F2EE] bg-white shadow-[0_30px_80px_rgba(0,0,0,.6)]" style={{ aspectRatio: "9 / 19.5" }}>
                        <Image src={story.solutionImage.src} alt={story.solutionImage.label ?? project.name} fill sizes="320px" className="object-cover object-top" />
                      </div>
                    ) : (
                      <div className="relative -rotate-1 overflow-hidden rounded-xl border border-white/10 bg-[#141414]">
                        <Image src={story.solutionImage.src} alt={story.solutionImage.label ?? project.name} width={1600} height={1000} sizes="(min-width:1024px) 60vw, 100vw" className="h-auto w-full" />
                      </div>
                    )}
                    {story.solutionImage.label && <span className="chip chip-solid absolute -top-3 left-4 -rotate-3">{story.solutionImage.label}</span>}
                  </div>
                )}
                <ol className={story.solutionImage ? "" : "grid grid-cols-1 md:grid-cols-3 gap-x-10"}>
                  {story.callouts.map((c, i) => (
                    <li key={c.title} data-callout className="flex items-start gap-4 border-b border-white/10 py-5 last:border-b-0">
                      <span data-num className="display grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#D4FF3A] text-xl text-[#0A0A0A]">{i + 1}</span>
                      <div>
                        <h3 className="display text-2xl md:text-[28px]">{c.title}</h3>
                        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--color-fg-muted)]">{c.body}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>
        )}

        {/* ───────── KEY DECISIONS ───────── */}
        {project.decisions && project.decisions.length > 0 && (
          <section className="px-5 md:px-8 pt-28 md:pt-36">
            <div className="mx-auto max-w-[1300px]">
              <SectionHead n={n()} label="Key decisions" title={["The calls", "we made."]} />
              <ol className="mt-12 border-t border-white/10">
                {project.decisions.map((d, i) => (
                  <li key={d.title} data-callout className="grid grid-cols-1 gap-3 border-b border-white/10 py-7 md:grid-cols-[90px_1fr] md:gap-8">
                    <span data-num className="display text-5xl text-[#D4FF3A]">0{i + 1}</span>
                    <p className="lead text-xl md:text-[28px] leading-snug">
                      {d.title} <span className="text-[var(--color-fg-muted)]">{d.why}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </section>
        )}

        {/* ───────── PROCESS ───────── */}
        {project.process.length > 0 && (
        <section className="px-5 md:px-8 pt-28 md:pt-40">
          <div className="mx-auto max-w-[1300px]">
            <SectionHead n={n()} label="Process" title={["How it got", "built."]} />
            <div data-track className="relative mt-14">
              <div className="absolute left-[8px] top-0 bottom-0 w-[3px] bg-white/10 lg:left-0 lg:right-0 lg:top-[8px] lg:bottom-auto lg:h-[3px] lg:w-auto">
                <div data-track-line className="h-full w-full origin-top lg:origin-left bg-[#D4FF3A]" />
              </div>
              <ol className="relative grid grid-cols-1 gap-8 lg:gap-5 lg:[grid-template-columns:repeat(var(--steps),minmax(0,1fr))]" style={{ ["--steps" as string]: String(project.process.length) }}>
                {project.process.map((step, i) => (
                  <li key={i} data-step className="relative pl-12 lg:pl-0">
                    <span data-node className={`absolute left-0 top-0 h-[19px] w-[19px] rounded-full border-[3px] border-[#D4FF3A] ${i === project.process.length - 1 ? "bg-[#D4FF3A]" : "bg-[#0A0A0A]"} lg:static lg:block`} />
                    <p className="display lime text-4xl lg:mt-5">{String(i + 1).padStart(2, "0")}</p>
                    <p className="mt-2 text-[15px] lg:text-sm leading-relaxed text-[var(--color-fg)]/85">{step}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
        )}

        {/* ───────── FLOW / RESEARCH ARTIFACTS ───────── */}
        {project.artifacts && project.artifacts.length > 0 && (
          <section className="px-5 md:px-8 pt-28 md:pt-36">
            <div className="mx-auto max-w-[1300px]">
              <SectionHead n={n()} label="Flow & research" title={["The thinking", "behind it."]} />
              <div data-fade className="mt-12"><ArtifactsBlock artifacts={project.artifacts} accent="#D4FF3A" /></div>
            </div>
          </section>
        )}

        {/* ───────── SCREENS ───────── */}
        {shots.length > 0 && (
          <section className="px-5 md:px-8 pt-28 md:pt-40">
            <div className="mx-auto max-w-[1300px]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHead n={n()} label="Screens" title={story?.screensTitle ?? ["The", "screens."]} />
                <p className="mono text-[var(--color-fg-subtle)]">{shots.length} key screens{more ? ` · ${more}+ more in the full file` : ""}</p>
              </div>
              {phones.length > 0 && (
                <div className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                  {phones.map((m, i) => (
                    <figure key={m.label} data-shot className={i % 2 ? "lg:mt-12" : ""}>
                      <div className="relative overflow-hidden rounded-[28px] border-[5px] border-[#2a2a2a] bg-white" style={{ aspectRatio: "9 / 19.5" }}>
                        <Image src={m.image!} alt={m.label} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover object-top" />
                      </div>
                      <figcaption className="mono mt-3 text-[10px] text-[var(--color-fg-subtle)]">{m.label}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {browsers.length > 0 && (
                <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
                  {browsers.map((m, i) => (
                    <figure key={m.label} data-shot className={`overflow-hidden rounded-xl border border-white/10 bg-[#141414] ${i === 0 ? "md:col-span-2" : ""}`}>
                      <div className="relative w-full" style={{ aspectRatio: m.aspect ?? "16 / 10" }}>
                        <Image src={m.image!} alt={m.label} fill sizes={i === 0 ? "(min-width:1300px) 1300px, 100vw" : "(min-width:768px) 50vw, 100vw"} className="object-cover object-top" />
                      </div>
                      <figcaption className="mono px-4 py-3 text-[10px] text-[var(--color-fg-subtle)]">{m.label}</figcaption>
                    </figure>
                  ))}
                </div>
              )}
              {project.slug === "fittra-clinic" && (
                <div data-fade className="mt-16">
                  <p className="mono lime mb-6">Responsive · desktop + mobile</p>
                  <ResponsivePairs
                    bg={project.hero.bg}
                    fg={project.hero.fg}
                    accent={project.hero.accent}
                    pairs={[
                      { label: "Signup", desktop: "/projects/fittra-clinic/signup.jpg", mobile: "/projects/fittra-clinic/signup-mobile.jpg" },
                      { label: "Profile", desktop: "/projects/fittra-clinic/profile.jpg", mobile: "/projects/fittra-clinic/profile-mobile.jpg" },
                      { label: "Calendar", desktop: "/projects/fittra-clinic/calendar.jpg", mobile: "/projects/fittra-clinic/calendar-mobile.jpg" },
                    ]}
                  />
                </div>
              )}
            </div>
          </section>
        )}

        {/* ───────── OUTCOME WALL ───────── */}
        {(project.outcomes.length > 0 || project.outcomeNote || project.liveLinks || project.links) && (
        <section className="torn-top mt-28 md:mt-40 bg-[#D4FF3A] px-5 md:px-8 pt-16 pb-14 md:pt-20 md:pb-16 text-[#0A0A0A]">
          <div className="mx-auto max-w-[1300px]">
            <div className="flex items-end justify-between gap-4">
              <p className="display text-3xl md:text-4xl">{n()} · The outcome</p>
              <p className="font-[family-name:var(--font-hand)] text-xl md:text-2xl -rotate-3">
                {project.status === "live" ? "shipped & live ↘" : "delivered ↘"}
              </p>
            </div>
            <ol className="mt-6 border-t-2 border-black/85">
              {project.outcomes.map((o, i) => (
                <li key={o} data-outcome className="flex items-baseline gap-5 md:gap-8 overflow-hidden border-b-2 border-black/85 py-3 md:py-4">
                  <span className="font-[family-name:var(--font-mono)] text-xs md:text-sm font-bold">0{i + 1}</span>
                  <span data-outcome-text className="display block text-[clamp(2.2rem,7vw,5.6rem)] leading-[0.95]">{o}</span>
                </li>
              ))}
            </ol>
            {project.outcomeNote && (
              <p className="mt-6 max-w-3xl text-base md:text-lg font-semibold leading-snug">{project.outcomeNote}</p>
            )}
            {[...(project.liveLinks ?? []), ...(project.links ?? [])].length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {[...(project.liveLinks ?? []), ...(project.links ?? [])].map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn btn-ink">
                    <ExternalLink className="size-4" /> {l.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
        )}

        {/* ───────── NEXT PROJECT ───────── */}
        <Link href={`/projects/${next.slug}`} data-next data-cursor-label="Next" className="group relative block h-[380px] md:h-[460px] overflow-hidden">
          {next.hero.image && (
            <Image data-next-img src={next.hero.image} alt="" fill sizes="100vw" className="object-cover grayscale brightness-[.35] transition duration-700 group-hover:grayscale-0 group-hover:brightness-50" />
          )}
          <div className="absolute inset-0 flex flex-col justify-center px-5 md:px-14">
            <p className="mono lime">Next case study →</p>
            <p data-next-title className="display distress mt-3 text-[clamp(3.4rem,11vw,10.5rem)]">
              {shortName(next.name)}<span className="lime">.</span>
            </p>
            <p className="hand mt-2 max-w-2xl text-xl md:text-2xl -rotate-2 !text-[var(--color-fg)]">{next.tagline}</p>
          </div>
          <span className="absolute right-6 md:right-16 bottom-8 md:bottom-auto md:top-1/2 md:-translate-y-1/2 grid h-20 w-20 md:h-36 md:w-36 place-items-center rounded-full bg-[#D4FF3A] text-[#0A0A0A] transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">
            <ArrowUpRight className="size-8 md:size-14" />
          </span>
        </Link>
      </main>
      <Footer />
    </>
  );
}
