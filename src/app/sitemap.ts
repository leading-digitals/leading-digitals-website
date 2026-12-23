import type { MetadataRoute } from "next";
import { company, solutions } from "@/lib/site";
import { projects } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = company.url;
  const now = new Date();
  const paths = [
    "", "/solutions", ...solutions.map((s) => `/solutions/${s.slug}`),
    "/orgaviahr", "/work", ...projects.filter((p) => p.approved).map((p) => `/work/${p.slug}`),
    "/process", "/about", "/request-a-quote", "/contact", "/privacy", "/terms",
  ];
  return paths.map((p) => ({ url: base + p, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : p.startsWith("/solutions") || p === "/orgaviahr" ? 0.8 : 0.6 }));
}
