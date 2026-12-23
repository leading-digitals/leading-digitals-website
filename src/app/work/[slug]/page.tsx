import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { quoteHref } from "@/lib/site";
import { Arrow } from "@/components/Arrow";
import { CtaBand } from "@/components/PageParts";
import { RevealObserver } from "@/components/Reveal";
import { ProjectArt } from "@/components/work/Devices";
import { Facts, LiveLink } from "@/components/work/WorkStack";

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

/**
 * Case study. Confirmed facts and what is visible on the live product only. Challenge and impact
 * sections are added once the company supplies real information for them.
 */
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const list = visible();
  const idx = list.findIndex((x) => x.slug === slug);
  if (idx < 0) notFound();
  const p = list[idx];
  const next = list[(idx + 1) % list.length];

  return (
    <>
      <section className={"cs-hero tone-" + p.tone}>
        <div className="wrap cs-hero-in">
          <div className="cs-hero-copy">
            <p className="cs-crumb"><Link href="/work">Work</Link> <span aria-hidden="true">/</span> {String(idx + 1).padStart(2, "0")}</p>
            <h1>{p.name}</h1>
            <p className="cs-line">{p.line}</p>
            <ul className="sc-tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
            <div className="sc-actions">
              {p.url && <a className="btn sc-btn" href={p.url} target="_blank" rel="noopener">Visit live site <Arrow /></a>}
              <Link className="btn cs-btn-line" href={quoteHref}>Start a similar project</Link>
            </div>
          </div>
          <div className="cs-hero-art"><ProjectArt p={p} priority label={`${p.name}, as it is live today`} /></div>
        </div>
      </section>

      <section className="section plain cs-overview">
        <div className="wrap cs-ov-grid">
          <div data-reveal>
            <h2>Overview</h2>
            <p className="cs-lead">{p.summary}</p>
            <Facts facts={p.facts} />
          </div>
          <dl className="cs-details" data-reveal>
            {p.details.map((d) => <div key={d.label}><dt>{d.label}</dt><dd>{d.value}</dd></div>)}
            {p.url && <div><dt>Website</dt><dd><LiveLink url={p.url} className="on-light" /></dd></div>}
          </dl>
        </div>
      </section>

      <section className="section tinted cs-story">
        <div className="wrap cs-story-grid">
          <article data-reveal><p className="cs-num">01</p><h2>The product</h2><p>{p.what}</p></article>
          <article data-reveal><p className="cs-num">02</p><h2>Our role</h2><p>{p.role}</p></article>
          <article data-reveal><p className="cs-num">03</p><h2>What we built</h2><p>{p.covers}</p></article>
        </div>
      </section>

      {p.features && p.features.length > 0 && (
        <section className="section plain cs-inside" aria-labelledby="inside-title">
          <div className="wrap">
            <div className="section-head" data-reveal>
              <p className="eyebrow">Inside the platform</p>
              <h2 id="inside-title">What people do on {p.name}</h2>
            </div>
            <ol className="cs-features">
              {p.features.map((f, i) => (
                <li key={f.title} data-reveal style={{ ["--d" as string]: `${i * 90}ms` }}>
                  {f.image && (
                    <div className="dv-browser small">
                      <div className="dv-bar" aria-hidden="true"><i /><i /><i /></div>
                      <div className="dv-screen dotmask"><Image src={f.image} alt={`${p.name}: ${f.title}`} width={2160} height={1350} sizes="(max-width: 900px) 92vw, 30vw" /></div>
                    </div>
                  )}
                  <h3><span>{String(i + 1).padStart(2, "0")}</span>{f.title}</h3>
                  <p>{f.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {next && next.slug !== p.slug && (
        <Link className={"cs-next tone-" + next.tone} href={`/work/${next.slug}`}>
          <span className="wrap cs-next-in">
            <span className="cs-next-label">Next project</span>
            <span className="cs-next-name">{next.name} <span className="cs-next-arr" aria-hidden="true">→</span></span>
            <span className="cs-next-line">{next.line}</span>
          </span>
        </Link>
      )}

      <CtaBand title="Have a similar project?" />
      <RevealObserver />
    </>
  );
}
