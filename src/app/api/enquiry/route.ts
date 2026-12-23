import { NextResponse } from "next/server";
import { enquirySchema, serviceOptions, type Enquiry } from "@/lib/enquiry";

/**
 * Receives quote, OrgaviaHR and contact enquiries.
 * 1. validates (zod), rejects bots (honeypot, minimum fill time, optional Cloudflare Turnstile, rate limit)
 * 2. stores the enquiry in Supabase (required: we only report success once it is stored)
 * 3. emails a notification through Resend (best effort; the stored record is the source of truth)
 *
 * Environment (set in Vercel, never in code):
 *   SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY      required
 *   RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM     notification email
 *   TURNSTILE_SECRET_KEY                          optional bot check (pairs with NEXT_PUBLIC_TURNSTILE_SITE_KEY)
 */

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now(), windowMs = 10 * 60 * 1000, max = 5;
  const list = (hits.get(ip) || []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  return list.length > max;
}

async function verifyTurnstile(token: string | undefined, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // not configured
  if (!token) return false;
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token, remoteip: ip }),
  });
  const data = (await res.json().catch(() => ({}))) as { success?: boolean };
  return data.success === true;
}

function summary(e: Enquiry) {
  const lines: [string, string][] = [["Type", e.kind], ["Name", e.name], ["Email", e.email]];
  if ("company" in e && e.company) lines.push(["Company", e.company]);
  if ("phone" in e && e.phone) lines.push(["Phone", e.phone]);
  if (e.kind === "quote") {
    lines.push(["Service", serviceOptions.find((s) => s.value === e.service)?.label || e.service]);
    if (e.budget) lines.push(["Budget", e.budget]);
    if (e.timeline) lines.push(["Timeline", e.timeline]);
  }
  if (e.kind === "orgaviahr") {
    if (e.role) lines.push(["Role", e.role]);
    if (e.orgSize) lines.push(["Organisation size", e.orgSize]);
    if (e.country) lines.push(["Country", e.country]);
  }
  return lines.map(([k, v]) => `${k}: ${v}`).join("\n") + ("message" in e && e.message ? `\n\nMessage:\n${e.message}` : "");
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please wait a few minutes and try again." }, { status: 429 });

  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 }); }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) { const k = String(issue.path[0] ?? "form"); if (!fieldErrors[k]) fieldErrors[k] = issue.message; }
    // bots that fill the hidden field get a generic answer
    if (fieldErrors.website) return NextResponse.json({ ok: true });
    return NextResponse.json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, { status: 422 });
  }
  const e = parsed.data;
  if (Date.now() - e.startedAt < 3000) return NextResponse.json({ ok: true }); // filled faster than a person could
  if (!(await verifyTurnstile(e.turnstileToken, ip))) return NextResponse.json({ ok: false, error: "We could not verify that you are human. Please try again." }, { status: 400 });

  const SUPABASE_URL = process.env.SUPABASE_URL, SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !SUPABASE_KEY) {
    console.error("[enquiry] Supabase is not configured; enquiry not stored");
    return NextResponse.json({ ok: false, error: "Our enquiry service is not available right now. Please try again later." }, { status: 503 });
  }

  const { website: _hp, startedAt: _st, turnstileToken: _tt, consent: _c, ...fields } = e;
  const record = {
    kind: e.kind,
    name: e.name,
    email: e.email,
    company: "company" in e ? e.company || null : null,
    phone: "phone" in e ? e.phone || null : null,
    service: e.kind === "quote" ? e.service : e.kind === "orgaviahr" ? "orgaviahr" : null,
    message: "message" in e ? e.message || null : null,
    details: fields,
    user_agent: (req.headers.get("user-agent") || "").slice(0, 300),
  };

  const stored = await fetch(`${SUPABASE_URL}/rest/v1/enquiries`, {
    method: "POST",
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}`, "Content-Type": "application/json", Prefer: "return=minimal" },
    body: JSON.stringify(record),
  }).catch((err) => { console.error("[enquiry] Supabase request failed", err); return null; });
  if (!stored || !stored.ok) {
    console.error("[enquiry] Supabase insert failed", stored?.status, await stored?.text().catch(() => ""));
    return NextResponse.json({ ok: false, error: "We could not send your request right now. Please try again in a few minutes." }, { status: 502 });
  }

  const { RESEND_API_KEY, ENQUIRY_TO, ENQUIRY_FROM } = process.env;
  if (RESEND_API_KEY && ENQUIRY_TO && ENQUIRY_FROM) {
    const subject = { quote: "New quote request", orgaviahr: "New OrgaviaHR demonstration request", contact: "New contact message" }[e.kind] + ` from ${e.name}`;
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: ENQUIRY_FROM, to: ENQUIRY_TO.split(",").map((s) => s.trim()), reply_to: e.email, subject, text: summary(e) }),
    }).catch(() => null);
    if (!sent || !sent.ok) console.error("[enquiry] notification email failed (enquiry is stored)", sent?.status);
  } else {
    console.warn("[enquiry] Resend not configured; enquiry stored without email notification");
  }

  return NextResponse.json({ ok: true });
}
