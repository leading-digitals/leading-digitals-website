/**
 * Homepage and shared copy. Source: Samuel's "Final Draft for Development" (20 Nov 2026),
 * corrected against the company brief (22 Dec 2026). Changes from the document are noted inline.
 */

export const solutionDetails: Record<string, { lead: string; deliver: string[] }> = {
  "custom-software-development": {
    lead: "Off-the-shelf tools rarely fit exactly. We design and build software around the way your organisation already works.",
    deliver: ["Web applications and internal tools", "Backend systems and APIs", "Integrations with the tools you already use", "Technology consulting and implementation support"],
  },
  "business-process-automation": {
    lead: "We help organisations reduce repetitive manual work by examining how tasks, approvals and information move, then designing automated workflows around them.",
    deliver: ["Process assessment and workflow mapping", "Automated approvals, requests and routine admin", "Notifications, document routing and reporting", "AI-assisted automation where it genuinely helps"],
  },
  "it-infrastructure-and-networking": {
    lead: "Reliable systems start with a sound foundation. We plan and set up the networks, devices and core systems your team depends on.",
    deliver: ["Network planning and installation", "Workstation, device and server setup", "Core systems configuration", "Documentation your team can maintain"],
  },
  "cybersecurity-and-technical-support": {
    lead: "Practical security measures, sized for your organisation, and technical support when something stops working.",
    deliver: ["Access control and account security", "Backups and recovery planning", "Endpoint and network protection setup", "Technical support and troubleshooting"],
  },
  "digital-and-creative-solutions": {
    lead: "A brand people recognise, a website that works, and marketing that brings the right people to you.",
    deliver: ["Brand strategy and visual identity", "Websites and landing pages", "Digital marketing and social media", "Creative, content and media production"],
  },
};

/** OrgaviaHR status, from the latest product information. Do not move items between groups without confirmation. */
export const orgavia = {
  available: ["Organisation setup", "Users, roles and permissions", "Organisational structure", "Employee records", "Employee self-service", "Engagement features", "Document management", "Leave management", "Internal communication", "Operations centre", "Reports", "Change history"],
  developing: ["Attendance (clock-in and clock-out)", "Payroll calculation and CSV export", "Service desk", "Asset management"],
  planned: ["Recruitment", "Performance management", "Learning and development", "Financial administration", "AI assistant"],
};

export type Project = {
  slug: string;
  name: string;
  line: string;     // short positioning line
  summary: string;  // card text
  what: string;     // what the product is
  role: string;     // what Leading Digitals did (confirmed by the company)
  covers: string;   // scope of the work
  tags: string[];
  url?: string;
  image?: string;   // screenshot of the live site (public/work), captured 23 Dec 2026
  mobile?: string;  // phone-size screenshot of the live site, captured 23 Dec 2026
  facts: { value: string; label: string }[];      // true, checkable facts only: no invented results
  details: { label: string; value: string }[];    // project page details panel
  features?: { title: string; text: string; image?: string }[]; // what the live product does, as seen on the site
  tone: "navy" | "teal" | "sun";
  approved: boolean; // public only with the company's approval to name the client
};

/**
 * Approved to show on 23 Dec 2026 (Paul). Names and descriptions only: no client logos, screenshots
 * or quotes until each client approves them. Live-site screenshots added 23 Dec 2026 at Paul's request. LASHMA and TNY for EDC confirmed as Leading Digitals
 * builds on 23 Dec 2026. The "more than 100 websites" figure for TNY was confirmed by Paul on 23 Dec 2026.
 */
export const projects: Project[] = [
  {
    slug: "lashma",
    name: "LASHMA",
    line: "Quality, affordable healthcare for every Lagos resident.",
    summary: "The website of the Lagos State Health Management Agency, which runs the ILERA EKO health insurance scheme. We built the website.",
    what: "The Lagos State Health Management Agency (LASHMA), the agency responsible for health insurance in Lagos State through the ILERA EKO scheme.",
    role: "We built the website.",
    covers: "Website development: public information about the agency and the ILERA EKO scheme for Lagos residents.",
    tags: ["Website", "Public sector", "Health"],
    url: "https://lashma.com",
    image: "/work/lashma.jpg",
    mobile: "/work/lashma-m.jpg",
    facts: [{ value: "Website", label: "What we built" }, { value: "Public sector", label: "Lagos State health agency" }],
    details: [{ label: "Client", value: "Lagos State Health Management Agency" }, { label: "Sector", value: "Public sector · Health" }, { label: "Our role", value: "Website development" }, { label: "Status", value: "Live" }],
    tone: "teal",
    approved: true,
  },
  {
    slug: "tny-edc",
    name: "TNY for EDC",
    line: "More than 100 websites, built for one programme.",
    summary: "We built more than 100 websites for young entrepreneurs in EDC's Transforming Nigerian Youth (TNY) programme, giving each of their businesses a presence online.",
    what: "EDC's Transforming Nigerian Youth (TNY) programme, which supports young Nigerian entrepreneurs.",
    role: "We built more than 100 websites for the young entrepreneurs in the programme.",
    covers: "A website for each entrepreneur's business, delivered at volume to a consistent standard across the programme.",
    tags: ["Websites", "Delivery at scale", "Programme"],
    facts: [{ value: "100+", label: "Websites built" }, { value: "Young entrepreneurs", label: "Who they were for" }],
    details: [{ label: "Client", value: "EDC · Transforming Nigerian Youth (TNY)" }, { label: "Who for", value: "Young entrepreneurs in the programme" }, { label: "Our role", value: "Website development at volume" }, { label: "Delivered", value: "More than 100 websites" }],
    tone: "sun",
    approved: true,
  },
  {
    slug: "tempo",
    name: "Tempo",
    line: "Find a pitch. Book a pitch. Join a game.",
    summary: "A Lagos marketplace for finding and booking football pitches and joining pickup games. We designed and built the platform, and we continue to improve and maintain it.",
    what: "A football pitch booking and pickup-game marketplace based in Lagos.",
    role: "We designed and built the platform, and we continue to improve and maintain it.",
    covers: "Pitch discovery and booking, pickup-game discovery and participation, player-facing experiences, and platform administration.",
    tags: ["Product design", "Web platform", "Bookings", "Ongoing maintenance"],
    url: "https://playtempo11.com",
    image: "/work/tempo.jpg",
    mobile: "/work/tempo-m.jpg",
    facts: [{ value: "Design + build", label: "Our role" }, { value: "Ongoing", label: "Improved and maintained by us" }],
    details: [{ label: "Client", value: "Tempo" }, { label: "Location", value: "Lagos" }, { label: "Type", value: "Sports booking marketplace" }, { label: "Our role", value: "Product design, build, ongoing improvement and maintenance" }, { label: "Status", value: "Live" }],
    features: [
      { title: "Find a pitch", text: "Search by venue or area, filter by size, and sort by nearest, cheapest or top rated. Every listed pitch is visited and inspected.", image: "/work/tempo-pitches.jpg" },
      { title: "Join a game", text: "Open games filtered by time, level, sport and part of Lagos, with a guaranteed-player count. Anyone can host their own.", image: "/work/tempo-games.jpg" },
      { title: "Tournaments", text: "Team registration, places and progress for each competition. Private tournaments use an organiser's access code.", image: "/work/tempo-tournaments.jpg" },
    ],
    tone: "navy",
    approved: true,
  },
  {
    slug: "agrolocale",
    name: "Agrolocale",
    line: "Agricultural land, made easier to find and trust.",
    summary: "An agro-realty platform that connects farmers and investors with agricultural land across Nigeria. We built its website, with a content studio its team uses to publish updates and insights.",
    what: "An agro-realty business that helps people discover, verify and acquire agricultural land in Nigeria.",
    role: "We built the website, with a content management studio so the Agrolocale team can publish and update content themselves.",
    covers: "Website development, content management, blog and insights, and search-ready pages.",
    tags: ["Website", "Content management", "Search-ready"],
    url: "https://agrolocale.com",
    image: "/work/agrolocale.jpg",
    mobile: "/work/agrolocale-m.jpg",
    facts: [{ value: "Website + CMS", label: "What we built" }, { value: "Self-publishing", label: "Their team updates content" }],
    details: [{ label: "Client", value: "Agrolocale" }, { label: "Sector", value: "Agro-realty" }, { label: "Our role", value: "Website development and content studio" }, { label: "Status", value: "Live" }],
    tone: "teal",
    approved: true,
  },
  {
    slug: "inuoja",
    name: "Inuoja",
    line: "Your market, anytime, anywhere.",
    summary: "An online marketplace. We created the brand and built the online store platform as one connected experience.",
    what: "An online marketplace for buying everyday goods.",
    role: "We created the brand and built the e-commerce platform and website.",
    covers: "Brand identity, online store platform and website.",
    tags: ["Branding", "E-commerce platform", "Website"],
    url: "https://www.inuoja.com",
    image: "/work/inuoja.jpg",
    mobile: "/work/inuoja-m.jpg",
    facts: [{ value: "Brand + store", label: "What we built" }, { value: "E-commerce", label: "Online marketplace" }],
    details: [{ label: "Client", value: "Inuoja" }, { label: "Sector", value: "E-commerce" }, { label: "Our role", value: "Brand identity, e-commerce platform and website" }, { label: "Status", value: "Live" }],
    tone: "sun",
    approved: true,
  },
];

/** Document section 7, unchanged. */
export const audiences = [
  { title: "Startups and founders", text: "Turn your idea into a real product and a brand investors and customers believe in." },
  { title: "Growing businesses", text: "Replace manual work with software and reach more customers online." },
  { title: "Enterprises and institutions", text: "A dependable technology partner for complex, important projects." },
  { title: "Individuals and creators", text: "A personal brand, website, or app that represents you well." },
];

/** Document section 8, unchanged. */
export const processSteps = [
  { title: "Discover", text: "We listen, ask the right questions, and define the goal." },
  { title: "Design", text: "We plan the solution and show you what it will look and feel like." },
  { title: "Build", text: "We develop, test, and refine with regular updates." },
  { title: "Launch and grow", text: "We go live, then support and improve with you." },
];

/** Document section 9. "Proven by real work" restored: the 100+ websites figure (TNY for EDC) was confirmed by Paul on 23 Dec 2026. */
export const pillars = [
  { title: "Built around your problem", text: "We start by understanding your goals, then design the solution. No templates forced onto custom needs." },
  { title: "One team, end to end", text: "Software, infrastructure, brand and marketing planned together, so nothing gets lost between vendors." },
  { title: "Proven by real work", text: "More than 100 websites delivered for young entrepreneurs in EDC's TNY programme, and our own platform, OrgaviaHR, designed, built and run by our team." },
  { title: "Clear and reliable", text: "A named point of contact, regular updates, and honest timelines, whichever time zone you are in." },
];

/** Brief section 10: long-term ambitions, not current divisions. */
export const futureSectors = [
  { title: "Education technology", text: "School administration, digital learning, student management and skills development." },
  { title: "Health technology", text: "Patient management, facility administration and health service coordination." },
  { title: "Financial technology", text: "Digital payments, business finance and financial management." },
  { title: "Real estate technology", text: "Property listing, property management and real estate operations." },
  { title: "Agricultural technology", text: "Farm management, supply chains and market access." },
  { title: "Digital commerce", text: "Online marketplaces, digital retail and merchant management." },
  { title: "Logistics and mobility", text: "Delivery management, fleet operations and transport coordination." },
  { title: "Travel technology", text: "Booking, reservations, itinerary planning and travel management." },
];
