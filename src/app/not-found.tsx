import Link from "next/link";
import { quoteHref } from "@/lib/site";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="page-hero nf">
      <div className="wrap">
        <p className="eyebrow">404</p>
        <h1>We could not find that page.</h1>
        <p className="intro">It may have moved, or the link may be mistyped.</p>
        <div className="final-ctas" style={{ marginTop: 28 }}>
          <Link className="btn btn-ink" href="/">Go to the homepage <Arrow /></Link>
          <Link className="btn btn-line" href={quoteHref}>Request a Quote</Link>
        </div>
      </div>
    </section>
  );
}
