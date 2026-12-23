"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { nav, quoteHref, solutions } from "@/lib/site";
import { Arrow } from "./Arrow";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const ddWrap = useRef<HTMLLIElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const moved = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const onMove = (e: PointerEvent) => { if (e.movementX || e.movementY) moved.current = true; };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); };
  }, []);

  // close menus on route change
  useEffect(() => { setDdOpen(false); setMenuOpen(false); }, [pathname]);

  const closeMenu = useCallback(() => { setMenuOpen(false); burger.current?.focus(); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setDdOpen(false); if (menuOpen) closeMenu(); }
      if (e.key === "Tab" && menuOpen && menu.current) {
        // keep focus inside the full-screen menu
        const f = menu.current.querySelectorAll<HTMLElement>("a, button");
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    const onClick = (e: MouseEvent) => { if (ddWrap.current && !ddWrap.current.contains(e.target as Node)) setDdOpen(false); };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    if (menuOpen) menu.current?.querySelector<HTMLElement>(".close")?.focus();
  }, [menuOpen]);

  const fine = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
  const current = (href: string) => (pathname === href || pathname.startsWith(href + "/") ? "page" : undefined);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header className={"top" + (scrolled ? " scrolled" : "")}>
        <div className="bar">
          <Link className="logo" href="/" aria-label="Leading Digitals home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-full.png" alt="Leading Digitals" width={1368} height={589} />
          </Link>
          <nav className="desk" aria-label="Main">
            <ul>
              <li
                className="has-dd"
                ref={ddWrap}
                onPointerMove={() => { if (fine && moved.current) { window.clearTimeout(closeTimer.current); setDdOpen(true); } }}
                onPointerLeave={() => { if (fine) closeTimer.current = window.setTimeout(() => setDdOpen(false), 180); }}
              >
                <button className="ddbtn" type="button" aria-expanded={ddOpen} aria-controls="dd" onClick={() => setDdOpen((v) => !v)}>
                  Solutions
                  <svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 3l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
                </button>
                <div className="dd" id="dd" hidden={!ddOpen}>
                  {solutions.map((s) => (
                    <Link key={s.slug} href={`/solutions/${s.slug}`}>
                      <span className="sw" style={{ ["--c" as string]: s.colour }} />
                      <b>{s.title}</b>
                      <small>{s.summary}</small>
                    </Link>
                  ))}
                  <Link className="all" href="/solutions">All solutions <span aria-hidden="true">→</span></Link>
                </div>
              </li>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} aria-current={current(n.href)}>{n.label}</Link></li>
              ))}
            </ul>
          </nav>
          <Link className="btn btn-ink quote" href={quoteHref}>Request a Quote <Arrow /></Link>
          <button ref={burger} className="burger" type="button" aria-expanded={menuOpen} aria-controls="mnav" aria-label="Open menu" onClick={() => setMenuOpen(true)}><span /></button>
        </div>
      </header>

      <div className="mnav" id="mnav" ref={menu} hidden={!menuOpen} role="dialog" aria-modal="true" aria-label="Menu">
        <div className="mhead">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/logo-full.png" alt="Leading Digitals" width={1368} height={589} />
          <button className="close" type="button" aria-label="Close menu" onClick={closeMenu}>×</button>
        </div>
        <ul>
          <li>
            <span className="lbl">Solutions</span>
            <div className="sub">
              {solutions.map((s) => (
                <Link key={s.slug} href={`/solutions/${s.slug}`} style={{ ["--c" as string]: s.colour }}><i />{s.title}</Link>
              ))}
            </div>
          </li>
          {nav.map((n) => (<li key={n.href}><Link href={n.href}>{n.label}</Link></li>))}
        </ul>
      </div>
      <nav className="mquote" aria-label="Quick action"><Link className="btn btn-ink" href={quoteHref}>Request a Quote <Arrow /></Link></nav>
    </>
  );
}
