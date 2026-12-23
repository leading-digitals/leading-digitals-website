"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/lib/content";

/** Homepage section 8. A large step number stays in view while the steps scroll past (pattern borrowed from Quarra). */
export function ProcessPreview() {
  const [active, setActive] = useState(0);
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const items = Array.from(list.current!.querySelectorAll<HTMLElement>("li"));
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    items.forEach((i) => io.observe(i));
    return () => io.disconnect();
  }, []);

  return (
    <section className="section process" id="process" aria-labelledby="process-title">
      <div className="wrap proc-grid">
        <div className="proc-side">
          <div className="proc-sticky">
            <p className="eyebrow">How we work</p>
            <h2 id="process-title">A clear path from idea to launch</h2>
            <p className="big-num" aria-hidden="true">
              <span key={active}>{String(active + 1).padStart(2, "0")}</span>
            </p>
            <Link className="text-link" href="/process">See the full process <span aria-hidden="true">→</span></Link>
          </div>
        </div>
        <ol className="proc-list" ref={list}>
          {processSteps.map((s, i) => (
            <li key={s.title} data-i={i} className={i === active ? "on" : ""}>
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
