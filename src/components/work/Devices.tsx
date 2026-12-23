import Image from "next/image";
import type { Project } from "@/lib/content";

const host = (url?: string) => url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/**
 * The live site as a browser window with the phone view overlapping it.
 * Screenshots "assemble" out of brand dots as they scroll into view (CSS mask, see work.css);
 * without JS, or with reduced motion, they are simply shown.
 */
export function Devices({ p, priority = false, label }: { p: Project; priority?: boolean; label?: string }) {
  if (!p.image) return null;
  return (
    <figure className={"devices" + (p.mobile ? " has-phone" : "")} data-reveal aria-label={label}>
      <div className="dv-browser">
        <div className="dv-bar" aria-hidden="true"><i /><i /><i /><span>{host(p.url)}</span></div>
        <div className="dv-screen dotmask">
          <Image src={p.image} alt={label ? `The ${p.name} website on desktop` : ""} width={2160} height={1215} sizes="(max-width: 900px) 92vw, 46vw" priority={priority} />
        </div>
      </div>
      {p.mobile && (
        <div className="dv-phone">
          <div className="dv-notch" aria-hidden="true" />
          <div className="dv-screen dotmask dm-late">
            <Image src={p.mobile} alt={label ? `The ${p.name} website on a phone` : ""} width={780} height={1688} sizes="(max-width: 900px) 30vw, 14vw" priority={priority} />
          </div>
        </div>
      )}
    </figure>
  );
}

/** TNY for EDC: one dot per website, lighting up in sequence. 100 dots plus a "+" for "more than 100". */
export function HundredDots({ label = "More than 100 websites" }: { label?: string }) {
  return (
    <figure className="hundred" data-reveal aria-label={label}>
      <ol className="hd-grid" aria-hidden="true">
        {Array.from({ length: 100 }, (_, i) => <li key={i} style={{ ["--i" as string]: i }} />)}
        <li className="hd-plus" style={{ ["--i" as string]: 100 }}>+</li>
      </ol>
      <figcaption><strong>100+</strong> websites, one for each young entrepreneur&rsquo;s business</figcaption>
    </figure>
  );
}

export function ProjectArt({ p, priority, label }: { p: Project; priority?: boolean; label?: string }) {
  return p.image ? <Devices p={p} priority={priority} label={label} /> : <HundredDots />;
}
