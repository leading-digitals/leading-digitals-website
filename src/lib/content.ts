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
  line: string;
  summary: string;
  tags: string[];
  url?: string;
  approved: boolean; // public only once the client has given permission
};

export const projects: Project[] = [
  {
    slug: "tempo",
    name: "Tempo",
    line: "Find a pitch. Book a pitch. Join a game.",
    summary: "A Lagos marketplace for finding and booking football pitches and joining pickup games. We designed and built the platform, and we continue to improve and maintain it.",
    tags: ["Product design", "Web platform", "Bookings", "Ongoing maintenance"],
    url: "https://playtempo11.com",
    approved: false, // CONFIRM: permission to name Tempo publicly (role confirmed 22 Dec 2026: designed, built, improves and maintains)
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

/** Document section 9. "Proven by real work" rewritten: the 100+ websites figure is not yet supported. */
export const pillars = [
  { title: "Built around your problem", text: "We start by understanding your goals, then design the solution. No templates forced onto custom needs." },
  { title: "One team, end to end", text: "Software, infrastructure, brand and marketing planned together, so nothing gets lost between vendors." },
  { title: "We build our own products", text: "We design, build and run our own platform, OrgaviaHR, so we know what it takes to ship software that lasts." },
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
