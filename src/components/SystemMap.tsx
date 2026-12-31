"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useState } from "react";
import { projects } from "@/data/projects";

const portals = projects[0].shots.slice(0, 4);

/** Hero centrepiece: the four CIPMN portals wired to one shared backend. */
export default function SystemMap() {
  const [i, setI] = useState(0);
  const shot = portals[i];
  return (
    <figure className="min-w-0">
      <div className="relative aspect-[1400/645] overflow-hidden rounded-md border border-line bg-graphite">
        <motion.div key={shot.src} initial={{ opacity: 0.2, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }} className="absolute inset-0">
          <Image src={shot.src} alt={shot.alt} fill preload={i === 0} sizes="(min-width: 1024px) 640px, 100vw" className="object-cover object-top" />
        </motion.div>
      </div>
      <svg viewBox="0 0 400 60" preserveAspectRatio="none" className="h-12 w-full" aria-hidden="true">
        {[50, 150, 250, 350].map((x, n) => (
          <path key={x} d={`M${x} 60 C ${x} 25, 200 35, 200 0`} fill="none" vectorEffect="non-scaling-stroke" stroke={n === i ? "#b9f24a" : "#46524a"} strokeWidth="1.5" className={n === i ? "wire" : ""} />
        ))}
      </svg>
      <div role="group" aria-label="Choose a CIPMN portal" className="grid grid-cols-4 gap-1.5">
        {portals.map((p, n) => (
          <button key={p.src} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-12 rounded border px-1 py-2 text-xs leading-tight sm:text-sm ${n === i ? "border-lime bg-lime text-ink" : "border-line text-mute hover:text-paper"}`}>
            {p.label}
          </button>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-mute">One backend, four portals: the CIPMN platform, where I&apos;m Backend Lead.</figcaption>
    </figure>
  );
}
