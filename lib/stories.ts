// Story copy for the case-study pages: section headlines, the people/issues
// behind each problem, and numbered solution callouts. Every line is drawn
// from the project's own overview, problem and solution text in projects.ts.

export type Story = {
  /** Words in the first overview sentence to underline in lime. */
  highlight?: string;
  /** One line above the overview that points to a related project. */
  seeAlso?: { before: string; label: string; href: string };
  problemTitle: [string, string];
  problemNote?: string;
  issues: { who: string; text: string }[];
  solutionTitle: [string, string];
  callouts: { title: string; body: string }[];
  /** Screen shown next to the callouts. */
  solutionImage?: { src: string; type: "phone" | "browser"; label?: string };
  screensTitle: [string, string];
};

import { rawStories } from "./projects";

type Pair = [string, string];
const pair = (v: unknown, fallback: Pair): Pair => {
  const a = Array.isArray(v) ? v.filter((x) => typeof x === "string" && x.trim()) : [];
  return a.length >= 2 ? [a[0], a[1]] : a.length === 1 ? [a[0], ""] : fallback;
};

// A story shows the Problem and Solution sections, so it needs at least one issue or callout.
export const stories: Record<string, Story> = Object.fromEntries(
  Object.entries(rawStories).flatMap(([slug, v]) => {
    const s = (v ?? {}) as Partial<Story> & Record<string, unknown>;
    const issues = (s.issues ?? []).filter((x) => x?.text);
    const callouts = (s.callouts ?? []).filter((x) => x?.title);
    if (!issues.length && !callouts.length && !s.highlight && !s.seeAlso?.label) return [];
    const img = s.solutionImage?.src ? s.solutionImage : undefined;
    const story: Story = {
      highlight: s.highlight || undefined,
      seeAlso: s.seeAlso?.label && s.seeAlso?.href ? s.seeAlso : undefined,
      problemTitle: pair(s.problemTitle, ["The", "problem."]),
      problemNote: s.problemNote || undefined,
      issues,
      solutionTitle: pair(s.solutionTitle, ["The", "solution."]),
      callouts,
      solutionImage: img ? { src: img.src, type: img.type ?? "browser", label: img.label || undefined } : undefined,
      screensTitle: pair(s.screensTitle, ["The", "screens."]),
    };
    return [[slug, story]];
  }),
);
