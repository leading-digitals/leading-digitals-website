"use client";

import Link from "next/link";
import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { orgSizeOptions, serviceOptions, timelineOptions } from "@/lib/enquiry-options";
import { Arrow } from "../Arrow";

type Kind = "quote" | "orgaviahr" | "contact";
type Status = "idle" | "sending" | "sent" | "error";
const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const submitLabel: Record<Kind, string> = { quote: "Send my request", orgaviahr: "Request a demonstration", contact: "Send message" };

export function EnquiryForm({ kind }: { kind: Kind }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [firstName, setFirstName] = useState("");
  const startedAt = useRef(Date.now());
  const form = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);

  // preselect a service from ?service=slug (links from solution pages)
  useEffect(() => {
    if (kind !== "quote") return;
    const s = new URLSearchParams(window.location.search).get("service");
    const sel = form.current?.elements.namedItem("service") as HTMLSelectElement | null;
    if (s && sel && serviceOptions.some((o) => o.value === s)) sel.value = s;
  }, [kind]);

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const data: Record<string, unknown> = { kind, startedAt: startedAt.current };
    fd.forEach((v, k) => { if (k !== "cf-turnstile-response") data[k] = String(v); });
    data.consent = fd.get("consent") === "on";
    const token = fd.get("cf-turnstile-response");
    if (token) data.turnstileToken = String(token);

    setStatus("sending"); setError(""); setFieldErrors({});
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string; fieldErrors?: Record<string, string> };
      if (res.ok && json.ok) {
        setFirstName(String(data.name || "").split(" ")[0]);
        setStatus("sent");
        return;
      }
      setFieldErrors(json.fieldErrors || {});
      setError(json.error || "Something went wrong. Please try again.");
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
    } catch {
      setError("We could not reach our server. Please check your connection and try again.");
      setStatus("error");
      requestAnimationFrame(() => summaryRef.current?.focus());
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status" tabIndex={-1}>
        <span className="ok" aria-hidden="true">✓</span>
        <h3>Thank you{firstName ? `, ${firstName}` : ""}.</h3>
        <p>
          {kind === "orgaviahr"
            ? "We have your request. A member of our team will contact you to arrange an OrgaviaHR demonstration."
            : "We have your request. A member of our team will review it and get back to you with next steps."}
        </p>
        <Link className="text-link" href="/work">In the meantime, take a look at our work <span aria-hidden="true">→</span></Link>
      </div>
    );
  }

  const err = (k: string) => fieldErrors[k];
  const a11y = (k: string) => ({ "aria-invalid": err(k) ? true : undefined, "aria-describedby": err(k) ? `${kind}-${k}-err` : undefined });
  const Err = ({ k }: { k: string }) => (err(k) ? <span className="field-err" id={`${kind}-${k}-err`}>{err(k)}</span> : null);
  const id = (k: string) => `${kind}-${k}`;

  return (
    <form ref={form} className="enq" onSubmit={onSubmit} noValidate>
      {SITE_KEY && <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />}
      <div ref={summaryRef} tabIndex={-1} className="form-error" role="alert" hidden={status !== "error"}>{error}</div>

      <div className="row two">
        <label htmlFor={id("name")}>Full name<input id={id("name")} name="name" autoComplete="name" required {...a11y("name")} /><Err k="name" /></label>
        <label htmlFor={id("email")}>{kind === "contact" ? "Email address" : "Business email"}<input id={id("email")} name="email" type="email" autoComplete="email" required {...a11y("email")} /><Err k="email" /></label>
      </div>

      {kind !== "contact" && (
        <div className="row two">
          <label htmlFor={id("company")}>{kind === "orgaviahr" ? "Organisation" : <>Company or organisation <small>(optional)</small></>}<input id={id("company")} name="company" autoComplete="organization" required={kind === "orgaviahr"} {...a11y("company")} /><Err k="company" /></label>
          <label htmlFor={id("phone")}>Phone number <small>(optional)</small><input id={id("phone")} name="phone" type="tel" autoComplete="tel" {...a11y("phone")} /><Err k="phone" /></label>
        </div>
      )}

      {kind === "quote" && (
        <>
          <label htmlFor={id("service")}>Service of interest
            <select id={id("service")} name="service" required defaultValue="" {...a11y("service")}>
              <option value="" disabled>Choose a service</option>
              {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select><Err k="service" />
          </label>
          <label htmlFor={id("message")}>Tell us about your project<textarea id={id("message")} name="message" rows={6} required placeholder="What do you want to build or improve, and what does success look like?" {...a11y("message")} /><Err k="message" /></label>
          <div className="row two">
            <label htmlFor={id("budget")}>Estimated budget <small>(optional)</small><input id={id("budget")} name="budget" placeholder="For example ₦2,000,000 or $1,500" {...a11y("budget")} /><Err k="budget" /></label>
            <label htmlFor={id("timeline")}>Expected timeline <small>(optional)</small>
              <select id={id("timeline")} name="timeline" defaultValue="">
                <option value="">Not sure yet</option>
                {timelineOptions.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
        </>
      )}

      {kind === "orgaviahr" && (
        <>
          <div className="row two">
            <label htmlFor={id("role")}>Your role <small>(optional)</small><input id={id("role")} name="role" autoComplete="organization-title" /></label>
            <label htmlFor={id("orgSize")}>Organisation size <small>(optional)</small>
              <select id={id("orgSize")} name="orgSize" defaultValue="">
                <option value="">Choose a size</option>
                {orgSizeOptions.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
          </div>
          <label htmlFor={id("country")}>Country <small>(optional)</small><input id={id("country")} name="country" autoComplete="country-name" /></label>
          <label htmlFor={id("message")}>What would you like OrgaviaHR to help with? <small>(optional)</small><textarea id={id("message")} name="message" rows={4} {...a11y("message")} /><Err k="message" /></label>
        </>
      )}

      {kind === "contact" && (
        <label htmlFor={id("message")}>Message<textarea id={id("message")} name="message" rows={6} required {...a11y("message")} /><Err k="message" /></label>
      )}

      {/* honeypot: hidden from people, tempting to bots */}
      <div className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>

      <label className="check" htmlFor={id("consent")}>
        <input id={id("consent")} name="consent" type="checkbox" required {...a11y("consent")} />
        <span>I agree to Leading Digitals using these details to respond to my enquiry, as described in the <Link href="/privacy">Privacy Policy</Link>.</span>
      </label>
      <Err k="consent" />

      {SITE_KEY && <div className="cf-turnstile" data-sitekey={SITE_KEY} data-theme="light" />}

      <div className="form-foot">
        <button className="btn btn-ink" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : submitLabel[kind]} <Arrow /></button>
        {kind === "quote" && <p className="muted small">Requesting a quote is free and carries no obligation.</p>}
      </div>
    </form>
  );
}
