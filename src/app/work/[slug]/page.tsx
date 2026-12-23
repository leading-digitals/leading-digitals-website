import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/PageParts";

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

/** Case study (document layout). Only facts that are confirmed; results and quotes are added once the client supplies them. */
export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = visible().find((x) => x.slug === slug);
  if (!p) notFound();
  return (
    <>
      <PageHero eyebrow={"Work · " + p.name} title={p.line} intro={p.summary}>
        {!p.approved && <p className="status-pill draft">Draft · awaiting client permission</p>}
      </PageHero>
      <section className="section plain">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">Project snapshot</p><h2>{p.name}</h2></div>
          <dl className="facts">
            <div><dt>What it is</dt><dd>A football pitch booking and pickup-game marketplace based in Lagos.</dd></div>
            <div><dt>Our role</dt><dd>We designed and built the platform, and we continue to improve and maintain it.</dd></div>
            <div><dt>What it covers</dt><dd>Pitch discovery and booking, pickup-game discovery and participation, player-facing experiences, and platform administration.</dd></div>
            {p.url && <div><dt>Live product</dt><dd><a className="text-link" href={p.url} rel="noopener" target="_blank">{p.url.replace("https://", "")} <span aria-hidden="true">↗</span></a></dd></div>}
          </dl>
        </div>
      </section>
      <CtaBand title="Have a similar project?" quoteQuery="custom-software-development" />
    </>
  );
}
