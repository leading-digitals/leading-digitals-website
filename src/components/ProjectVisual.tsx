import Image from "next/image";
import type { Project } from "@/lib/content";

/**
 * Coloured project panel. With a screenshot it shows the live site in a simple browser frame;
 * without one (e.g. TNY for EDC) it falls back to the name and line.
 */
export function ProjectVisual({ p, sizes, alt = "", priority = false }: { p: Project; sizes: string; alt?: string; priority?: boolean }) {
  const host = p.url?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  return (
    <span className={"wc-visual tone-" + p.tone + (p.image ? " has-shot" : "")} aria-hidden={alt ? undefined : true}>
      {p.image ? (
        <span className="shot">
          <span className="shot-bar" aria-hidden="true"><i /><i /><i />{host && <span className="shot-url">{host}</span>}</span>
          <Image src={p.image} alt={alt} width={2160} height={1215} sizes={sizes} priority={priority} />
        </span>
      ) : (
        <>
          <span className="wc-name">{p.name}</span>
          <span className="wc-line">{p.line}</span>
        </>
      )}
    </span>
  );
}
