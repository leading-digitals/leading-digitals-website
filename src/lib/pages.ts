/**
 * Copy for the solution pages (brief section 6.2: problem, why it matters, approach,
 * services, applications, how to engage). Written as capabilities, not as claims about past clients.
 */

export type ServicePage = {
  headline: string;
  intro: string;
  problem: string[];
  why: string;
  approach: { title: string; text: string }[];
  services: string[];
  applications: string[];
  note?: string;
  cta: string;
};

export const servicePages: Record<string, ServicePage> = {
  "custom-software-development": {
    headline: "Software built around the way you work",
    intro: "Off-the-shelf tools rarely fit exactly. We design and build custom software that removes manual work, fits your process, and grows with your organisation.",
    problem: [
      "Many organisations run on a patchwork of spreadsheets, generic apps and workarounds.",
      "Each tool works on its own, but the gaps between them are filled by people copying, checking and chasing information.",
    ],
    why: "When software fits the process, people stop working around it. Information is entered once, is available where it is needed, and the work moves faster with fewer mistakes.",
    approach: [
      { title: "Discovery", text: "We define the problem, the people who will use the software, and how success will be measured." },
      { title: "Design", text: "Wireframes and a clickable prototype, so you can see and react before development starts." },
      { title: "Build", text: "Iterative development with regular demos, so there are no surprises." },
      { title: "Test and launch", text: "Quality checks, secure deployment, and training where it is needed." },
      { title: "Support", text: "Fixes and improvements after launch, on terms we agree together." },
    ],
    services: ["Web applications and platforms", "Internal tools and dashboards", "Backend systems and APIs", "Integrations with the tools you already use", "Technology consulting and implementation support"],
    applications: ["Customer and partner portals", "Booking and scheduling systems", "Approval and request tools", "Operations and reporting dashboards", "Marketplaces and listing platforms"],
    note: "We build and run our own product, OrgaviaHR, so we know what it takes to ship software that lasts.",
    cta: "Have a product or process to build?",
  },
  "business-process-automation": {
    headline: "Less repetitive work. Fewer things falling through the cracks.",
    intro: "We help organisations reduce repetitive manual work by examining how tasks, approvals and information move, then designing automated workflows around them.",
    problem: [
      "Approvals wait in inboxes. The same details are typed into three systems. Reports are assembled by hand every week.",
      "None of it is difficult work, but it takes time, and every manual step is a place for errors to hide.",
    ],
    why: "Automating the routine steps gives your team time back, makes processes consistent, and lets the organisation grow without adding the same amount of admin.",
    approach: [
      { title: "Assess", text: "We map how tasks, approvals and information move today, and where time is lost." },
      { title: "Design", text: "We decide what should be automated, what should stay with people, and how the pieces connect." },
      { title: "Build", text: "We set up the workflows, integrations, notifications and reports." },
      { title: "Roll out", text: "We introduce the changes to your staff and check that the new process works in practice." },
      { title: "Improve", text: "We monitor how the workflows perform and refine them over time." },
    ],
    services: ["Process assessment and workflow mapping", "Automation of approvals, requests and routine administrative tasks", "Integration of existing business applications and data", "Automated notifications and document routing", "Automated reporting", "AI-assisted automation where it genuinely helps", "Staff onboarding, monitoring and ongoing improvement"],
    applications: ["Leave, expense and purchase approvals", "Client or staff onboarding", "Document collection and routing", "Scheduled management reports", "Keeping records in sync across tools"],
    cta: "Have a manual process to fix?",
  },
  "it-infrastructure-and-networking": {
    headline: "A dependable foundation for the way your team works",
    intro: "Reliable systems start with a sound foundation. We plan, install and configure the networks, devices and core systems your organisation depends on.",
    problem: [
      "Slow or unreliable connections, devices set up one at a time with no standard, and nobody quite sure how the office network fits together.",
      "Small problems become daily interruptions, and growth makes them worse.",
    ],
    why: "A well-planned setup means fewer interruptions, easier onboarding of new staff, and a clear picture of what you have when something needs to change.",
    approach: [
      { title: "Assess", text: "We review your current setup, how your team works, and what needs to improve." },
      { title: "Plan", text: "We recommend a practical design and the equipment it needs, sized for your organisation." },
      { title: "Install and configure", text: "We set up the network, devices and core systems." },
      { title: "Document and hand over", text: "You receive clear documentation of what was installed and how it is configured." },
    ],
    services: ["Office network design and installation", "Wi-Fi and connectivity planning", "Workstation and device setup", "Server and core systems configuration", "Documentation your team can maintain"],
    applications: ["Setting up a new office", "Expanding or relocating an office", "Replacing ageing equipment", "Standardising devices across a team"],
    cta: "Planning a new setup or an upgrade?",
  },
  "cybersecurity-and-technical-support": {
    headline: "Practical security and support you can count on",
    intro: "Security measures sized for your organisation, and technical support when something stops working.",
    problem: [
      "Shared passwords, no reliable backups, devices that are never updated, and no clear person to call when something breaks.",
      "Most security incidents in small and growing organisations start with gaps like these.",
    ],
    why: "Basic, well-implemented controls reduce the most common risks, and responsive support keeps small problems from becoming lost days.",
    approach: [
      { title: "Review", text: "We look at how accounts, devices, data and backups are handled today." },
      { title: "Prioritise", text: "We agree the practical changes that reduce the most risk first." },
      { title: "Implement", text: "We put the measures in place and check that they work." },
      { title: "Support", text: "We help your team with technical issues and keep the measures up to date, on terms we agree together." },
    ],
    services: ["Account and access security, including multi-factor sign-in", "Backup and recovery planning", "Device protection and update management", "Network security configuration", "Technical support and troubleshooting", "Staff awareness on everyday security"],
    applications: ["Securing staff accounts and email", "Setting up reliable backups", "Reviewing an existing setup", "Ongoing technical support"],
    cta: "Want a clearer picture of your security?",
  },
  "digital-and-creative-solutions": {
    headline: "Brand, web and marketing that help people find and trust you",
    intro: "A brand people recognise, a website that works, and marketing that brings the right people to you. Planned together with the rest of your technology.",
    problem: [
      "An outdated look, a website that is hard to update, and marketing that is difficult to measure.",
      "When these are handled by different vendors, the message drifts and the results are hard to see.",
    ],
    why: "A consistent brand and a fast, clear website make every other investment work harder, and plain reporting shows what is actually bringing customers in.",
    approach: [
      { title: "Understand", text: "We learn who you serve and what makes you different." },
      { title: "Define", text: "We shape the positioning, message and visual direction." },
      { title: "Create", text: "We design the identity, build the website, and produce the content." },
      { title: "Launch and grow", text: "We launch, run campaigns, and report on what is working." },
    ],
    services: ["Brand strategy and visual identity", "Logo, guidelines and brand assets", "Websites and landing pages", "Online stores", "Search engine optimisation and content", "Social media and digital campaigns", "Creative, media and video production"],
    applications: ["Launching a new business or product", "Refreshing an outdated brand", "Rebuilding a website", "Starting or improving digital marketing"],
    cta: "Ready to build a brand that stands out?",
  },
};

/** Process page: the document's six-step version. The quote turnaround in days is held until confirmed. */
export const processFull = [
  { title: "Discover", text: "We start with a conversation about your goals, your customers and your challenges.", provide: "Your idea, goals and any existing materials.", receive: "A clear summary of the problem and a recommended approach." },
  { title: "Quote and plan", text: "We prepare a custom quote with scope, timeline and milestones.", receive: "A written proposal." },
  { title: "Design", text: "We create wireframes, prototypes or brand concepts so you can see and react before anything is built.", receive: "Designs and a chance to give feedback." },
  { title: "Build", text: "We develop and test in stages, with regular demos so there are no surprises.", receive: "Progress updates and working previews." },
  { title: "Launch", text: "We test thoroughly, launch securely, and make sure your team knows how to use what we built.", receive: "A live product and handover documents." },
  { title: "Support and grow", text: "We stay available for support, improvements and growth.", receive: "Ongoing help on the terms we agree together." },
];

export const engagementModels = [
  { title: "Project", text: "A defined scope with a start and an end, such as a website, an application or a brand identity." },
  { title: "Ongoing partnership", text: "A monthly arrangement for continued development, support or marketing." },
  { title: "Product services", text: "Demonstrations and plans for OrgaviaHR." },
];

export const values = [
  { title: "Clarity", text: "We explain things plainly and keep you informed." },
  { title: "Quality", text: "We build things that work and look right." },
  { title: "Ownership", text: "We treat your project like our own, as we do with OrgaviaHR." },
  { title: "Partnership", text: "We succeed when you succeed." },
];

export const founders = [
  { name: "Paul Adeleye", role: "Co-founder and Chief Technology Officer" },
  { name: "Samuel Alabi", role: "Co-founder and Chief Operating Officer" },
];
