# Leading Digitals website

The corporate website for Leading Digitals Communication & Solutions Limited. Built with Next.js 16 (App Router) and TypeScript, and deployed on Vercel (team `ldt-eam1`).

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in values to test the forms
npm run dev                  # http://localhost:3000
npm run build && npm start   # production build
```

Set `NEXT_PUBLIC_SHOW_PENDING=1` to preview work items that are still waiting for client permission. Never set it in production.

## Where things live

| What | Where |
|---|---|
| Company facts, navigation, solutions list | `src/lib/site.ts` |
| Homepage copy, OrgaviaHR status, projects, future sectors | `src/lib/content.ts` |
| Solution pages, process, values, founders | `src/lib/pages.ts` |
| Form fields and validation (shared by browser and server) | `src/lib/enquiry.ts` |
| Form endpoint | `src/app/api/enquiry/route.ts` |
| Hero dot animation | `src/components/hero/dotField.ts` |
| Design tokens (colours, type scale, spacing) | `src/styles/tokens.css` |

### Rules for content changes

- A phone number or email address appears on the site only when its `verified` flag in `src/lib/site.ts` is `true`. Set it only after testing the channel.
- A project appears only when `approved: true` in `src/lib/content.ts`, which means the client has given written permission.
- Never move an OrgaviaHR module into "In the current build" until it is released.
- No invented figures, testimonials, logos or certifications. See `../docs/AUDIT.md`.

## Forms: one-time setup

1. **Supabase.** Create a project (or use an existing one), then run `supabase/enquiries.sql` in the SQL editor. Copy the project URL and the **service role** key.
2. **Resend.** Add the domain `leadingdigitals.com` in Resend, then add the DNS records it gives you in Vercel → Domains → leadingdigitals.com → DNS. Create an API key.
3. **Zoho Mail.** Create the mailboxes, then add Zoho's MX, SPF and DKIM records in Vercel DNS. Combine the SPF values from Zoho and Resend into a single SPF record.
4. **Environment variables** (Vercel → Project → Settings → Environment Variables, Production and Preview): `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO`. Optionally add `NEXT_PUBLIC_TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`.

How the endpoint behaves:
- It reports success only after the enquiry is stored in Supabase.
- If Supabase is not configured or unreachable, visitors see an honest error, not a fake success.
- Email notification is best effort; the stored record is the source of truth.
- Bots are filtered with a hidden field, a minimum fill time, a per-IP rate limit and optional Turnstile.

## Deploy

```bash
vercel link --scope ldt-eam1     # first time: create or link the project
vercel                           # preview deployment
vercel --prod                    # production
```

Then attach the domains under Project → Settings → Domains: `www.leadingdigitals.com` as primary, with `leadingdigitals.com` redirecting to it.

### Production checklist

- [ ] https://www.leadingdigitals.com and https://leadingdigitals.com both load over HTTPS, and the apex redirects to www
- [ ] All routes load: `/`, `/solutions`, the five solution pages, `/orgaviahr`, `/work`, `/process`, `/about`, `/contact`, `/request-a-quote`, `/privacy`, `/terms`, plus a 404 for an unknown path
- [ ] A test quote, OrgaviaHR request and contact message each appear in Supabase, and a notification email arrives
- [ ] `/robots.txt` allows indexing on production, and `/sitemap.xml` lists production URLs
- [ ] The site renders correctly on a phone, tested on mobile data. The office network's web filter blocks the domain.
- [ ] Submit the sitemap in Google Search Console
