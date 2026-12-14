// "Teams I've designed with" — one quiet row under the hero.
// TODO: swap the text names for logo files when they are available
// (add them under /public/logos and render <Image> instead of text).
const teams = [
  "Roma MPH",
  "MTN",
  "Brandi",
  "Magdi Yacoub Heart Foundation",
  "Sectors",
];

export default function LogoStrip() {
  return (
    <section
      aria-label="Teams I've designed with"
      className="border-t border-[var(--color-border)] px-5 md:px-8 py-8 md:py-10"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 md:flex-row md:items-center md:gap-10">
        <p className="mono shrink-0 text-[var(--color-fg-subtle)]">
          Teams I&rsquo;ve designed with
        </p>
        <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {teams.map((t) => (
            <li
              key={t}
              className="mono text-sm md:text-base uppercase tracking-[0.14em] text-[var(--color-fg-muted)]"
            >
              {t}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
