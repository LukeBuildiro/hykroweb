"use client";

import { useMemo, useState } from "react";
import type { Vehicle } from "@/lib/types";
import { brands } from "@/lib/brands";
import VehicleCard from "./VehicleCard";

type Sort = "doporucene" | "cena-asc" | "cena-desc" | "rok-desc";

export default function VehicleList({ vehicles, showConditionFilter }: { vehicles: Vehicle[]; showConditionFilter?: boolean }) {
  const [brand, setBrand] = useState("");
  const [cond, setCond] = useState("");
  const [berths, setBerths] = useState(0);
  const [sort, setSort] = useState<Sort>("doporucene");

  const brandOptions = useMemo(() => brands.filter((b) => vehicles.some((v) => v.brand === b.key)), [vehicles]);

  const list = useMemo(() => {
    const out = vehicles.filter((v) => (!brand || v.brand === brand) && (!cond || v.condition === cond) && v.berths >= berths);
    if (sort === "cena-asc") out.sort((a, b) => a.price - b.price);
    if (sort === "cena-desc") out.sort((a, b) => b.price - a.price);
    if (sort === "rok-desc") out.sort((a, b) => b.year - a.year);
    return out;
  }, [vehicles, brand, cond, berths, sort]);

  const sel = "h-11 rounded-full border border-sand-200 bg-sand-50 px-4 text-sm font-medium text-navy-900 focus:border-brand-500 focus:outline-none";

  return (
    <div>
      <div className="flex flex-wrap items-center gap-3 rounded-[28px] bg-white p-3 shadow-lg shadow-navy-900/5 ring-1 ring-navy-900/5">
        <label className="sr-only" htmlFor="f-brand">Značka</label>
        <select id="f-brand" className={sel} value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="">Všechny značky</option>
          {brandOptions.map((b) => <option key={b.key} value={b.key}>{b.name}</option>)}
        </select>
        {showConditionFilter && (
          <>
            <label className="sr-only" htmlFor="f-cond">Stav</label>
            <select id="f-cond" className={sel} value={cond} onChange={(e) => setCond(e.target.value)}>
              <option value="">Nové i ojeté</option>
              <option value="new">Nové</option>
              <option value="used">Ojeté</option>
            </select>
          </>
        )}
        <label className="sr-only" htmlFor="f-berths">Počet míst na spaní</label>
        <select id="f-berths" className={sel} value={berths} onChange={(e) => setBerths(Number(e.target.value))}>
          <option value={0}>Libovolný počet lůžek</option>
          <option value={2}>2 a více lůžek</option>
          <option value={4}>4 a více lůžek</option>
          <option value={5}>5 a více lůžek</option>
        </select>
        <label className="sr-only" htmlFor="f-sort">Řazení</label>
        <select id="f-sort" className={`${sel} sm:ml-auto`} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
          <option value="doporucene">Doporučené</option>
          <option value="cena-asc">Od nejlevnějšího</option>
          <option value="cena-desc">Od nejdražšího</option>
          <option value="rok-desc">Nejnovější ročník</option>
        </select>
      </div>
      <p className="mt-4 text-sm text-slate-500" aria-live="polite">Zobrazeno {list.length} z {vehicles.length} vozů</p>
      {list.length ? (
        <div className="mt-4 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((v, i) => <VehicleCard key={v.id} v={v} priority={i < 3} />)}
        </div>
      ) : (
        <p className="mt-6 rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-600">Tomuto výběru teď neodpovídá žádný vůz. Zkuste filtr upravit, nebo nám zavolejte a vůz vám najdeme.</p>
      )}
    </div>
  );
}
