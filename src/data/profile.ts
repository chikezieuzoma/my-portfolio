// Edit personal details, availability and contact information here.
export const profile = {
  displayName: " Chikezie Jeremiah Uzoma",
  fullName: "Chikezie Jeremiah Uzoma",
  title: "Full-Stack Developer | AI Application Developer",
  location: "Abuja, Nigeria",
  timezone: "West Africa Time (UTC+1)",
  // Set NEXT_PUBLIC_CONTACT_EMAIL in .env.local and in your hosting settings.
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: "+234 706 634 0970",
  linkedin: "https://www.linkedin.com/in/chikezie-jeremiah",
  photo: "/images/profile/jeremiah-uzoma.jpg",
  availability: {
    show: true,
    headline: "Available for select opportunities",
    detail: "Open to remote collaboration",
  },
};

export const seo = {
  title:
    "Chikezie Jeremiah Uzoma | Full-Stack Developer & AI Application Developer",
  description:
    "Chikezie Jeremiah Uzoma is a Full-Stack Developer and AI Application Developer building scalable web applications, SaaS platforms, enterprise systems and AI-powered digital solutions using React, Next.js, Node.js and TypeScript.",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
