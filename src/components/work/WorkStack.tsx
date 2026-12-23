import Link from "next/link";
import type { Project } from "@/lib/content";
import { Arrow } from "../Arrow";
import { ProjectArt } from "./Devices";

const host = (url?: string) => url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const pad = (n: number) => String(n).padStart(2, "0");

/** Pulsing "Live" link to the client's site. */
export function LiveLink({ url, className = "" }: { url?: string; className?: string }) {
  if (!url) return null;
  return (
    <a className={"live " + className} href={url} target="_blank" rel="noopener">
      <span className="live-dot" aria-hidden="true" />Live <span className="live-host">{host(url)}</span> <span aria-hidden="true">↗</span>
    </a>
  );
}

export function Facts({ facts }: { facts: Project["facts"] }) {
  return (
    <dl className="facts-row">
      {facts.map((f) => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
    </dl>
  );
}

/**
 * Projects as full-colour cards that pin and stack as you scroll (desktop), each with the live site
 * in a browser and phone. Used on the homepage and the Work page.
 */
export function WorkStack({ list, headingLevel = 3 }: { list: Project[]; headingLevel?: 2 | 3 }) {
  const H = (headingLevel === 2 ? "h2" : "h3") as "h2" | "h3";
  return (
    <ol className="stack">
      {list.map((p, i) => (
        <li key={p.slug} className="stack-item" style={{ ["--n" as string]: i }}>
          <article className={"stack-card tone-" + p.tone} aria-labelledby={`sc-${p.slug}`}>
            <div className="sc-copy">
              <p className="sc-count"><span>{pad(i + 1)}</span> / {pad(list.length)}</p>
              <ul className="sc-tags">{p.tags.slice(0, 3).map((t) => <li key={t}>{t}</li>)}</ul>
              <H id={`sc-${p.slug}`} className="sc-name">{p.name}</H>
              <p className="sc-line">{p.line}</p>
              <p className="sc-sum">{p.summary}</p>
              <Facts facts={p.facts} />
              <div className="sc-actions">
                <Link className="btn sc-btn" href={`/work/${p.slug}`}>View project <Arrow /></Link>
                <LiveLink url={p.url} />
              </div>
            </div>
            <div className="sc-art"><ProjectArt p={p} /></div>
          </article>
        </li>
      ))}
    </ol>
  );
}
