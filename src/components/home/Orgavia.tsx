import Link from "next/link";
import { orgavia } from "@/lib/content";
import { Arrow } from "../Arrow";

/** Homepage section 5. Honest product status: what is in the build, in development, and planned. */
export function Orgavia() {
  const groups = [
    { key: "available", label: "In the current build", items: orgavia.available },
    { key: "developing", label: "In active development", items: orgavia.developing },
    { key: "planned", label: "Planned", items: orgavia.planned },
  ] as const;

  return (
    <section className="section orgavia" id="orgaviahr" aria-labelledby="orgavia-title">
      <div className="wrap org-grid">
        <div className="org-copy" data-reveal>
          <p className="eyebrow">Our first product</p>
          <h2 id="orgavia-title">See what we build when the problem is our own.</h2>
          <p>
            OrgaviaHR is a workforce and organisational operations platform, developed by Leading Digitals as part of its proprietary technology product portfolio. It brings employee records, leave, documents, internal communication and reporting into one place, so HR and operations teams spend less time chasing paperwork.
          </p>
          <p className="status-note">OrgaviaHR is in development and has not yet launched commercially. We are speaking with organisations interested in early demonstrations.</p>
          <div className="org-ctas">
            <Link className="btn btn-sun" href="/orgaviahr">Explore OrgaviaHR <Arrow /></Link>
            <Link className="btn btn-ghost" href="/orgaviahr#interest">Request a demonstration</Link>
          </div>
        </div>
        <div className="org-map" data-reveal>
          {groups.map((g) => (
            <div key={g.key} className={"grp " + g.key}>
              <h3><i aria-hidden="true" />{g.label}</h3>
              <ul>{g.items.map((m) => <li key={m}>{m}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
