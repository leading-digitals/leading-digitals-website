import type { Metadata } from "next";
import Link from "next/link";
import { solutions } from "@/lib/site";
import { solutionDetails } from "@/lib/content";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Solutions",
  description: "Custom software development, business process automation, IT infrastructure and networking, cybersecurity and technical support, and digital and creative solutions from Leading Digitals.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Five ways we help you build and grow"
        intro="Whether you need custom software, fewer manual steps, a dependable IT setup, better security, or a brand and website that work, one team can take it from idea to launch. Choose one solution or combine them."
      />
      <section className="section plain">
        <div className="wrap">
          <ul className="card-list">
            {solutions.map((s) => (
              <li key={s.slug} style={{ ["--c" as string]: s.colour }}>
                <Link href={`/solutions/${s.slug}`} className="sol-card">
                  <span className="sw" aria-hidden="true" />
                  <h2>{s.title}</h2>
                  <p>{solutionDetails[s.slug].lead}</p>
                  <span className="text-link">Learn more <span aria-hidden="true">→</span></span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand title="Not sure which one you need?" text="Tell us your goal and we will recommend the right starting point. Requesting a quote is free and carries no obligation." />
    </>
  );
}
