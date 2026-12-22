// Homepage text, edited in the dashboard (/admin → Homepage).
import home from "@/content/home.json";
import experience from "@/content/experience.json";

export type Featured = { project: string; sector: string; title: string; oneLiner: string; facts: string[] };
export type ExperienceStop = { when: string; where: string; role: string; result: string };

type Home = {
  hero: {
    status: string;
    headline: string;
    marker: string;
    intro: string;
    photoNote: string;
    badges: string[];
    ticket: {
      label: string; prefix: string; number: number; suffix: string; caption: string;
      stat1Value: string; stat1Label: string; stat2Value: string; stat2Label: string; footnote: string;
    };
  };
  featured: Featured[];
  about: { title: string; text: string; stickers: { big: string; small?: string }[] };
};

export const HOME = home as unknown as Home;
export const FEATURED: Featured[] = (HOME.featured ?? []).filter((f) => f?.project);
export const EXPERIENCE: ExperienceStop[] = ((experience as { items?: ExperienceStop[] }).items ?? []).filter((x) => x?.where);
