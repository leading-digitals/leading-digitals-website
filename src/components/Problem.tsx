"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Homepage section 3, "The problem" (copy from Samuel's document).
 * The paragraph fills with colour as you scroll; the manual-work phrases get a teal strike as they fill.
 * At rest (no JS, reduced motion) it is fully readable.
 */
// Wording refined with Paul on 25 Dec 2026. Two paragraphs, each a list of phrases.
const PARAS: { t: string; cut?: boolean }[][] = [
  [
    { t: "Spreadsheets that never match.", cut: true },
    { t: "Approvals lost in chat threads.", cut: true },
    { t: "The same data entered in three different places.", cut: true },
    { t: "Every manual step costs your team time, creates room for mistakes, and makes growth harder to manage." },
  ],
  [
    { t: "The right technology removes unnecessary steps, connects your processes, and gives your people more time to focus on work that matters." },
  ],
];

export function Problem() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    el.classList.add("is-animated");
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray<HTMLElement>(".fill .w");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: ".fill", start: "top 78%", end: "bottom 42%", scrub: 0.6 },
      });
      words.forEach((w, i) => {
        tl.to(w, { opacity: 1, duration: 0.1 }, i * 0.1);
        if (w.dataset.cut) tl.to(w, { "--s": 1, duration: 0.1 }, i * 0.1 + 0.05);
      });
      gsap.to(".problem .bar i", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".fill", start: "top 78%", end: "bottom 42%", scrub: true } });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section className="problem" id="problem" ref={root} aria-labelledby="problem-title">
      <div className="wrap">
        <p className="eyebrow">The problem</p>
        <h2 id="problem-title">Growth stalls when your business runs on manual work.</h2>
        <div className="fill">
          {PARAS.map((parts, i) => (
            <p key={i}>
              {parts.map((p, pi) => (
                <span key={pi} className={p.cut ? "phrase cutp" : "phrase"}>
                  {p.t.split(" ").map((w, wi) => (
                    <span key={wi} className="w" data-cut={p.cut ? "1" : undefined}>{w} </span>
                  ))}
                </span>
              ))}
            </p>
          ))}
        </div>
        <div className="bar" aria-hidden="true"><i /></div>
        <p className="close">At Leading Digitals, one team brings together the technology, infrastructure, and creative expertise businesses need to move forward.</p>
      </div>
    </section>
  );
}
