"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

const types = [
  { label: "Obytnou dodávku", value: "obytne-dodavky" },
  { label: "Obytný vůz", value: "obytne-vozy" },
  { label: "Alkovnu", value: "obytne-vozy/alkovny" },
  { label: "Polointegrál", value: "obytne-vozy/polointegrovane" },
  { label: "Integrál", value: "obytne-vozy/integrovane" },
  { label: "Karavan", value: "karavany" },
];
const usedMap: Record<string, string> = { "obytne-dodavky": "ojete-vozy/obytne-dodavky", karavany: "ojete-vozy/karavany" };

export default function HeroFinder() {
  const router = useRouter();
  const [type, setType] = useState("obytne-vozy");
  const [cond, setCond] = useState("all");

  function go(e: React.FormEvent) {
    e.preventDefault();
    let path = type;
    if (cond === "used") path = usedMap[type] ?? "ojete-vozy/obytne-vozy";
    router.push(`/${path}/`);
  }

  const sel = "w-full appearance-none bg-transparent py-1 text-lg font-semibold text-white focus:outline-none [&>option]:text-navy-900";
  return (
    <form onSubmit={go} className="glass flex flex-col gap-2 rounded-[28px] p-2 shadow-2xl shadow-navy-950/40 sm:flex-row sm:items-center">
      <label className="flex-1 rounded-[22px] px-5 py-3 transition hover:bg-white/10">
        <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">Hledám</span>
        <select className={sel} value={type} onChange={(e) => setType(e.target.value)}>
          {types.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </label>
      <span className="hidden h-10 w-px bg-white/20 sm:block" />
      <label className="flex-1 rounded-[22px] px-5 py-3 transition hover:bg-white/10">
        <span className="block text-[11px] font-bold uppercase tracking-[0.18em] text-white/60">Stav</span>
        <select className={sel} value={cond} onChange={(e) => setCond(e.target.value)}>
          <option value="all">Nové i ojeté</option>
          <option value="used">Jen ojeté</option>
        </select>
      </label>
      <button type="submit" className="btn-primary h-14 shrink-0 rounded-[22px] px-8">Zobrazit vozy</button>
    </form>
  );
}
