import type { Metadata } from "next";
import { company } from "@/lib/site";
import { PageHero } from "@/components/PageParts";
import { RevealObserver } from "@/components/Reveal";
import { ContactPicker } from "@/components/contact/ContactPicker";
import { LagosTime } from "@/components/contact/LagosTime";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Leading Digitals in Lagos, Nigeria.",
  alternates: { canonical: "/contact" },
};

const mapQuery = encodeURIComponent("Golden Rays Estate, Olokonla Road, Ajah, Lagos");
const directions = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

function DoorArrow() {
  return <span className="door-arrow" aria-hidden="true">→</span>;
}

export default function ContactPage() {
  const phones = company.phones.filter((p) => p.verified);
  const emails = company.emails.filter((e) => e.verified);
  const { street, locality, region, country } = company.address;

  return (
    <>
      <PageHero eyebrow="Contact" title="Let's talk." intro="Whether you have a project in mind or just a question, we would love to hear from you." />

      {/* three ways in */}
      <section className="section plain doors-section" aria-label="Ways to reach us">
        <ul className="wrap doors">
          {phones.length > 0 && (
            <li data-reveal style={{ "--i": 0 } as React.CSSProperties}>
              <div className="door tone-navy">
                <span className="door-face dotmask">
                  <span className="door-label">01 / Call</span>
                  <span className={"door-values" + (phones.length > 1 ? " multi" : "")}>
                    {phones.map((p) => <a key={p.tel} className="door-link" href={`tel:${p.tel}`}>{p.display}</a>)}
                  </span>
                  <span className="door-foot">Speak to our team</span>
                </span>
              </div>
            </li>
          )}
          {emails.length > 0 && (
            <li data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <div className="door tone-teal">
                <span className="door-face dotmask">
                  <span className="door-label">02 / Email</span>
                  <span className={"door-values door-email" + (emails.length > 1 ? " multi" : "")}>
                    {emails.map((e) => <a key={e.address} className="door-link" href={`mailto:${e.address}`}>{e.address}</a>)}
                  </span>
                  <span className="door-foot">Write to us</span>
                </span>
              </div>
            </li>
          )}
          <li data-reveal style={{ "--i": 2 } as React.CSSProperties}>
            <a className="door tone-sun" href="#find-us">
              <span className="door-face dotmask">
                <span className="door-label">03 / Visit</span>
                <span className="door-value">{locality}, {region}</span>
                <span className="door-foot"><LagosTime /> <span className="door-foot-end">See the map <DoorArrow /></span></span>
              </span>
            </a>
          </li>
        </ul>
      </section>

      {/* message, routed by topic */}
      <section className="section plain picker-section">
        <div className="wrap picker-wrap">
          <div className="picker-head">
            <p className="eyebrow">Send us a message</p>
            <h2>Tell us what you need.</h2>
            <p className="muted">Pick a topic and we will show you the right form.</p>
          </div>
          <ContactPicker />
        </div>
      </section>

      {/* where we are */}
      <section className="section tinted find-us" id="find-us">
        <div className="wrap find-grid">
          <div className="find-copy">
            <p className="eyebrow">Find us</p>
            <h2>Our office</h2>
            <address className="addr">{street},<br />{locality}, {region}, {country}</address>
            <a className="btn btn-ink find-btn" href={directions} target="_blank" rel="noopener noreferrer">Get directions <span aria-hidden="true">↗</span></a>
          </div>
          <figure className="map-embed" data-reveal>
            <iframe
              title={`Map showing ${company.brand} at Golden Rays Estate, Olokonla Road, Ajah, Lagos`}
              src={`https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </figure>
        </div>
      </section>

      <RevealObserver />
    </>
  );
}
