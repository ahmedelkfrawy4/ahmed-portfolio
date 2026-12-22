// Collects the project files edited in the dashboard (content/projects/*.json)
// into one file the site can import. Runs before every build.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const dir = "content/projects";
const projects = readdirSync(dir)
  .filter((f) => f.endsWith(".json"))
  .map((f) => {
    const p = JSON.parse(readFileSync(join(dir, f), "utf8"));
    return { ...p, slug: (p.slug || f.replace(/\.json$/, "")).trim() };
  })
  .filter((p) => !p.hidden)
  .sort((a, b) => (Number(a.n) || 999) - (Number(b.n) || 999) || a.slug.localeCompare(b.slug));

mkdirSync("lib/generated", { recursive: true });
writeFileSync("lib/generated/projects.json", JSON.stringify(projects, null, 2) + "\n");
console.log(`content: ${projects.length} projects`);
