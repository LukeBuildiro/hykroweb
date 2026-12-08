"use client";

import Image from "next/image";
import { useState } from "react";
import { img } from "@/lib/img";

export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div>
      <div className="relative aspect-[4/3] overflow-hidden rounded-3xl bg-sand-100">
        <Image src={img(images[i])} alt={`${alt} – foto ${i + 1}`} fill priority sizes="(min-width:1024px) 60vw, 100vw" className="object-cover" />
        {images.length > 1 && (
          <>
            <button type="button" aria-label="Předchozí fotka" onClick={() => setI((i - 1 + images.length) % images.length)} className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow">‹</button>
            <button type="button" aria-label="Další fotka" onClick={() => setI((i + 1) % images.length)} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-3 shadow">›</button>
            <span className="absolute bottom-3 right-3 rounded-full bg-navy-900/80 px-3 py-1 text-xs font-semibold text-white">{i + 1} / {images.length}</span>
          </>
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2 sm:grid-cols-8">
          {images.map((src, k) => (
            <button key={src} type="button" onClick={() => setI(k)} aria-label={`Zobrazit foto ${k + 1}`} className={`relative aspect-square overflow-hidden rounded-xl ring-2 ${k === i ? "ring-brand-500" : "ring-transparent"}`}>
              <Image src={img(src)} alt="" fill sizes="120px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
