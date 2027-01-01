export const about = [
  "I'm a Full-Stack Developer with over six years of experience building web applications, enterprise platforms, CRM systems and API-driven digital products.",
  "My work spans frontend engineering, backend architecture, database design, API development, third-party integrations and cloud deployment.",
  "I enjoy solving complex engineering problems and building software that makes business operations more efficient, improves user experiences and creates measurable value.",
  "Beyond traditional software development, I have experience integrating AI capabilities into applications, creating intelligent workflows and exploring practical ways AI can improve digital products.",
  "I believe great software is not just about writing code. It is about understanding problems, designing thoughtful solutions and delivering systems that people can depend on.",
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Express.js",
      "REST API development",
      "GraphQL",
      "API integration",
    ],
  },
  {
    group: "Frontend",
    items: ["React", "Next.js", "HTML5", "CSS3", "Responsive web development"],
  },
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "PHP", "Python", "SQL"],
  },
  {
    group: "Data",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Prisma",
      "Relational database design",
      "Query optimisation",
    ],
  },
  {
    group: "Cloud and DevOps",
    items: [
      "AWS EC2",
      "AWS S3",
      "AWS RDS",
      "Docker",
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Application deployment",
    ],
  },
  {
    group: "AI integration",
    items: [
      "OpenAI API",
      "AI provider integration",
      "Prompt-based application workflows",
    ],
  },
  { group: "Payments and sign-in", items: ["Paystack", "Stripe", "Auth0"] },
  {
    group: "Practices",
    items: [
      "Agile/Scrum",
      "Automated testing",
      "Code reviews",
      "Technical documentation",
      "Mentoring",
    ],
  },
];

export const experience = [
  {
    role: "Backend Lead",
    org: "Chartered Institute of Project Managers of Nigeria (CIPMN)",
    period: "Dec 2024 – Present",
    href: "/work/cipmn-crm",
  },
  {
    role: "IT Consultant / Full-Stack Developer",
    org: "Osas & Oseji Estate Surveyors & Valuers",
    period: "Feb 2026 – Dec 2026",
    href: "/work/property-management",
  },
  {
    role: "Full-Stack Developer",
    org: "Greenlit Protocol, New York, USA",
    period: "Oct 2022 – Sep 2024",
    href: "/work/greenlit-protocol",
  },
  {
    role: "Web Developer",
    org: "Harmony Investment and Property Development Company (HIPDC)",
    period: "Nov 2018 – Jun 2022",
    href: "/#earlier",
  },
  {
    role: "Freelance Software Developer",
    org: "AcuteOptions Limited",
    period: "Nov 2015 – Aug 2017",
    href: "/#earlier",
  },
  {
    role: "Freelance Web Developer",
    org: "St. Mary & Alfred School",
    period: "Oct 2014 – Sep 2015",
    href: "/work/school-portal",
  },
];

export const education = [
  {
    title: "B.Sc. Computer Science",
    place: "Dominican University, Ibadan",
    year: "2026",
    result: "CGPA 3.7/5.0, Second Class Upper (2:1)",
  },
  {
    title: "HND, Electrical/Electronics Engineering",
    place: "Imo State Polytechnic, Nigeria",
    year: "2014",
    result: "CGPA 3.12/4.00, Upper Credit",
  },
];

export const certifications = [
  "Chartered Member, Chartered Institute of Project Managers of Nigeria (CIPMN)",
  "Oracle Certified Professional, Java SE 6 Programmer",
  "SCJP, Web Component Development",
  "IT Fundamental",
];

export const services = [
  [
    "Full-stack web development",
    "Modern, scalable and responsive web applications, from frontend to backend.",
  ],
  [
    "Custom software development",
    "Business-specific software that solves operational challenges.",
  ],
  [
    "SaaS and enterprise platforms",
    "Scalable platforms, dashboards, management systems and business applications.",
  ],
  [
    "Backend and API development",
    "Robust backend services, REST APIs, database structures and integrations.",
  ],
  [
    "AI application integration",
    "AI APIs and intelligent workflows built into practical business applications.",
  ],
  [
    "CRM and business management",
    "Systems that help you manage customers, operations, users and workflows.",
  ],
  [
    "Cloud deployment",
    "Deploying and maintaining applications with cloud services and modern workflows.",
  ],
  [
    "Database design and optimisation",
    "Maintainable database structures with faster data access and better performance.",
  ],
] as const;
