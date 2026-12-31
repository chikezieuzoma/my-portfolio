"use client";

import Image from "next/image";
import { Expand, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Shot } from "@/data/projects";

export default function Gallery({ shots, preload = false }: { shots: Shot[]; preload?: boolean }) {
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const shot = shots[i];
  return (
    <div className="min-w-0">
      <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge: ${shot.alt}`} className="relative block aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-graphite">
        <Image key={shot.src} src={shot.src} alt={shot.alt} fill preload={preload} sizes="(min-width: 1024px) 760px, 100vw" className="rise object-contain p-2" style={shot.width < 400 ? { objectFit: "none" } : undefined} />
        <span className="absolute bottom-3 right-3 rounded bg-ink/90 p-2"><Expand size={16} aria-hidden="true" /></span>
      </button>
      {shots.length > 1 && (
        <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Screenshots">
          {shots.map((s, n) => (
            <button key={s.src} type="button" aria-pressed={n === i} onClick={() => setI(n)} className={`min-h-11 rounded border px-3 text-sm ${n === i ? "border-paper bg-paper text-ink" : "border-line text-mute hover:text-paper"}`}>
              {s.label}
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} aria-label={shot.alt} onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="m-auto w-[min(96vw,87rem)] rounded-md border border-line bg-graphite p-2 text-paper backdrop:bg-black/85">
        <form method="dialog" className="mb-2 flex items-center justify-between gap-3">
          <span className="pl-2 text-sm text-mute">{shot.alt}</span>
          <button className="grid size-11 shrink-0 place-items-center" aria-label="Close"><X /></button>
        </form>
        <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes="96vw" className="mx-auto h-auto max-h-[80vh] w-auto max-w-full" />
      </dialog>
    </div>
  );
}
