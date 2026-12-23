import Link from "next/link";
import { audiences, futureSectors, pillars, projects } from "@/lib/content";
import { quoteHref } from "@/lib/site";
import { Arrow } from "../Arrow";

const showPending = process.env.NEXT_PUBLIC_SHOW_PENDING === "1";

/** Homepage section 6. Only approved projects are public; pending ones show in staging with a marker. */
export function Work() {
  const list = projects.filter((p) => p.approved || showPending);
  if (list.length === 0) return null;
  return (
    <section className="section work" id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title">Work we are proud of</h2>
        </div>
        <div className="work-list">
          {list.map((p) => (
            <article key={p.slug} className="work-card" data-reveal>
              {!p.approved && <p className="pending">Draft · awaiting client permission</p>}
              <div className="wc-visual" aria-hidden="true">
                <span className="wc-name">{p.name}</span>
                <span className="wc-line">{p.line}</span>
              </div>
              <div className="wc-copy">
                <h3>{p.name}</h3>
                <p>{p.summary}</p>
                <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                <Link className="text-link" href={`/work/${p.slug}`}>View project <span aria-hidden="true">→</span></Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Homepage section 7. */
export function Audience() {
  return (
    <section className="section audience" aria-labelledby="aud-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Who we work with</p>
          <h2 id="aud-title">Built for ambitious people and organisations of every size</h2>
        </div>
        <ul className="aud-grid">
          {audiences.map((a) => (
            <li key={a.title} data-reveal>
              <h3>{a.title}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Homepage section 9. */
export function WhyUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="wrap why-grid">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Why Leading Digitals</p>
          <h2 id="why-title">How we work with you</h2>
        </div>
        <dl className="pillars">
          {pillars.map((p) => (
            <div key={p.title} data-reveal>
              <dt>{p.title}</dt>
              <dd>{p.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Brief section 10: clearly labelled as direction, not current business. */
export function Future() {
  return (
    <section className="section future" aria-labelledby="future-title">
      <div className="wrap">
        <div className="section-head" data-reveal>
          <p className="eyebrow">Where we are heading</p>
          <h2 id="future-title">Sectors we intend to build for</h2>
          <p>Today our work is technology services and our own products. Over time we plan to explore these sectors. They are ambitions, not current products or divisions.</p>
        </div>
        <ul className="fut-grid">
          {futureSectors.map((f) => (
            <li key={f.title} data-reveal>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Homepage section 12. The document's "reply within one business day" promise is held until confirmed. */
export function FinalCta() {
  return (
    <section className="final" aria-labelledby="final-title">
      <div className="wrap final-inner" data-reveal>
        <h2 id="final-title">Have a manual process to fix, a product to build, or an idea to launch?</h2>
        <div className="final-side">
          <p>Tell us what you are working on. We will review your request and get back to you with next steps. Requesting a quote is free and carries no obligation.</p>
          <div className="final-ctas">
            <Link className="btn btn-ink" href={quoteHref}>Request a Quote <Arrow /></Link>
            <Link className="btn btn-line" href="/contact">Contact our team</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
