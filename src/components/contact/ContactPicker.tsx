"use client";

import { useState } from "react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

const topics = [
  { kind: "contact", label: "A question", note: "Ask us anything. Your message goes straight to our team." },
  { kind: "quote", label: "A new project", note: "Tell us what you want to build or improve, and we will get back to you with next steps." },
  { kind: "orgaviahr", label: "An OrgaviaHR demo", note: "See OrgaviaHR, our workforce and organisational operations platform, with a member of our team." },
] as const;

type Kind = (typeof topics)[number]["kind"];

/** "What's this about?" chips that swap in the matching enquiry form. */
export function ContactPicker() {
  const [kind, setKind] = useState<Kind>("contact");
  const topic = topics.find((t) => t.kind === kind)!;
  return (
    <div className="picker">
      <fieldset className="picker-chips">
        <legend>What's this about?</legend>
        {topics.map((t) => (
          <label key={t.kind} className="topic">
            <input type="radio" name="topic" value={t.kind} checked={kind === t.kind} onChange={() => setKind(t.kind)} />
            <span>{t.label}</span>
          </label>
        ))}
      </fieldset>
      <p className="picker-note" aria-live="polite">{topic.note}</p>
      <div className="picker-form" key={kind}>
        <EnquiryForm kind={kind} />
      </div>
    </div>
  );
}
