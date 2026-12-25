import Link from "next/link";
import { Arrow } from "../Arrow";
import { ModuleGrid } from "../ModuleGrid";

/** Homepage section 5. Honest product status: every module carries its real development stage. */
export function Orgavia() {
  return (
    <section className="section orgavia" id="orgaviahr" aria-labelledby="orgavia-title">
      <div className="wrap org-grid">
        <div className="org-copy" data-reveal>
          <p className="eyebrow">Our first product</p>
          <h2 id="orgavia-title">See what we build when the problem is our own.</h2>
          <p>
            OrgaviaHR is a workforce and organisational operations platform, developed by Leading Digitals as part of its proprietary technology product portfolio. It brings employee records, leave, documents, internal communication and reporting into one place, so HR and operations teams spend less time chasing paperwork.
          </p>
          <p>We are speaking with organisations interested in early demonstrations.</p>
          <div className="org-ctas">
            <Link className="btn btn-sun" href="/orgaviahr">Explore OrgaviaHR <Arrow /></Link>
            <Link className="btn btn-ghost" href="/orgaviahr#interest">Request a demonstration</Link>
          </div>
        </div>
        <div className="org-panel">
          <ModuleGrid dark />
        </div>
      </div>
    </section>
  );
}
