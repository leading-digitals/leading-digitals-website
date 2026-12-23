import type { Metadata } from "next";
import { company } from "@/lib/site";
import { founders, values } from "@/lib/pages";
import { CtaBand, PageHero } from "@/components/PageParts";

export const metadata: Metadata = {
  title: "About",
  description: "Leading Digitals is a Nigerian technology company that helps organisations work better through software, automation, infrastructure and digital services, and the developer of OrgaviaHR.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About" title="A team that builds with you, not just for you" intro="Leading Digitals is a technology company based in Lagos, Nigeria. We help organisations solve practical problems through software, process automation, IT infrastructure, security, and digital and creative services, and we develop our own software products." />

      <section className="section plain">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">Our story</p><h2>Great technology from one team that cares about the result</h2></div>
          <div className="split-body big-text">
            <p>We started with a simple belief: businesses and individuals should be able to get dependable software, sound infrastructure, a strong brand and effective digital marketing from one team that cares about the outcome.</p>
            <p>Alongside client work, we build our own products. The first is OrgaviaHR, a workforce and organisational operations platform. Building and running our own software shapes how we build for clients.</p>
          </div>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap mv">
          <div><p className="eyebrow">Mission</p><p className="mv-text">To help businesses and individuals solve real problems and grow through technology, design and digital strategy.</p></div>
          <div><p className="eyebrow">Vision</p><p className="mv-text">To be the technology partner people trust to turn ideas into lasting products and brands.</p></div>
        </div>
      </section>

      <section className="section plain">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Values</p><h2>What we hold ourselves to</h2></div>
          <dl className="pillars four">{values.map((v) => <div key={v.title}><dt>{v.title}</dt><dd>{v.text}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section tinted">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Leadership</p><h2>The people behind the work</h2></div>
          <ul className="people">
            {founders.map((f) => (
              <li key={f.name}>
                <span className="avatar" aria-hidden="true">{f.name.split(" ").map((n) => n[0]).join("")}</span>
                <h3>{f.name}</h3>
                <p>{f.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section plain">
        <div className="wrap split">
          <div className="split-head"><p className="eyebrow">Company details</p><h2>Who we are, formally</h2></div>
          <dl className="facts">
            <div><dt>Registered name</dt><dd>{company.legalName}</dd></div>
            <div><dt>Registration</dt><dd>{company.rcNumber}, Corporate Affairs Commission, Nigeria</dd></div>
            <div><dt>Incorporated</dt><dd>13 April 2024</dd></div>
            <div><dt>Address</dt><dd>{company.address.street}, {company.address.locality}, {company.address.region}, {company.address.country}</dd></div>
          </dl>
        </div>
      </section>

      <CtaBand title="Want to work with us?" />
    </>
  );
}
