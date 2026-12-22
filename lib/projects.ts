// Status labels shown on cards and case-study pages:
//   live       → a public product people can use today
//   case-study → shipped or delivered work shown as a case study, no public link
//   internal   → shipped inside a company, not public
export type ProjectStatus = "live" | "case-study" | "internal";

export const statusLabel: Record<ProjectStatus, string> = {
  live: "Live",
  "case-study": "Case study",
  internal: "Internal",
};

export type KeyDecision = { title: string; why: string };

export type ProjectLink = { label: string; href: string };

export type ProjectMockup = {
  label: string;
  type: "phone" | "browser";
  image?: string;
  aspect?: string;
  moreCount?: number;
};

export type ProjectArtifact = {
  label: string;
  caption?: string;
  image: string;
  aspect?: string;
};

export type Project = {
  slug: string;
  n: string;
  name: string;
  client: string;
  sector: string;
  year: string;
  status: ProjectStatus;
  services: string[];
  tagline: string;
  overview: string;
  problem: string;
  solution: string;
  process: string[];
  outcomes: string[];
  liveLinks?: ProjectLink[];
  hero: { bg: string; fg: string; accent: string; image?: string; imageAspect?: string };
  mockups: ProjectMockup[];
  artifacts?: ProjectArtifact[];
  /** Short role title for the TL;DR box, e.g. "Lead UX/UI designer". */
  roleTitle?: string;
  /** What Ahmed personally owned on this project. */
  role?: string;
  /** e.g. "1 designer, 1 PM, 3 developers". Hidden until filled in. */
  team?: string;
  /** e.g. "Web + mobile". */
  platforms?: string;
  /** 2–3 trade-offs: "We chose X over Y" (title) "because Z." (why). */
  decisions?: KeyDecision[];
  /** External references that are not a live product (e.g. a Behance case study). */
  links?: ProjectLink[];
  /** Extra line shown under the outcome list. */
  outcomeNote?: string;
};

// Projects are edited in the dashboard (/admin) and stored in content/projects/*.json.
// scripts/build-content.mjs collects them (sorted by number, hidden ones removed) before each build.
import raw from "./generated/projects.json";

type RawProject = Partial<Project> & { slug: string; hidden?: boolean; story?: unknown };

const clean = <T,>(v: T | null | undefined | "") => (v === null || v === "" ? undefined : (v as T | undefined));

export const projects: Project[] = (raw as unknown as RawProject[]).map((r, i) => {
  const { hidden: _hidden, story: _story, ...p } = r;
  return {
    ...p,
    slug: p.slug,
    n: String(p.n || i + 1).padStart(2, "0"),
    name: p.name ?? p.slug,
    client: p.client ?? "",
    sector: p.sector ?? "",
    year: p.year ?? "",
    status: (p.status ?? "case-study") as ProjectStatus,
    services: p.services ?? [],
    tagline: p.tagline ?? "",
    overview: p.overview ?? "",
    problem: p.problem ?? "",
    solution: p.solution ?? "",
    process: p.process ?? [],
    outcomes: p.outcomes ?? [],
    hero: {
      bg: p.hero?.bg || "#141414",
      fg: p.hero?.fg || "#F2F2EE",
      accent: p.hero?.accent || "#D4FF3A",
      image: clean(p.hero?.image),
      imageAspect: clean(p.hero?.imageAspect),
    },
    mockups: (p.mockups ?? []).map((m) => ({ ...m, type: m.type ?? "browser", image: clean(m.image), aspect: clean(m.aspect) })),
    artifacts: p.artifacts?.length ? p.artifacts : undefined,
    liveLinks: p.liveLinks?.length ? p.liveLinks : undefined,
    links: p.links?.length ? p.links : undefined,
    decisions: p.decisions?.length ? p.decisions : undefined,
    roleTitle: clean(p.roleTitle),
    role: clean(p.role),
    team: clean(p.team),
    platforms: clean(p.platforms),
    outcomeNote: clean(p.outcomeNote),
  };
});

/** Story copy per project (same files), keyed by slug. */
export const rawStories: Record<string, unknown> = Object.fromEntries(
  (raw as unknown as RawProject[]).filter((r) => r.story).map((r) => [r.slug, r.story]),
);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
