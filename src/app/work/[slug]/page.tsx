import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const url = `/work/${p.slug}`;
  const image = { url: p.shots[0].src, width: p.shots[0].width, height: p.shots[0].height, alt: p.shots[0].alt };
  return {
    title: `${p.name} case study`,
    description: p.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", title: `${p.name} | ${profile.displayName}`, description: p.summary, url, images: [image] },
    twitter: { card: "summary_large_image", title: p.name, description: p.summary, images: [image.url] },
  };
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];
  const facts = [["Role", p.role], ["Organisation", p.organisation], ["Duration", p.period]].filter((f): f is [string, string] => Boolean(f[1]));
  const h2 = "text-2xl font-semibold";

  return (
    <article className="shell py-12 md:py-16">
      <Link href="/#work" className="link text-sm text-mute">Back to all work</Link>
      <p className="mt-8" style={{ color: p.accent }}>{p.kind}</p>
      <h1 className="mt-3 max-w-4xl text-[clamp(2.3rem,6vw,4.2rem)] font-bold leading-[1.05]">{p.name}</h1>
      <p className="mt-5 max-w-2xl text-lg text-mute">{p.summary}</p>
      <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-4 border-y py-5" style={{ borderColor: p.accent }}>
        {facts.map(([k, v]) => <div key={k}><dt className="text-sm text-mute">{k}</dt><dd>{v}</dd></div>)}
      </dl>

      <div className="mx-auto mt-10 max-w-5xl"><Gallery shots={p.shots} preload /></div>

      <div className="mt-16 grid gap-14 lg:grid-cols-[1.6fr_1fr]">
        <div className="min-w-0 space-y-12">
          <section><h2 className={h2}>The problem</h2><p className="mt-4 max-w-prose text-lg leading-relaxed text-mute">{p.problem}</p></section>
          <section>
            <h2 className={h2}>{p.contributionsTitle ?? "My contributions"}</h2>
            <ul className="mt-4">{p.contributions.map((c) => <li key={c} className="border-b border-line py-3">{c}</li>)}</ul>
          </section>
          {p.note && <p className="border-l-2 pl-4 text-mute" style={{ borderColor: p.accent }}>{p.note}</p>}
        </div>
        <aside className="min-w-0 space-y-10">
          {p.features && <div><h2 className={h2}>Features</h2><ul className="mt-4 space-y-2 text-mute">{p.features.map((f) => <li key={f}>{f}</li>)}</ul></div>}
          {p.stack && <div><h2 className={h2}>Technology</h2><ul className="mt-4 flex flex-wrap gap-2">{p.stack.map((t) => <li key={t} className="rounded border border-line px-3 py-1 text-sm">{t}</li>)}</ul></div>}
          {p.links && <div><h2 className={h2}>Platform links</h2><ul className="mt-4 space-y-3">{p.links.map((l) => <li key={l.url}><a className="link" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>)}</ul></div>}
        </aside>
      </div>

      <nav aria-label="More work" className="mt-20 border-t border-line pt-8">
        <p className="text-sm text-mute">Next project</p>
        <Link href={`/work/${next.slug}`} className="font-display text-3xl hover:text-lime">{next.name}</Link>
        <p className="mt-6"><Link href="/#contact" className="btn btn-primary">Discuss a similar project</Link></p>
      </nav>
    </article>
  );
}
