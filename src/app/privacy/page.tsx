import type { Metadata } from "next";
import { company } from "@/lib/site";
import { PageHero, Prose } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Leading Digitals collects, uses and protects personal information.",
  alternates: { canonical: "/privacy" },
};

// DRAFT for legal review against the Nigeria Data Protection Act 2023 (and the GDPR if EU visitors are targeted).
export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" intro="Last updated: 22 December 2026" />
      <section className="section plain">
        <div className="wrap">
          <Prose>
            <p>This policy explains how {company.legalName} ({company.rcNumber}) (“Leading Digitals”, “we”, “us”) collects and uses personal information through this website. We are based at {company.address.street}, {company.address.locality}, {company.address.region}, {company.address.country}.</p>

            <h2>What we collect</h2>
            <ul>
              <li><strong>Enquiry details</strong> you give us through our forms: your name, email address, and optionally your phone number, organisation, role, country, budget, timeline and the message you write.</li>
              <li><strong>Technical information</strong> sent by your browser when you submit a form, such as your browser type, used to protect our forms from abuse.</li>
            </ul>
            <p>We do not use advertising or tracking cookies on this website. We use Vercel Web Analytics to count page visits and see which pages are useful. It does not use cookies and does not identify you personally: it records information such as the page visited, the referring website, your country and your device and browser type, in aggregated form. The map on our Contact page is provided by Google Maps; when it loads, Google may set its own cookies under the <a className="text-link" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>

            <h2>Why we use it</h2>
            <p>We use your enquiry details to respond to you, to prepare a quote or demonstration you asked for, and to keep a record of our correspondence. Our legal basis is your consent, which you give when you submit a form, and our legitimate interest in responding to business enquiries.</p>

            <h2>Who we share it with</h2>
            <p>We do not sell your information. We use trusted service providers to run this website and our enquiry system: website hosting, a database to store enquiries, and an email service to notify our team. They process your information only on our instructions. Some of these providers store data outside Nigeria; where that happens we rely on appropriate safeguards.</p>

            <h2>How long we keep it</h2>
            <p>We keep enquiry details for as long as needed to respond and to manage any resulting relationship, and for no longer than 24 months after our last contact unless we have an ongoing contract with you or the law requires otherwise.</p>

            <h2>Your rights</h2>
            <p>You can ask to see the personal information we hold about you, ask us to correct or delete it, withdraw your consent, or object to how we use it. You can also complain to the Nigeria Data Protection Commission. To make a request, contact us using the details on our Contact page.</p>

            <h2>Security</h2>
            <p>We use reasonable technical and organisational measures to protect your information, including encrypted connections and restricted access to stored enquiries. No system is perfectly secure, but we work to protect what you share with us.</p>

            <h2>Changes</h2>
            <p>We may update this policy. The date at the top shows when it last changed.</p>
          </Prose>
        </div>
      </section>
    </>
  );
}
