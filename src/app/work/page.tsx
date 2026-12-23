import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected projects designed, built and maintained by Leading Digitals, and OrgaviaHR, our own product.",
  alternates: { canonical: "/work" },
};

const showPending = process.env.NEXT_PUBLIC_SHOW_PENDING === "1";

export default function WorkPage() {
  const list = projects.filter((p) => p.approved || showPending);
  return (
    <>
      <PageHero eyebrow="Work" title="Projects we have built and launched" intro="A look at platforms we have designed, built and continue to run, including our own product." />
      <section className="section plain">
        <div className="wrap work-index">
          {list.map((p) => (
            <article key={p.slug} className="work-card">
              {!p.approved && <p className="pending">Draft · awaiting approval</p>}
              <div className={"wc-visual tone-" + p.tone} aria-hidden="true"><span className="wc-name">{p.name}</span><span className="wc-line">{p.line}</span></div>
              <div className="wc-copy">
                <h2>{p.name}</h2>
                <p>{p.summary}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <Link className="text-link" href={`/work/${p.slug}`}>View project <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
          <article className="work-card own">
            <div className="wc-visual org" aria-hidden="true"><span className="wc-name">OrgaviaHR</span><span className="wc-line">Our own product · in development</span></div>
            <div className="wc-copy">
              <h2>OrgaviaHR</h2>
              <p>Our workforce and organisational operations platform, designed, built and run by our team. It is in development and not yet commercially launched.</p>
              <ul className="tags"><li>Product design</li><li>Product development</li><li>Own product</li></ul>
              <Link className="text-link" href="/orgaviahr">About OrgaviaHR <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
      </section>
      <CtaBand title="Have a similar project?" />
    </>
  );
}
