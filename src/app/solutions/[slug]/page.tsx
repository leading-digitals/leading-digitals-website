import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { solutions } from "@/lib/site";
import { servicePages } from "@/lib/pages";
import { CtaBand, PageHero } from "@/components/PageParts";

export function generateStaticParams() {
  return solutions.map((s) => ({ slug: s.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  const p = servicePages[slug];
  if (!s || !p) return {};
  return { title: s.title, description: p.intro, alternates: { canonical: `/solutions/${slug}` } };
}

export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = solutions.find((x) => x.slug === slug);
  const p = servicePages[slug];
  if (!s || !p) notFound();
  const others = solutions.filter((x) => x.slug !== slug);

  return (
    <>
      <PageHero eyebrow={s.title} title={p.headline} intro={p.intro} />

      <section className="section plain" style={{ ["--c" as string]: s.colour }}>
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">The problem</p><h2>What we usually see</h2></div>
          <div className="split-body big-text">
            {p.problem.map((t) => <p key={t}>{t}</p>)}
            <p className="why"><strong>Why it matters.</strong> {p.why}</p>
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">Our approach</p><h2>How we do it</h2></div>
          <ol className="steps">
            {p.approach.map((a, i) => (
              <li key={a.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div><h3>{a.title}</h3><p>{a.text}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section plain" style={{ ["--c" as string]: s.colour }}>
        <div className="wrap two-lists">
          <div>
            <p className="eyebrow">What we deliver</p>
            <ul className="ticks">{p.services.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div>
            <p className="eyebrow">Where it applies</p>
            <ul className="ticks soft">{p.applications.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>
        {p.note && (
          <div className="wrap"><p className="proof-note">{p.note} <Link className="text-link" href="/orgaviahr">About OrgaviaHR <span aria-hidden="true">→</span></Link></p></div>
        )}
      </section>

      <section className="section tinted">
        <div className="wrap">
          <p className="eyebrow">Other solutions</p>
          <ul className="other-sols">
            {others.map((o) => (
              <li key={o.slug} style={{ ["--c" as string]: o.colour }}>
                <Link href={`/solutions/${o.slug}`}><span className="sw" aria-hidden="true" />{o.title} <span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={p.cta} quoteQuery={slug} />
    </>
  );
}
