/**
 * Single source of truth for company facts, navigation and solutions.
 * Anything marked `verified: false` is held back from the public site until the company confirms it
 * (see LD/docs/AUDIT.md).
 */

export const company = {
  brand: "Leading Digitals",
  legalName: "Leading Digitals Communication & Solutions Limited",
  rcNumber: "RC 7441624",
  incorporated: "2024-04-13",
  tagline: "Technology that moves you forward.",
  origin: "Built in Lagos for the world.",
  // Official social profiles. Add a profile only once it is live and active (no empty links). Shown in the footer.
  socials: [] as { label: string; href: string }[],
  url: "https://www.leadingdigitals.com",
  address: {
    street: "Road 2, Plot 8, Golden Rays Estate, Olokonla Road",
    locality: "Ajah",
    region: "Lagos",
    country: "Nigeria",
  },
  // Contact channels must be tested before they are published (brief section 12).
  phones: [
    // Paul asked for these to be shown: first number and info@ on 23 Dec 2026, second number and business@ on 25 Dec 2026.
    { display: "+234 703 025 8008", tel: "+2347030258008", verified: true },
    { display: "+234 813 226 3740", tel: "+2348132263740", verified: true },
  ],
  emails: [
    { address: "info@leadingdigitals.com", verified: true },
    { address: "business@leadingdigitals.com", verified: true },
  ],
} as const;

export type Solution = {
  slug: string;
  title: string;
  short: string; // short name, e.g. "Explore custom software" links
  heroLabel: string; // rotating "One team for" line in the hero (wording agreed with Paul, 25 Dec 2026)
  summary: string; // one line for menus and cards
  colour: string; // swatch colour token
};

export const solutions: Solution[] = [
  {
    slug: "custom-software-development",
    title: "Custom Software Development",
    short: "Custom software",
    heroLabel: "Custom Software",
    summary: "Web applications, internal tools and integrations built around how your organisation works.",
    colour: "var(--teal)",
  },
  {
    slug: "business-process-automation",
    title: "Business Process Automation",
    short: "Process automation",
    heroLabel: "Business Process Automation",
    summary: "We map how tasks, approvals and information move, then automate the repetitive steps.",
    colour: "var(--sun)",
  },
  {
    slug: "it-infrastructure-and-networking",
    title: "IT Infrastructure and Networking",
    short: "IT infrastructure",
    heroLabel: "IT Infrastructure and Networking",
    summary: "Networks, devices and core systems set up so your team can work reliably.",
    colour: "var(--navy)",
  },
  {
    slug: "cybersecurity-and-technical-support",
    title: "Cybersecurity and Technical Support",
    short: "Security and support",
    heroLabel: "Cybersecurity and Technical Support",
    summary: "Practical security measures and dependable technical support for the systems you rely on.",
    colour: "var(--sky)",
  },
  {
    slug: "digital-and-creative-solutions",
    title: "Digital and Creative Solutions",
    short: "Brand, web and media",
    heroLabel: "Digital and Creative Solutions",
    summary: "Brand identity, websites, digital marketing and media that help people find and trust you.",
    colour: "var(--cream)",
  },
];

export const nav = [
  { href: "/orgaviahr", label: "OrgaviaHR" },
  { href: "/work", label: "Work" },
  { href: "/process", label: "Process" },
  { href: "/about", label: "About" },
] as const;

export const quoteHref = "/request-a-quote";
