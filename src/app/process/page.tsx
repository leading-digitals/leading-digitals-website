import type { Metadata } from "next";
import { engagementModels, processFull } from "@/lib/pages";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Our process",
  description: "How Leading Digitals takes a project from idea to launch: discover, quote and plan, design, build, launch, and support.",
  alternates: { canonical: "/process" },
};

export default function ProcessPage() {
  return (
    <>
      <PageHero eyebrow="Process" title="How we take you from idea to launch" intro="Every project is different, but every project follows the same clear path. You always know what is happening, what comes next, and who to talk to." />
      <section className="section plain">
        <div className="wrap">
          <ol className="timeline">
            {processFull.map((s, i) => (
              <li key={s.title}>
                <span className="n">{String(i + 1).padStart(2, "0")}</span>
                <div className="body">
                  <h2>{s.title}</h2>
                  <p>{s.text}</p>
                  <dl>
                    {s.provide && <div><dt>You provide</dt><dd>{s.provide}</dd></div>}
                    <div><dt>You receive</dt><dd>{s.receive}</dd></div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <section className="section tinted">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">Working together</p><h2>Clear and reliable, wherever you are</h2></div>
          <ul className="ticks">
            <li>Based in Lagos, working across time zones with scheduled check-ins</li>
            <li>Communication by email, video call and a shared project channel</li>
            <li>A named point of contact for every client</li>
          </ul>
        </div>
      </section>
      <section className="section plain">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Ways to work with us</p><h2>Every project is different, so every quote is too.</h2><p>We do not use fixed price lists. After a short conversation about what you need, we send a clear written quote with what is included, how long it will take, and what it costs.</p></div>
          <ul className="feature-grid three">{engagementModels.map((m) => <li key={m.title}><h3>{m.title}</h3><p>{m.text}</p></li>)}</ul>
        </div>
      </section>
      <CtaBand title="Ready to start the conversation?" />
    </>
  );
}
