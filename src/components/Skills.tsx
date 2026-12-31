"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { skills } from "@/data/content";

export default function Skills() {
  const [i, setI] = useState(0);
  return (
    <section id="skills" className="bg-graphite py-24">
      <div className="shell">
        <h2 className="text-4xl font-semibold md:text-5xl">Technical skills</h2>
        <div className="mt-10 grid gap-8 md:grid-cols-[18rem_1fr]">
          <div role="group" aria-label="Skill categories" className="grid grid-cols-2 content-start gap-2 md:grid-cols-1 md:gap-0">
            {skills.map((s, n) => (
              <button key={s.group} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-12 border-b px-1 py-2 text-left ${n === i ? "border-lime text-paper" : "border-line text-mute hover:text-paper"}`}>
                {s.group}
              </button>
            ))}
          </div>
          <div aria-live="polite" className="min-w-0">
            {/* Every group stays in the HTML so search engines can read it. */}
            {skills.map((s, n) => (
              <motion.ul key={s.group} hidden={n !== i} initial={false} animate={{ opacity: n === i ? 1 : 0, x: n === i ? 0 : 16 }} aria-label={s.group}>
                {s.items.map((item) => <li key={item} className="border-b border-line py-3 font-display text-2xl md:text-3xl">{item}</li>)}
              </motion.ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
