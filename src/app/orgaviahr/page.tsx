import type { Metadata } from "next";
import { ModuleGrid } from "@/components/ModuleGrid";
import { RevealObserver } from "@/components/Reveal";
import { PageHero } from "@/components/PageParts";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: "OrgaviaHR",
  description: "OrgaviaHR is a workforce and organisational operations platform developed by Leading Digitals: employee records, leave, documents, internal communication and reporting in one place.",
  alternates: { canonical: "/orgaviahr" },
};

/** Descriptions only for capabilities in the current build. Wording follows the brief's product limits. */
const described: { title: string; text: string }[] = [
  { title: "Employee records", text: "Profiles, contact details and documents for every employee, kept in one place." },
  { title: "Organisational structure", text: "Departments, teams, roles and reporting lines, so everyone knows who does what and who approves what." },
  { title: "Users, roles and permissions", text: "Control over who can see and change what, so sensitive information reaches only the right people." },
  { title: "Employee self-service", text: "Staff can view their own records and make requests without going through HR for every task." },
  { title: "Leave management", text: "Employees request time off, managers approve it, and balances stay up to date." },
  { title: "Document management", text: "Employee and organisational documents stored and organised alongside the records they relate to." },
  { title: "Internal communication", text: "Announcements and messages to staff from inside the platform." },
  { title: "Reports", text: "Reports drawn from the same records the rest of the platform uses." },
];

/** Short notes for the module grid: the descriptions above, plus the product limits stated on this page. */
const notes: Record<string, string> = {
  ...Object.fromEntries(described.map((d) => [d.title, d.text])),
  "Change history": "Changes are kept as ordinary system records.",
  "Attendance (clock-in and clock-out)": "Time-based clock-in and clock-out.",
  "Payroll calculation and CSV export": "Calculations and a CSV export for manual bank payments. It does not send payments directly.",
  // Supplied by Paul on 25 Dec 2026.
  "Organisation setup": "Configure the organisation’s profile and initial settings in one place.",
  "Engagement features": "Support employee participation and feedback through engagement activities.",
  "Operations centre": "Bring everyday organisational tasks and operational workflows together in one workspace.",
  "Service desk": "Manage employee support requests and track their progress through to resolution.",
  "Asset management": "Keep track of organisational assets, their condition and who they are assigned to.",
  Recruitment: "Will help teams manage job openings, applicants and hiring stages.",
  "Performance management": "Will help managers track employee goals, reviews and performance feedback.",
  "Learning and development": "Will help organisations coordinate training and track employee development.",
  "Financial administration": "Will support the management of workforce-related financial records and processes.",
  "AI assistant": "Planned to help users find information and complete routine administrative tasks.",
};

export default function OrgaviaPage() {
  return (
    <>
      <PageHero
        eyebrow="OrgaviaHR · Developed by Leading Digitals"
        title="Manage your people in one place, not across spreadsheets."
        intro="OrgaviaHR is a workforce and organisational operations platform. It brings employee records, leave, documents, internal communication and reporting together, so your team spends less time on paperwork and more time on people."
      >
        <p className="status-pill"><i aria-hidden="true" />In development · not yet commercially launched</p>
      </PageHero>

      <section className="section plain">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">The problem</p><h2>HR should not run on spreadsheets and email.</h2></div>
          <div className="split-body big-text">
            <p>Records scattered across files, leave requests lost in inboxes, and reports that take days to put together slow down every growing organisation.</p>
            <p>OrgaviaHR replaces that with one system, where managers and employees work from the same up-to-date information.</p>
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Available capabilities</p><h2>What OrgaviaHR does today</h2></div>
          <ul className="feature-grid">
            {described.map((d) => <li key={d.title}><h3>{d.title}</h3><p>{d.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section plain">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">How it fits together</p>
            <h2>One record of your people, used everywhere</h2>
            <p className="muted">Every module reads from and writes to the same organisation and employee records, so information is entered once. Here is where each one stands today.</p>
          </div>
          <ModuleGrid detailed notes={notes} />
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">Who it is for</p><h2>Made for organisations of different sizes</h2></div>
          <div className="split-body big-text">
            <p>Growing businesses that are outgrowing spreadsheets, established organisations that want one system for their people data, and HR teams that want less admin and more time for people.</p>
            <p className="muted small">Attendance currently supports time-based clock-in and clock-out. Payroll prepares calculations and a CSV export for manual bank payments; it does not send payments directly. Change history is kept as ordinary system records.</p>
          </div>
        </div>
      </section>

      <section className="section plain" id="interest">
        <div className="wrap split">
          <div className="split-head">
            <p className="eyebrow">Request a demonstration</p>
            <h2>Interested in OrgaviaHR? Let us show you how it could support your organisation.</h2>
            <p className="muted">Tell us a little about your organisation. We will contact you to arrange a demonstration at a time that suits you.</p>
          </div>
          <EnquiryForm kind="orgaviahr" />
        </div>
      </section>
      <RevealObserver />
    </>
  );
}
