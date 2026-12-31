// Add, remove or edit projects here. Order controls the order on the site.
export type Shot = { src: string; alt: string; label: string; width: number; height: number };
export type Project = {
  slug: string; name: string; kind: string; role: string; period?: string; organisation?: string;
  summary: string; problem: string; contributions: string[]; contributionsTitle?: string;
  features?: string[]; stack?: string[]; links?: { label: string; url: string }[];
  note?: string; accent: string; shots: Shot[];
};

const shot = (path: string, label: string, alt: string, width: number, height: number): Shot => ({
  src: `/images/${path}`, label, alt, width, height,
});

export const projects: Project[] = [
  {
    slug: "cipmn-crm",
    name: "CIPMN Integrated CRM Platform",
    kind: "Enterprise CRM and membership management",
    role: "Backend Lead",
    period: "December 2024 to present",
    organisation: "Chartered Institute of Project Managers of Nigeria",
    summary: "Four connected portals for an institute's administrators, individual members, corporate members and Approved Training Providers.",
    problem: "One institute serves four very different audiences. Each needs its own workspace and permissions, while applications, renewals, upgrades and licensing have to work consistently underneath.",
    contributions: [
      "Lead backend engineering for the multi-portal CRM platform.",
      "Design, build and maintain backend services and REST APIs.",
      "Implement backend workflows for membership applications, renewals, upgrades and licensing.",
      "Work on role-based access control and user management.",
      "Design database models and maintain data persistence.",
      "Work with AWS RDS and S3.",
      "Maintain delivery workflows using GitHub Actions and CI/CD practices.",
      "Contribute to backend architecture, integrations and maintainable engineering standards.",
    ],
    stack: ["NestJS", "Node.js", "TypeScript", "Prisma", "PostgreSQL", "AWS RDS", "AWS S3", "REST APIs", "GitHub Actions", "CI/CD"],
    links: [
      { label: "Administrative portal", url: "https://admin.cipmn.gov.ng" },
      { label: "Members portal", url: "https://app.cipmn.gov.ng" },
      { label: "Corporate members portal", url: "https://corporate-members.cipmn.gov.ng" },
      { label: "Training providers portal", url: "https://atp.cipmn.gov.ng" },
    ],
    note: "My role is backend leadership. The screenshots show the platform's interfaces, taken from its development environment; I do not claim to have designed every screen.",
    accent: "#b9f24a",
    shots: [
      shot("cipmn/cipmn-member.jpg", "Members", "CIPMN members dashboard listing events and exams", 1400, 645),
      shot("cipmn/cipmn-admin.jpg", "Administration", "CIPMN administrative portal dashboard", 1400, 637),
      shot("cipmn/cipmn-corporate.jpg", "Corporate", "CIPMN corporate members portal with staff and project totals", 1400, 640),
      shot("cipmn/cipmn-atp.jpg", "Training providers", "CIPMN Approved Training Provider portal with training calendar", 1400, 642),
      shot("cipmn/cipmn-training.jpg", "Member training", "CIPMN member training dashboard with course modules", 1400, 630),
    ],
  },
  {
    slug: "property-management",
    name: "Osas & Oseji Property Management",
    kind: "Property management platform",
    role: "IT Consultant / Full-Stack Developer",
    period: "February 2026 to December 2026",
    organisation: "Osas & Oseji Estate Surveyors & Valuers",
    summary: "A platform built and deployed to support a real estate firm's property operations.",
    problem: "Property work spreads across records, people and recurring tasks. The firm needed one digital place to support its real estate operations and property-related workflows.",
    contributions: [
      "Built and deployed the property management platform.",
      "Developed the digital platform supporting property management and real estate operations.",
      "Contributed to the firm's broader business technology and digital presence initiatives.",
    ],
    links: [{ label: "Visit app.osasoseji.com", url: "https://app.osasoseji.com/" }],
    accent: "#5fd6a2",
    shots: [
      shot("osas-oseji/property-dashboard.jpg", "Dashboard", "Property management dashboard showing branches, properties, units and tenants", 1400, 645),
      shot("osas-oseji/property-login.jpg", "Sign in", "Property management platform sign-in page", 1400, 642),
    ],
  },
  {
    slug: "report-verification",
    name: "Valuation Report Verification",
    kind: "Digital verification platform",
    role: "IT Consultant / Full-Stack Developer",
    organisation: "Osas & Oseji Estate Surveyors & Valuers",
    summary: "QR-code verification that lets anyone check a property valuation report is authentic.",
    problem: "A valuation report carries financial weight, so the person holding it needs a quick, trustworthy way to confirm the firm really issued it.",
    contributions: [
      "Built and deployed the valuation report verification platform.",
      "Developed the public-facing verification experience.",
      "Developed the administrative interface for managing verification operations.",
      "Contributed to the firm's digital technology initiatives.",
    ],
    links: [{ label: "Visit verification.osasoseji.com", url: "https://verification.osasoseji.com/" }],
    accent: "#e8a0a8",
    shots: [
      shot("osas-oseji/verification-public.jpg", "Public check", "Public page for confirming a valuation report's authenticity", 1400, 653),
      shot("osas-oseji/verification-dash.jpg", "Admin dashboard", "Verification admin dashboard with certificate and scan statistics", 1400, 652),
      shot("osas-oseji/verification-login.jpg", "Admin sign in", "Verification administrator sign-in page", 1400, 642),
    ],
  },
  {
    slug: "greenlit-protocol",
    name: "Greenlit Protocol",
    kind: "Intellectual property rights and licensing marketplace",
    role: "Full-Stack Developer",
    period: "October 2022 to September 2024",
    organisation: "Greenlit Protocol, New York, USA",
    summary: "International product development on a marketplace for digital media intellectual property.",
    problem: "Managing media intellectual property involves rights, licensing and collaborators, so the product has to stay responsive and dependable as data grows.",
    contributions: [
      "Developed responsive frontend interfaces using React and Next.js.",
      "Integrated frontend applications with backend APIs.",
      "Contributed to Python API development.",
      "Implemented automated unit and integration tests.",
      "Optimised server-side logic and database performance for media intellectual property management workflows.",
    ],
    stack: ["React", "Next.js", "TypeScript", "JavaScript", "Python", "Node.js", "REST APIs", "Git", "Automated testing"],
    accent: "#8ab8ff",
    shots: [
      shot("greenlit/greenlit-dashboard.jpg", "Dashboard", "Greenlit project dashboard with funding, views and projects", 1251, 874),
      shot("greenlit/greenlit-overview.png", "Overview", "Greenlit product overview graphic", 160, 90),
    ],
  },
  {
    slug: "herspace",
    name: "HerSpace",
    kind: "AI-supported emotional wellness platform",
    role: "Academic full-stack project",
    summary: "A gentle digital companion for African female adolescents, with chat, mood tracking and private journaling.",
    problem: "The project explores how technology and AI can offer accessible emotional wellness support through guided digital interactions.",
    contributionsTitle: "How the AI fits in",
    contributions: [
      "An AI chatbot, connected through AI APIs, provides the conversational support.",
      "Predefined safety responses sit alongside the AI for sensitive moments.",
    ],
    features: ["AI chatbot", "Mood tracking", "Private journaling", "Emotional insights", "Predefined safety responses"],
    stack: ["React", "NestJS", "TypeScript", "PostgreSQL", "Prisma", "AI APIs"],
    note: "HerSpace is an academic project. It is not clinically validated therapy and does not provide medical diagnosis.",
    accent: "#ff9d8f",
    shots: [
      shot("herspace/herspace-1.jpg", "Welcome", "HerSpace welcome screen", 691, 849),
      shot("herspace/herspace-2.jpg", "Home", "HerSpace home screen with mood, journal and chat shortcuts", 724, 828),
      shot("herspace/herspace-3.jpg", "Sign up", "HerSpace account creation screen", 505, 832),
    ],
  },
  {
    slug: "farm-story",
    name: "Farm Story",
    kind: "Agricultural platform prototype",
    role: "Product development project",
    summary: "A prototype for farm administration and farmer information management.",
    problem: "Farmer records and service requests need to be easy to find, assign and follow up.",
    contributionsTitle: "What the prototype shows",
    contributions: [
      "An overview of farmers, acreage, coffee production estimates and service requests.",
      "Farmers grouped by county, with farms plotted on a map.",
      "A searchable, filterable farmer registry with CSV export.",
      "Agronomist assignment with a status timeline for each service request.",
    ],
    note: "Prototype with demonstration access, not a claimed production deployment.",
    accent: "#d9c27a",
    shots: [
      shot("farm-story/farm-story-1.jpg", "Overview", "Farm Story administrator overview with farm map", 1366, 1119),
      shot("farm-story/farm-story-2.jpg", "Service request", "Farm Story service request with agronomist assignment and timeline", 1280, 1141),
      shot("farm-story/farm-story-3.jpg", "Farmers", "Farm Story searchable farmer registry", 1280, 900),
    ],
  },
  {
    slug: "school-portal",
    name: "St. Mary & Alfred School Portal",
    kind: "School management portal",
    role: "Freelance Web Developer",
    period: "October 2014 to September 2015",
    summary: "A portal supporting a school's academic and administrative activities.",
    problem: "Academic and administrative tasks needed one shared system, with access matched to each user's role.",
    contributions: ["Role-based access.", "Fee payment functionality.", "Notifications.", "Report generation."],
    stack: ["PHP", "React"],
    accent: "#ffc85a",
    shots: [shot("school/school-portal.jpg", "Sign in", "School portal sign-in page", 1400, 650)],
  },
];

export const earlierWork = [
  {
    name: "Business and property web platforms",
    organisation: "Harmony Investment and Property Development Company (HIPDC)",
    role: "Web Developer",
    period: "November 2018 to June 2022",
    summary: "Developed and maintained business websites and web applications with React, Next.js and Node.js.",
    points: ["Improved checkout and backend processes.", "Contributed to a reported 35% increase in user engagement.", "Trained junior developers on company systems and development standards."],
  },
  {
    name: "ERP solutions",
    organisation: "AcuteOptions Limited",
    role: "Freelance Software Developer",
    period: "November 2015 to August 2017",
    summary: "Developed enterprise resource planning solutions with Node.js, React and PHP.",
    points: ["Built responsive user interfaces.", "Optimised backend operations, contributing to a reported 15% reduction in downtime."],
  },
];
