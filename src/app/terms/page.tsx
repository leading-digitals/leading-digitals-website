import type { Metadata } from "next";
import { company } from "@/lib/site";
import { PageHero, Prose } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "The terms that apply to your use of the Leading Digitals website.",
  alternates: { canonical: "/terms" },
};

// DRAFT for legal review. Covers use of the website only; client work is governed by separate signed agreements.
export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions" intro="Last updated: 22 December 2026" />
      <section className="section plain">
        <div className="wrap">
          <Prose>
            <p>These terms apply to your use of this website, operated by {company.legalName} ({company.rcNumber}), a company registered in Nigeria. By using the website you agree to them.</p>

            <h2>Information on this website</h2>
            <p>We aim to keep the information on this website accurate and up to date, but it is provided for general information only. It is not an offer, and descriptions of services and of OrgaviaHR may change as they develop. Prices, scope and timelines for any work are set out only in a written quote or agreement.</p>

            <h2>Quotes and agreements</h2>
            <p>Requesting a quote is free and does not commit you or us to anything. Any work we carry out is governed by a separate written agreement, which takes priority over these terms.</p>

            <h2>Intellectual property</h2>
            <p>The content, design, logos and software on this website belong to Leading Digitals or are used with permission. You may view and share pages for personal or internal business use, but you may not copy, modify or republish them for other purposes without our written permission.</p>

            <h2>Acceptable use</h2>
            <p>You must not misuse this website, including by trying to gain unauthorised access, interfering with its operation, or submitting false, unlawful or harmful content through our forms.</p>

            <h2>Links to other websites</h2>
            <p>This website may link to websites we do not control. We are not responsible for their content or practices.</p>

            <h2>Liability</h2>
            <p>To the extent permitted by law, we are not liable for any loss arising from your use of, or reliance on, this website. Nothing in these terms limits liability that cannot be limited by law.</p>

            <h2>Governing law</h2>
            <p>These terms are governed by the laws of the Federal Republic of Nigeria, and the courts of Lagos State have jurisdiction over any dispute about them.</p>

            <h2>Changes</h2>
            <p>We may update these terms. The date at the top shows when they last changed.</p>
          </Prose>
        </div>
      </section>
    </>
  );
}
