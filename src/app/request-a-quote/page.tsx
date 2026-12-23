import type { Metadata } from "next";
import { PageHero } from "@/components/PageParts";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { engagementModels } from "@/lib/pages";

export const metadata: Metadata = {
  title: "Request a Quote",
  description: "Tell Leading Digitals what you want to build. Requesting a quote is free and carries no obligation.",
  alternates: { canonical: "/request-a-quote" },
};

export default function QuotePage() {
  return (
    <>
      <PageHero eyebrow="Request a Quote" title="Tell us what you want to build." intro="Share a few details and we will get back to you with next steps, usually starting with a short conversation about your goals." />
      <section className="section plain">
        <div className="wrap split form-split">
          <div className="split-head">
            <p className="eyebrow">How quotes work</p>
            <h2>Every project is different, so every quote is too.</h2>
            <p className="muted">We do not use fixed price lists. After a short conversation, we send a clear written quote with what is included, how long it will take, and what it costs.</p>
            <ul className="mini-list">{engagementModels.map((m) => <li key={m.title}><b>{m.title}.</b> {m.text}</li>)}</ul>
          </div>
          <EnquiryForm kind="quote" />
        </div>
      </section>
    </>
  );
}
