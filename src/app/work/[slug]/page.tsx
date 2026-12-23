import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/PageParts";
import { ProjectVisual } from "@/components/ProjectVisual";

const showPending = process.env.NEXT_PUBLIC_SHOW_PENDING === "1";
const visible = () => projects.filter((p) => p.approved || showPending);

export function generateStaticParams() {
  return visible().map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = visible().find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.name, description: p.summary, alternates: { canonical: `/work/${slug}` }, robots: p.approved ? undefined : { index: false } };
}

/** Case study. Confirmed facts only; results, screenshots and quotes are added once the client supplies and approves them. */
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = visible().find((x) => x.slug === slug);
  if (!p) notFound();
  const others = visible().filter((x) => x.slug !== slug);
  return (
    <>
      <PageHero eyebrow={"Work · " + p.name} title={p.line} intro={p.summary}>
        {!p.approved && <p className="status-pill draft">Draft · awaiting approval</p>}
      </PageHero>
      {p.image && (
        <section className="project-shot">
          <div className="wrap"><ProjectVisual p={p} sizes="(max-width: 1240px) 100vw, 1200px" alt={`The ${p.name} website homepage`} priority /></div>
        </section>
      )}
      <section className="section plain">
        <div className="wrap split">
          <div className="split-head">
            <p className="eyebrow">Project snapshot</p>
            <h2>{p.name}</h2>
            <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <dl className="facts">
            <div><dt>What it is</dt><dd>{p.what}</dd></div>
            <div><dt>Our role</dt><dd>{p.role}</dd></div>
            <div><dt>What it covers</dt><dd>{p.covers}</dd></div>
            {p.url && <div><dt>Live</dt><dd><a className="text-link" href={p.url} rel="noopener" target="_blank">{p.url.replace(/^https:\/\/(www\.)?/, "")} <span aria-hidden="true">↗</span></a></dd></div>}
          </dl>
        </div>
      </section>
      {others.length > 0 && (
        <section className="section tinted">
          <div className="wrap">
            <p className="eyebrow">More work</p>
            <ul className="other-sols">
              {others.map((o) => <li key={o.slug}><a href={`/work/${o.slug}`}>{o.name} <span aria-hidden="true">→</span></a></li>)}
            </ul>
          </div>
        </section>
      )}
      <CtaBand title="Have a similar project?" />
    </>
  );
}
