"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const nav = [["about", "About"], ["work", "Work"], ["skills", "Skills"], ["experience", "Experience"], ["services", "Services"], ["contact", "Contact"]];

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main section[id]").forEach((s) => seen.observe(s));
    return () => seen.disconnect();
  }, [path]);

  useEffect(() => {
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  const current = path.startsWith("/work") ? "work" : active;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/95">
      <div className="shell flex h-16 items-center justify-between">
        <Link href="/" className="font-display text-lg font-bold" onClick={() => setOpen(false)}>
          {profile.displayName}<span className="text-lime">_</span>
        </Link>
        <nav aria-label="Main" className="hidden gap-1 md:flex">
          {nav.map(([id, label]) => (
            <Link key={id} href={`/#${id}`} aria-current={current === id ? "true" : undefined} className={`relative px-3 py-2 text-sm ${current === id ? "text-paper" : "text-mute hover:text-paper"}`}>
              {label}
              {current === id && <motion.span layoutId="nav" className="absolute inset-x-3 bottom-0 h-0.5 bg-lime" />}
            </Link>
          ))}
        </nav>
        <button type="button" className="grid size-11 place-items-center md:hidden" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-line md:hidden">
            <div className="shell py-3">
              {nav.map(([id, label]) => (
                <Link key={id} href={`/#${id}`} onClick={() => setOpen(false)} className="block py-3 text-lg">{label}</Link>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
