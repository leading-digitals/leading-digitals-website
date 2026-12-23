import type { Metadata } from "next";
import Link from "next/link";
import { company, quoteHref } from "@/lib/site";
import { PageHero } from "@/components/PageParts";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Leading Digitals in Lagos, Nigeria.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const phones = company.phones.filter((p) => p.verified);
  const emails = company.emails.filter((e) => e.verified);
  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk." intro="Whether you have a project in mind or just a question, we would love to hear from you." />
      <section className="section plain">
        <div className="wrap split form-split">
          <div className="split-head">
            <p className="eyebrow">Find us</p>
            <address className="addr">
              {company.address.street},<br />{company.address.locality}, {company.address.region}, {company.address.country}
            </address>
            {phones.length + emails.length > 0 && (
              <ul className="mini-list">
                {phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`}>{p.display}</a></li>)}
                {emails.map((e) => <li key={e.address}><a href={`mailto:${e.address}`}>{e.address}</a></li>)}
              </ul>
            )}
            <p className="muted">Planning a project? The <Link className="text-link" href={quoteHref}>quote form</Link> asks the questions that help us respond with next steps.</p>
          </div>
          <EnquiryForm kind="contact" />
        </div>
      </section>
    </>
  );
}
