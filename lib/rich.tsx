import { Fragment, type ReactNode } from "react";

// Small formatting for text edited in the dashboard:
//   *words*    → lime
//   **words**  → bold
//   _words_    → handwritten
//   new line   → line break
export function rich(text: string | undefined, opts: { limeBold?: boolean } = {}): ReactNode {
  if (!text) return null;
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|_[^_]+_|\n)/g);
  return parts.map((t, i) => {
    if (!t) return null;
    if (t === "\n") return <br key={i} />;
    if (t.startsWith("**") && t.endsWith("**") && t.length > 4)
      return <b key={i} className="text-[var(--color-fg)] font-semibold">{t.slice(2, -2)}</b>;
    if (t.startsWith("*") && t.endsWith("*") && t.length > 2)
      return opts.limeBold ? <b key={i} className="lime">{t.slice(1, -1)}</b> : <span key={i} className="lime">{t.slice(1, -1)}</span>;
    if (t.startsWith("_") && t.endsWith("_") && t.length > 2)
      return <span key={i} className="hand text-xl md:text-2xl">{t.slice(1, -1)}</span>;
    return <Fragment key={i}>{t}</Fragment>;
  });
}
