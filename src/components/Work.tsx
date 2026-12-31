import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import { earlierWork, projects, type Project } from "@/data/projects";

function Meta({ p }: { p: Project }) {
  return (
    <>
      <p className="text-sm" style={{ color: p.accent }}>{p.kind}</p>
      <h3 className="mt-2 text-3xl font-semibold md:text-4xl">{p.name}</h3>
      <p className="mt-2 text-sm text-mute">{p.role}{p.period ? `, ${p.period}` : ""}</p>
      <p className="mt-4 max-w-prose leading-relaxed text-mute">{p.summary}</p>
    </>
  );
}

const Study = ({ p }: { p: Project }) => (
  <Link href={`/work/${p.slug}`} className="btn mt-6">Read the case study<span className="sr-only">: {p.name}</span></Link>
);

function Cover({ p }: { p: Project }) {
  const s = p.shots[0];
  return (
    <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="group relative block aspect-[16/10] overflow-hidden rounded-md border border-line bg-graphite">
      <Image src={s.src} alt="" fill sizes="(min-width: 768px) 700px, 100vw" className="object-contain p-3 transition-transform duration-500 group-hover:scale-[1.04]" />
    </Link>
  );
}

export default function Work() {
  const [cipmn, property, verify, greenlit, herspace, farm, school] = projects;
  return (
    <section id="work" className="shell py-24">
      <h2 className="text-4xl font-semibold md:text-6xl">Selected work</h2>
      <p className="mt-4 max-w-xl text-mute">Real interfaces from platforms I have worked on, each with my role stated plainly.</p>

      <article className="reveal mt-14 border-t-2 border-lime pt-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div className="min-w-0">
            <Meta p={cipmn} />
            <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {cipmn.stack?.slice(0, 6).map((t) => <li key={t} className="border-b border-line pb-0.5">{t}</li>)}
            </ul>
            <Study p={cipmn} />
          </div>
          <Gallery shots={cipmn.shots} />
        </div>
      </article>

      {[property, verify].map((p, n) => (
        <article key={p.slug} className="reveal mt-24 grid items-center gap-8 lg:grid-cols-5">
          <div className={`min-w-0 lg:col-span-2 ${n ? "lg:order-2" : ""}`}><Meta p={p} /><Study p={p} /></div>
          <div className="min-w-0 lg:col-span-3"><Cover p={p} /></div>
        </article>
      ))}

      <article className="reveal mt-24"><Cover p={greenlit} /><div className="mt-6"><Meta p={greenlit} /><Study p={greenlit} /></div></article>

      <article className="reveal mt-24 grid items-center gap-8 rounded-2xl bg-[#2a1d24] p-6 md:grid-cols-2 md:p-12">
        <div className="min-w-0"><Meta p={herspace} /><Study p={herspace} /></div>
        <div className="grid grid-cols-2 items-start gap-3">
          {herspace.shots.slice(0, 2).map((s, n) => (
            <Image key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 768px) 270px, 45vw" className={`h-auto w-full rounded-xl ${n ? "mt-8" : ""}`} />
          ))}
        </div>
      </article>

      <div className="mt-24 grid gap-14 md:grid-cols-2">
        {[farm, school].map((p) => (
          <article key={p.slug} className="reveal min-w-0"><Cover p={p} /><div className="mt-6"><Meta p={p} /><Study p={p} /></div></article>
        ))}
      </div>

      <div id="earlier" className="mt-24 scroll-mt-24">
        <h3 className="text-2xl font-semibold">Earlier professional work</h3>
        {earlierWork.map((w) => (
          <article key={w.organisation} className="mt-6 grid gap-4 border-t border-line pt-6 md:grid-cols-2">
            <div>
              <h4 className="text-xl font-semibold">{w.name}</h4>
              <p className="mt-1 text-sm text-mute">{w.role}, {w.organisation}</p>
              <p className="text-sm text-mute">{w.period}</p>
            </div>
            <div className="text-mute">
              <p>{w.summary}</p>
              <ul className="mt-2 list-disc pl-5">{w.points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
