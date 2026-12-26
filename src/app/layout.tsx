import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Schibsted_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { Analytics } from "@vercel/analytics/next";
import { company } from "@/lib/site";
import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/header.css";
import "@/styles/hero.css";
import "@/styles/sections.css";
import "@/styles/pages.css";
import "@/styles/work.css";
import "@/styles/contact.css";
import "@/styles/modules.css";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: company.brand,
  legalName: company.legalName,
  url: company.url,
  logo: `${company.url}/brand/logo-full.png`,
  foundingDate: company.incorporated,
  slogan: company.tagline,
  address: { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.locality, addressRegion: company.address.region, addressCountry: "NG" },
};

const display = Schibsted_Grotesk({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-display", display: "swap" });
const body = Geist({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: `${company.brand} | ${company.tagline.replace(/\.$/, "")}`, template: `%s | ${company.brand}` },
  description:
    "Leading Digitals is a Nigerian technology company. We build custom software, automate business processes, set up IT infrastructure and security, and create digital and creative solutions. Developer of OrgaviaHR.",
  applicationName: company.brand,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: company.brand, locale: "en_NG", url: "/" },
  twitter: { card: "summary_large_image" },
  icons: { icon: "/brand/mark.png", apple: "/brand/mark.png" },
};

export const viewport: Viewport = { themeColor: "#F3F6F5", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NG" className={`${display.variable} ${body.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        {/* lets CSS hide reveal-on-scroll content only when JS is running */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }} />
      </head>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {/* Vercel Web Analytics: cookieless page-view counts (see the privacy policy). */}
        <Analytics />
      </body>
    </html>
  );
}
