import Link from "next/link";
import { company, nav, quoteHref, solutions } from "@/lib/site";
import { Arrow } from "./Arrow";

export function SiteFooter() {
  const phones = company.phones.filter((p) => p.verified);
  const emails = company.emails.filter((e) => e.verified);
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid">
          <div className="brand">
            <Link href="/" className="ft-logo" aria-label="Leading Digitals home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-full.png" alt="" width={1368} height={589} loading="lazy" />
            </Link>
            <p><span className="ft-tag">{company.tagline}</span><br />{company.origin}</p>
            <div className="cta"><Link className="btn btn-sun" href={quoteHref}>Request a Quote <Arrow /></Link></div>
          </div>

          <div>
            <h2>Solutions</h2>
            <ul>
              {solutions.map((s) => <li key={s.slug}><Link href={`/solutions/${s.slug}`}>{s.title}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2>Company</h2>
            <ul>
              {nav.map((n) => <li key={n.href}><Link href={n.href}>{n.label}</Link></li>)}
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h2>Contact</h2>
            <address>
              {company.address.street},<br />
              {company.address.locality}, {company.address.region}, {company.address.country}
            </address>
            {(phones.length > 0 || emails.length > 0) && (
              <ul style={{ marginTop: 14 }}>
                {phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a></li>)}
                {emails.map((e) => <li key={e.address}><a href={`mailto:${e.address}`}>{e.address}</a></li>)}
              </ul>
            )}
          </div>
        </div>

        <div className="legal">
          <span>© {year} {company.legalName}</span>
          <ul>
            <li><Link href="/privacy">Privacy Policy</Link></li>
            <li><Link href="/terms">Terms and Conditions</Link></li>
            {company.socials.map((x) => <li key={x.href}><a href={x.href} target="_blank" rel="noopener noreferrer me">{x.label}</a></li>)}
          </ul>
        </div>
      </div>
    </footer>
  );
}
