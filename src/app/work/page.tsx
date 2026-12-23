import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/PageParts";
import { RevealObserver } from "@/components/Reveal";
import { WorkStack } from "@/components/work/WorkStack";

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
      <PageHero eyebrow="Work" title="Projects we have built and launched" intro="Platforms, websites and brands we have designed, built and launched for our clients, and the product we build for ourselves." />
      <section className="section plain work-page" aria-label="Client projects">
        <div className="wrap">
          <WorkStack list={list} headingLevel={2} />
        </div>
      </section>
      <section className="section tinted" aria-labelledby="own-title">
        <div className="wrap work-index">
          <div className="section-head" data-reveal>
            <p className="eyebrow">Beyond client work</p>
            <h2 id="own-title">Our own product</h2>
          </div>
          <article className="work-card own" data-reveal>
            <div className="wc-visual org" aria-hidden="true"><span className="wc-name">OrgaviaHR</span><span className="wc-line">Our own product · in development</span></div>
            <div className="wc-copy">
              <h3>OrgaviaHR</h3>
              <p>Our workforce and organisational operations platform, designed, built and run by our team. It is in development and not yet commercially launched.</p>
              <ul className="tags"><li>Product design</li><li>Product development</li><li>Own product</li></ul>
              <Link className="text-link" href="/orgaviahr">About OrgaviaHR <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        </div>
      </section>
      <CtaBand title="Have a similar project?" />
      <RevealObserver />
    </>
  );
}
