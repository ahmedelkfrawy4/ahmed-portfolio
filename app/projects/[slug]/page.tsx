import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, ExternalLink } from "lucide-react";
import { projects, getProject, statusLabel } from "@/lib/projects";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { PhoneMock, BrowserMock } from "@/components/Mockups";
import CaseMotifs from "@/components/CaseMotifs";
import ProcessTimeline from "@/components/ProcessTimeline";
import SolutionGrid from "@/components/SolutionGrid";
import OverviewBlock from "@/components/OverviewBlock";
import ProblemList from "@/components/ProblemList";
import OutcomeBlock from "@/components/OutcomeBlock";
import ResponsivePairs from "@/components/ResponsivePairs";
import ArtifactsBlock from "@/components/ArtifactsBlock";
import JsonLd from "@/components/JsonLd";
import SplitReveal from "@/components/anim/SplitReveal";
import Reveal from "@/components/anim/Reveal";
import CaseHero from "@/components/anim/CaseHero";
import ScrollProgress from "@/components/anim/ScrollProgress";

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

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  // Prev/Next cycles only through finished, grid-visible case studies —
  // never routes a visitor into an unfinished placeholder page.
  const hidden = new Set(["magdi-yacoub", "injaz"]);
  const visible = projects.filter((p) => !hidden.has(p.slug));
  const vIdx = visible.findIndex((p) => p.slug === slug);
  const baseIdx = vIdx === -1 ? 0 : vIdx;
  const prev = visible[(baseIdx - 1 + visible.length) % visible.length];
  const next = visible[(baseIdx + 1) % visible.length];

  const projectUrl = `${SITE}/projects/${project.slug}`;
  const creativeWorkLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.name,
    headline: project.tagline,
    description: project.overview,
    url: projectUrl,
    ...(project.hero.image
      ? { image: `${SITE}${project.hero.image}` }
      : {}),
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
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: `${SITE}/#projects`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.name,
        item: projectUrl,
      },
    ],
  };

  const overviewLines = splitToSentences(project.overview);
  const problemPoints = splitToSentences(project.problem);
  const solutionPoints = splitToSentences(project.solution);
  const phoneMockups = project.mockups.filter((m) => m.type === "phone");
  const browserMockups = project.mockups.filter((m) => m.type === "browser");
  const splitScreens = project.slug === "baba-guide";
  const gridScreens =
    project.slug === "fittra-clinic" || project.slug === "bayt-alonoutha";
  const responsivePairs = project.slug === "fittra-clinic";

  return (
    <>
      <JsonLd data={creativeWorkLd} />
      <JsonLd data={breadcrumbLd} />
      <Nav />
      <main id="main-content" className="case-main relative">
        {project.slug === "baba-guide" && <CaseMotifs />}
        <ScrollProgress />
        {/* Back link */}
        <div className="px-5 md:px-8 pt-28 md:pt-32">
          <div className="mx-auto max-w-[1200px]">
            <Link href="/#projects" className="mono inline-flex items-center gap-2 text-[var(--color-fg-subtle)] hover:text-[#D4FF3A] transition-colors">
              <ArrowLeft className="size-3.5" />
              Back to all projects
              <span className="ml-3 lime">Case study {String(projects.indexOf(project) + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
            </Link>
          </div>
        </div>

        {/* Header */}
        <header className="px-5 md:px-8 pt-8 pb-10">
          <div className="mx-auto max-w-[1200px]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="chip">{project.sector}</span>
              <span className={`chip ${project.status === "live" ? "chip-solid" : "chip-muted"}`}>
                {project.status === "live" ? "● " : ""}{statusLabel[project.status]}
              </span>
            </div>
            <SplitReveal as="h1" mode="intro" stagger={0.02} className="display distress mt-5 text-[clamp(3.4rem,10vw,9.5rem)]">
              {project.name}<span className="lime">.</span>
            </SplitReveal>
            <SplitReveal as="p" mode="intro" type="lines" delay={0.4} className="hand mt-4 max-w-4xl text-2xl md:text-3xl -rotate-1 !text-[var(--color-fg)]">
              {project.tagline}
            </SplitReveal>

            {/* TL;DR bar */}
            <Reveal stagger={0.06} className="mt-10 grid grid-cols-2 md:grid-cols-5 overflow-hidden rounded-xl border border-white/10">
              {[
                project.roleTitle && ["My role", project.roleTitle],
                project.team && ["Team", project.team],
                ["Timeline", project.year],
                project.platforms && ["Platforms", project.platforms],
                ["Status", statusLabel[project.status]],
                ["Client", project.client],
              ]
                .filter(Boolean)
                .slice(0, 5)
                .map((cell) => {
                  const [label, value] = cell as string[];
                  return (
                    <div key={label} className="border-white/10 p-4 md:p-5 [&:not(:first-child)]:border-l max-md:[&:nth-child(odd)]:border-l-0 max-md:border-t max-md:[&:nth-child(-n+2)]:border-t-0">
                      <p className="mono text-[10px] text-[var(--color-fg-subtle)]">{label}</p>
                      <p className={`mt-1.5 text-sm md:text-[15px] font-medium leading-snug ${label === "Status" && project.status === "live" ? "lime" : ""}`}>{value}</p>
                    </div>
                  );
                })}
            </Reveal>
          </div>
        </header>

        {/* Hero visual */}
        <section className="px-5 md:px-8 pb-6">
          <div className="mx-auto max-w-[1200px]">
            <CaseHero>
              {project.hero.image ? (
                <div className="relative w-full overflow-hidden rounded-2xl border border-white/10" style={{ aspectRatio: project.hero.imageAspect ?? "16 / 10" }}>
                  <Image data-parallax src={project.hero.image} alt={`${project.name} hero`} fill priority sizes="(min-width: 1200px) 1200px, 100vw" className="object-cover" />
                </div>
              ) : (
                <div className="rounded-2xl p-6 md:p-10" style={{ backgroundColor: project.hero.bg }}>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 max-w-3xl mx-auto">
                    {project.mockups.slice(0, 3).map((m, i) =>
                      m.type === "browser" ? (
                        <div key={m.label} className={i === 0 ? "col-span-2" : "col-span-2 md:col-span-1"}>
                          <BrowserMock bg={project.hero.bg} fg={project.hero.fg} accent={project.hero.accent} />
                        </div>
                      ) : (
                        <PhoneMock key={m.label} bg={project.hero.bg} fg={project.hero.fg} accent={project.hero.accent} />
                      ),
                    )}
                  </div>
                </div>
              )}
            </CaseHero>
          </div>
        </section>

        {/* My role — what Ahmed personally owned */}
        {project.role && (
          <CaseSection label="My role">
            <p className="lead text-xl md:text-[26px] leading-[1.4]">
              {project.role}
            </p>
            {project.team && (
              <p className="mt-4 text-[var(--color-fg-muted)]">
                Team: {project.team}
              </p>
            )}
          </CaseSection>
        )}

        {/* Overview — sidebar label + sentence-per-line body */}
        <CaseSection label="Overview">
          <OverviewBlock lines={overviewLines} accent={project.hero.accent} />
        </CaseSection>

        {/* Problem */}
        <CaseSection label="Problem">
          <ProblemList items={problemPoints} accent={project.hero.accent} />
        </CaseSection>

        {/* Solution */}
        <CaseSection label="Solution">
          <SolutionGrid items={solutionPoints} accent={project.hero.accent} />
        </CaseSection>

        {/* Process */}
        <CaseSection label="Process">
          <ProcessTimeline
            steps={project.process}
            accent={project.hero.accent}
          />
        </CaseSection>

        {/* Flow & Artifacts */}
        {project.artifacts && project.artifacts.length > 0 && (
          <CaseSection label="Flow">
            <ArtifactsBlock
              artifacts={project.artifacts}
              accent={project.hero.accent}
            />
          </CaseSection>
        )}

        {/* Screens — split into Mobile + Admin for baba-guide, single Screens block otherwise */}
        {splitScreens ? (
          <>
            {phoneMockups.length > 0 && (
              <CaseSection label="Mobile">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
                  {phoneMockups.map((m) => (
                    <PhoneMock
                      key={m.label}
                      bg={project.hero.bg}
                      fg={project.hero.fg}
                      accent={project.hero.accent}
                      label={m.label}
                      image={m.image}
                      moreCount={m.moreCount}
                      themed
                    />
                  ))}
                </div>
              </CaseSection>
            )}
            {browserMockups.length > 0 && (
              <CaseSection label="Admin">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-7">
                  {browserMockups.map((m) => (
                    <BrowserMock
                      key={m.label}
                      bg={project.hero.bg}
                      fg={project.hero.fg}
                      accent={project.hero.accent}
                      label={m.label}
                      image={m.image}
                      aspect={m.aspect}
                      moreCount={m.moreCount}
                      themed
                    />
                  ))}
                </div>
              </CaseSection>
            )}
          </>
        ) : gridScreens ? (
          <>
            <CaseSection label="Screens">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
                {project.mockups.map((m, i) => (
                  <div
                    key={m.label}
                    className={
                      i === project.mockups.length - 1 ? "md:col-span-2" : ""
                    }
                  >
                    <BrowserMock
                      bg={project.hero.bg}
                      fg={project.hero.fg}
                      accent={project.hero.accent}
                      label={m.label}
                      image={m.image}
                      aspect={m.aspect}
                      moreCount={m.moreCount}
                      themed
                    />
                  </div>
                ))}
              </div>
            </CaseSection>
            {responsivePairs && (
              <CaseSection label="Responsive">
                <ResponsivePairs
                  bg={project.hero.bg}
                  fg={project.hero.fg}
                  accent={project.hero.accent}
                  pairs={[
                    {
                      label: "Signup",
                      desktop: "/projects/fittra-clinic/signup.jpg",
                      mobile: "/projects/fittra-clinic/signup-mobile.jpg",
                    },
                    {
                      label: "Profile",
                      desktop: "/projects/fittra-clinic/profile.jpg",
                      mobile: "/projects/fittra-clinic/profile-mobile.jpg",
                    },
                    {
                      label: "Calendar",
                      desktop: "/projects/fittra-clinic/calendar.jpg",
                      mobile: "/projects/fittra-clinic/calendar-mobile.jpg",
                    },
                  ]}
                />
              </CaseSection>
            )}
          </>
        ) : (
          <CaseSection label="Screens">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 md:gap-7">
              {project.mockups.map((m) =>
                m.type === "browser" ? (
                  <div key={m.label} className="col-span-2 md:col-span-3">
                    <BrowserMock
                      bg={project.hero.bg}
                      fg={project.hero.fg}
                      accent={project.hero.accent}
                      label={m.label}
                      image={m.image}
                      aspect={m.aspect}
                      moreCount={m.moreCount}
                      themed
                    />
                  </div>
                ) : (
                  <PhoneMock
                    key={m.label}
                    bg={project.hero.bg}
                    fg={project.hero.fg}
                    accent={project.hero.accent}
                    label={m.label}
                    image={m.image}
                    moreCount={m.moreCount}
                    themed
                  />
                ),
              )}
            </div>
            {!project.mockups.some((m) => m.image) && (
              <p className="mono text-[var(--color-fg-subtle)] mt-6 text-sm">
                — placeholder mockups · final screenshots will replace these
              </p>
            )}
          </CaseSection>
        )}

        {/* Key decisions — trade-offs and why */}
        {project.decisions && project.decisions.length > 0 && (
          <CaseSection label="Key decisions">
            <ol className="space-y-6">
              {project.decisions.map((d, i) => (
                <li
                  key={d.title}
                  className="border-b border-[var(--color-border)] pb-6 last:border-b-0"
                >
                  <p className="mono text-[var(--color-fg-subtle)] mb-2 text-sm">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <p className="lead text-xl md:text-[24px] leading-[1.3] mb-2">
                    {d.title}
                  </p>
                  <p className="text-[var(--color-fg-muted)] leading-relaxed">
                    {d.why}
                  </p>
                </li>
              ))}
            </ol>
          </CaseSection>
        )}

        {/* Outcome */}
        <CaseSection label="Outcome">
          <OutcomeBlock
            outcomes={project.outcomes}
            liveLinks={project.liveLinks}
            accent={project.hero.accent}
          />
        </CaseSection>

        {/* Prev / Next */}
        <section className="px-5 md:px-8 py-16 md:py-20 border-t border-white/10">
          <Reveal className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-2 gap-5">
            <Link href={`/projects/${prev.slug}`} data-cursor-label="Prev" className="group block rounded-xl border border-white/10 p-6 md:p-8 transition-colors hover:border-[#D4FF3A]">
              <p className="mono text-[var(--color-fg-subtle)] flex items-center gap-2"><ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" />Previous</p>
              <p className="display mt-3 text-3xl md:text-5xl">{prev.name}</p>
            </Link>
            <Link href={`/projects/${next.slug}`} data-cursor-label="Next" className="group block rounded-xl bg-[#D4FF3A] p-6 md:p-8 text-[#0A0A0A] md:text-right">
              <p className="mono font-bold flex items-center gap-2 md:justify-end">Next case study<ArrowUpRight className="size-3.5 transition-transform group-hover:rotate-45" /></p>
              <p className="display mt-3 text-3xl md:text-5xl">{next.name}</p>
            </Link>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}



function CaseSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="case-sec px-5 md:px-8 py-14 md:py-20 border-t border-white/10">
      <div className="mx-auto max-w-[1200px] grid grid-cols-1 md:grid-cols-[220px_1fr] gap-6 md:gap-14">
        <div>
          <div className="md:sticky md:top-28">
            <p className="case-num mono lime mb-2" />
            <SplitReveal as="p" className="display text-3xl md:text-[34px]">{label}</SplitReveal>
          </div>
        </div>
        <Reveal y={50}>{children}</Reveal>
      </div>
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-5">
      {items.map((item, i) => (
        <li
          key={i}
          className="flex gap-4 border-b border-[var(--color-border)] pb-5 last:border-b-0"
        >
          <span className="mono text-[var(--color-fg-subtle)] shrink-0 mt-2 text-sm">
            0{i + 1}
          </span>
          <span className="lead text-xl md:text-[24px] leading-[1.4]">
            {item}
          </span>
        </li>
      ))}
    </ul>
  );
}
