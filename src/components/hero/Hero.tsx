"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { quoteHref, solutions } from "@/lib/site";
import { Arrow } from "../Arrow";
import { createDotField } from "./dotField";

const SCRAPS = [
  { cls: "k1", node: <><span className="x">#REF!</span> staff_list_FINAL_v3.xlsx</> },
  { cls: "k2", node: <>Has anyone approved this?</> },
  { cls: "k3", node: <>Re-type into payroll!!</> },
  { cls: "k4", node: <>Print · sign · scan</> },
  { cls: "k5", node: <>Same data · 3 places</> },
  { cls: "k6", node: <><span className="x">N/A</span> attendance_june.xls</> },
];
const TICKS = ["Approved in one click", "Data entered once", "Report ready"];

export function Hero({ runwayId }: { runwayId?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const field = createDotField({
      canvas: canvas.current!,
      visual: visual.current!,
      runway: () => (runwayId ? document.getElementById(runwayId) : null),
      reduce,
    });
    const scope = root.current!;
    const q = (s: string) => Array.from(scope.querySelectorAll<HTMLElement>(s));
    const scraps = q(".chip:not(.ok)"), oks = q(".chip.ok");
    const intervals: number[] = [];

    if (reduce) {
      scraps.forEach((c) => (c.style.display = "none"));
      oks.forEach((c) => (c.style.opacity = "1"));
      return () => field.destroy();
    }

    const ctx = gsap.context(() => {
      scraps.forEach((c, i) => gsap.to(c, { y: i % 2 ? 8 : -8, duration: 2 + i * 0.3, yoyo: true, repeat: -1, ease: "sine.inOut" }));

      let seq: gsap.core.Timeline | undefined;
      const cut = (delay = 0) => {
        seq?.kill();
        seq = gsap.timeline({ delay })
          .fromTo(".blade", { scaleX: 0, opacity: 1, xPercent: -10 }, { scaleX: 1, xPercent: 10, duration: 0.55, ease: "power3.inOut" })
          .to(".blade", { opacity: 0, duration: 0.3 }, ">-0.05")
          .add(() => scraps.forEach((c) => { const r = c.getBoundingClientRect(); field.sparksAt(r.left + r.width / 2, r.top + r.height / 2); }), 0.3)
          .to(scraps, { scale: 0.6, opacity: 0, filter: "blur(6px)", duration: 0.45, stagger: 0.05, ease: "power2.in" }, 0.28)
          .to(field.state, { form: 1, duration: 2.2, ease: "power2.inOut" }, 0.35)
          .fromTo(oks, { y: 16, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.18, ease: "back.out(2)" }, 2.1);
      };
      const scatter = () => {
        seq?.kill();
        seq = gsap.timeline()
          .to(oks, { opacity: 0, duration: 0.25 })
          .to(field.state, { form: 0, duration: 0.5, ease: "power3.out" }, 0)
          .to(scraps, { scale: 1, opacity: 1, filter: "blur(0px)", duration: 0.5, stagger: 0.05, ease: "back.out(1.6)" }, 0.2);
      };

      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".ln > span", { yPercent: 110, duration: 1.1, stagger: 0.09 }, 0.15)
        .fromTo(".cut", { "--s": 0 }, { "--s": 1, duration: 0.7, ease: "power3.inOut" }, 1.05)
        .from(".lower > *", { y: 18, opacity: 0, duration: 0.8, stagger: 0.08 }, 0.7)
        .from(scraps, { y: 40, opacity: 0, scale: 0.85, duration: 0.8, stagger: 0.08, ease: "back.out(1.5)" }, 0.5)
        .from(".replay", { opacity: 0, duration: 0.6 }, 1.2);
      cut(3.2);

      const replay = scope.querySelector<HTMLButtonElement>(".replay")!;
      const onReplay = () => { scatter(); cut(1.3); };
      replay.addEventListener("click", onReplay);
      const onClick = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest(".replay")) field.burst(e.clientX, e.clientY); };
      visual.current!.addEventListener("click", onClick);

      // rotating "One team for"
      const rot = q(".rot span");
      gsap.set(rot, { yPercent: 110 }); gsap.set(rot[0], { yPercent: 0 });
      let ri = 0;
      intervals.push(window.setInterval(() => {
        const cur = rot[ri]; ri = (ri + 1) % rot.length; const nxt = rot[ri];
        gsap.to(cur, { yPercent: -110, duration: 0.6, ease: "power3.inOut" });
        gsap.fromTo(nxt, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power3.inOut" });
      }, 2600));
    }, scope);

    return () => { intervals.forEach(clearInterval); ctx.revert(); field.destroy(); };
  }, [runwayId]);

  return (
    <section className="hero" ref={root} aria-labelledby="hero-title">
      <canvas id="field" ref={canvas} aria-hidden="true" />
      <div className="glow g1" aria-hidden="true" />
      <div className="glow g2" aria-hidden="true" />

      <div className="wrap upper">
        <h1 id="hero-title">
          <span className="ln"><span>Cut <span className="cut">manual work.</span></span></span>
          <span className="ln"><span>Scale faster.</span></span>
          <span className="ln"><span><em>Custom software</em> built</span></span>
          <span className="ln"><span>for your business.</span></span>
        </h1>

        <div className="visual" ref={visual} aria-hidden="true">
          {SCRAPS.map((s) => <span key={s.cls} className={"chip " + s.cls}>{s.node}</span>)}
          {TICKS.map((t, i) => <span key={t} className={"chip ok o" + (i + 1)}><b>✓</b>{t}</span>)}
          <i className="blade" />
          <button className="replay" type="button" tabIndex={-1}>↺ Replay</button>
        </div>
      </div>

      <div className="wrap lower">
        <div className="pill">
          <small>One team for</small>
          <span className="rot">
            {solutions.map((s) => <span key={s.slug} style={{ ["--c" as string]: s.colour }}>{s.short}</span>)}
          </span>
        </div>
        <p className="lede">
          Leading Digitals designs and builds custom software and tech solutions that replace manual processes, save your team time, and help you grow. Need a brand, website, or marketing too? One team handles it all.
        </p>
        <div className="ctas">
          <Link className="btn btn-ink" href={quoteHref}>Request a Quote <Arrow /></Link>
          <Link className="btn btn-line" href="/work">See Our Work</Link>
        </div>
      </div>
    </section>
  );
}
