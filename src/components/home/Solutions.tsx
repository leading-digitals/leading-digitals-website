"use client";

import Link from "next/link";
import { useState } from "react";
import { solutions } from "@/lib/site";
import { solutionDetails } from "@/lib/content";

/** Homepage section 4. An expandable list: one solution open at a time. */
export function Solutions() {
  const [open, setOpen] = useState(0);
  return (
    <section className="section solutions" id="solutions" aria-labelledby="solutions-title">
      <div className="wrap sol-grid">
        <div className="sol-head" data-reveal>
          <p className="eyebrow">Solutions</p>
          <h2 id="solutions-title">Everything you need to launch and grow</h2>
          <p>Five areas of work, delivered by one team. Choose one, or combine them.</p>
          <Link className="text-link" href="/solutions">All solutions <span aria-hidden="true">→</span></Link>
        </div>
        <ul className="sol-list">
          {solutions.map((s, i) => {
            const d = solutionDetails[s.slug];
            const isOpen = open === i;
            return (
              <li key={s.slug} className={isOpen ? "open" : ""} data-reveal style={{ ["--c" as string]: s.colour }}>
                <h3>
                  <button type="button" aria-expanded={isOpen} aria-controls={`sol-${s.slug}`} onClick={() => setOpen(isOpen ? -1 : i)}>
                    <span className="sw" aria-hidden="true" />
                    <span className="t">{s.title}</span>
                    <span className="pm" aria-hidden="true" />
                  </button>
                </h3>
                <div className="sol-body" id={`sol-${s.slug}`} role="region" aria-label={s.title}>
                  <div>
                    <p>{d.lead}</p>
                    <ul>{d.deliver.map((x) => <li key={x}>{x}</li>)}</ul>
                    <Link className="text-link" href={`/solutions/${s.slug}`}>Explore {s.short.toLowerCase()} <span aria-hidden="true">→</span></Link>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
