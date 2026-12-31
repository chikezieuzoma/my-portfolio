import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import Skills from "@/components/Skills";
import SystemMap from "@/components/SystemMap";
import Work from "@/components/Work";
import { about, certifications, education, experience, services } from "@/data/content";
import { profile, seo, siteUrl } from "@/data/profile";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.fullName,
  alternateName: profile.displayName,
  jobTitle: ["Full-Stack Developer", "AI Application Developer"],
  description: seo.description,
  url: siteUrl,
  image: `${siteUrl}${profile.photo}`,
  ...(profile.email && { email: `mailto:${profile.email}` }),
  telephone: profile.phone,
  address: { "@type": "PostalAddress", addressLocality: "Abuja", addressCountry: "NG" },
  sameAs: [profile.linkedin],
  alumniOf: education.map((e) => ({ "@type": "CollegeOrUniversity", name: e.place })),
  knowsAbout: ["React", "Next.js", "TypeScript", "Node.js", "NestJS", "PostgreSQL", "AI application integration"],
};

export default function Home() {
  const enabled = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />

      <section id="home" className="shell grid items-center gap-12 py-14 lg:grid-cols-[1fr_1.1fr] lg:py-24">
        <div className="min-w-0">
          {profile.availability.show && (
            <p className="rise flex items-center gap-2 text-sm text-lime"><span className="size-2 rounded-full bg-lime" />{profile.availability.headline}</p>
          )}
          <h1 className="rise mt-5 text-[clamp(2.6rem,6vw,4.4rem)] font-bold leading-[1.02]" style={{ animationDelay: ".1s" }}>I build digital products that solve <span className="whitespace-nowrap">real-world</span> problems.</h1>
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-mute" style={{ animationDelay: ".2s" }}>
            I&apos;m {profile.displayName}, a Full-Stack Developer and AI Application Developer. I combine strong backend engineering with thoughtful frontend experiences to turn complex business requirements into reliable software.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
            <Link href="/#work" className="btn btn-primary">Explore my work</Link>
            <Link href="/#contact" className="btn">Let&apos;s talk</Link>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <Image src={profile.photo} alt={`Portrait of ${profile.displayName}`} width={64} height={64} preload className="rounded-full border-2 border-lime" />
            <p className="text-sm text-mute"><span className="block text-paper">{profile.location}</span>{profile.availability.detail}, {profile.timezone}</p>
          </div>
        </div>
        <SystemMap />
      </section>

      <section id="about" className="border-t border-line py-24">
        <div className="shell grid gap-12 md:grid-cols-[14rem_1fr]">
          <div>
            <Image src={profile.photo} alt={`${profile.fullName}, software developer in Abuja`} width={100} height={100} className="rounded-md" />
            <h2 className="mt-5 text-3xl font-semibold">About me</h2>
          </div>
          <div className="max-w-3xl">
            <p className="reveal font-display text-2xl leading-snug md:text-3xl">{about[about.length - 1]}</p>
            <div className="mt-10 space-y-4 text-lg leading-relaxed text-mute">
              {about.slice(0, -1).map((p) => <p key={p}>{p}</p>)}
            </div>
          </div>
        </div>
      </section>

      <Work />
      <Skills />

      <section id="experience" className="shell py-24">
        <h2 className="text-4xl font-semibold md:text-5xl">Experience</h2>
        <ol className="mt-10">
          {experience.map((job) => (
            <li key={job.org} className="border-t border-line">
              <Link href={job.href} className="group grid gap-1 py-6 md:grid-cols-[14rem_1fr] md:gap-8">
                <span className="text-sm tabular-nums text-mute">{job.period}</span>
                <span><span className="block font-display text-2xl group-hover:text-lime">{job.role}</span><span className="text-mute">{job.org}</span></span>
              </Link>
            </li>
          ))}
        </ol>

        <h2 className="mt-20 text-3xl font-semibold">Education and certifications</h2>
        <div className="mt-8 grid gap-10 md:grid-cols-2">
          <ul className="space-y-6">
            {education.map((e) => (
              <li key={e.title}><h3 className="text-lg font-semibold">{e.title}</h3><p className="text-mute">{e.place}, {e.year}</p><p className="text-mute">{e.result}</p></li>
            ))}
          </ul>
          <ul>{certifications.map((c) => <li key={c} className="border-b border-line py-3 text-mute">{c}</li>)}</ul>
        </div>
      </section>

      <section id="services" className="bg-paper py-24 text-ink">
        <div className="shell">
          <h2 className="max-w-2xl text-4xl font-semibold md:text-5xl">What I can do for your business</h2>
          <dl className="mt-12 grid gap-x-12 md:grid-cols-2">
            {services.map(([name, text]) => (
              <div key={name} className="border-t border-ink/20 py-6"><dt className="font-display text-xl font-semibold">{name}</dt><dd className="mt-2 text-ink/70">{text}</dd></div>
            ))}
          </dl>
          <Link href="/#contact" className="btn mt-8 border-ink bg-ink text-paper">Discuss your project</Link>
        </div>
      </section>

      <section id="contact" className="shell grid gap-12 py-24 lg:grid-cols-2">
        <div className="min-w-0">
          <h2 className="text-4xl font-semibold md:text-5xl">Have a project in mind? Let&apos;s build something meaningful.</h2>
          <p className="mt-6 max-w-lg text-lg text-mute">Whether you&apos;re building a new product, improving an existing platform or looking for an experienced developer to join your team, I&apos;d be happy to discuss how I can contribute.</p>
          <dl className="mt-10 space-y-4">
            {profile.email && <div><dt className="text-sm text-mute">Email</dt><dd><a className="link break-all text-xl" href={`mailto:${profile.email}`}>{profile.email}</a></dd></div>}
            <div><dt className="text-sm text-mute">Phone</dt><dd><a className="link text-xl" href={`tel:${profile.phone.replace(/\s/g, "")}`}>{profile.phone}</a></dd></div>
            <div><dt className="text-sm text-mute">LinkedIn</dt><dd><a className="link break-all" href={profile.linkedin} target="_blank" rel="noopener noreferrer">linkedin.com/in/chikezie-jeremiah</a></dd></div>
            <div><dt className="text-sm text-mute">Location</dt><dd>{profile.location}</dd></div>
          </dl>
        </div>
        <ContactForm enabled={enabled} />
      </section>
    </>
  );
}
