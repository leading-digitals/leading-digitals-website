import Link from "next/link";
import { quoteHref } from "@/lib/site";
import { Arrow } from "./Arrow";

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return (
    <section className="page-hero">
      <div className="glow-static" aria-hidden="true" />
      <div className="wrap">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="intro">{intro}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, quoteQuery }: { title: string; text?: string; quoteQuery?: string }) {
  return (
    <section className="final" aria-label="Next step">
      <div className="wrap final-inner">
        <h2>{title}</h2>
        <div className="final-side">
          <p>{text ?? "Tell us what you are working on. We will review your request and get back to you with next steps. Requesting a quote is free and carries no obligation."}</p>
          <div className="final-ctas">
            <Link className="btn btn-ink" href={quoteHref + (quoteQuery ? `?service=${quoteQuery}` : "")}>Request a Quote <Arrow /></Link>
            <Link className="btn btn-line" href="/contact">Contact our team</Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Prose({ children }: { children: React.ReactNode }) {
  return <div className="prose">{children}</div>;
}
