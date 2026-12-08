import Image from "next/image";
import Link from "next/link";
import type { Vehicle } from "@/lib/types";
import { img } from "@/lib/img";
import { formatNumber, formatPrice, vehicleName, vehicleTypeLabel, vehicleUrl } from "@/lib/format";
import { getBrand } from "@/lib/brands";

const badgeText = { akce: "Akce", skladem: "Skladem", demo: "Předváděcí", novinka: "Novinka" } as const;

export default function VehicleCard({ v, priority }: { v: Vehicle; priority?: boolean }) {
  const name = vehicleName(v);
  const discount = v.originalPrice && v.originalPrice > v.price ? v.originalPrice - v.price : 0;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white text-slate-800 shadow-[0_1px_0_rgba(6,20,31,0.04)] ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy-900/15">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-[#eceae6] to-[#dcd9d3]">
        <Image src={img(v.images[0])} alt={`${name} (${v.year})`} fill sizes="(min-width:1280px) 400px, (min-width:640px) 50vw, 85vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]" priority={priority} />
        <div className="absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-4">
          {v.badges?.map((b) => (
            <span key={b} className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${b === "akce" ? "bg-sunset-500 text-white" : "bg-white/80 text-navy-900"}`}>{badgeText[b]}</span>
          ))}
        </div>
        {v.tour360 && <span className="absolute bottom-4 right-4 rounded-full bg-navy-950/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">360°</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-slate-400">{vehicleTypeLabel(v)} · {v.condition === "new" ? "nový" : "ojetý"} · {v.year}</p>
        <h3 className="mt-2 font-display text-2xl font-normal leading-tight text-navy-900">
          <Link href={vehicleUrl(v)} className="after:absolute after:inset-0 after:content-['']">
            <span className="text-slate-500">{getBrand(v.brand)?.name}</span> {v.model}
          </Link>
        </h3>
        <ul className="mt-4 flex flex-wrap gap-2 text-[13px] text-slate-600">
          {v.seats ? <li className="rounded-full bg-sand-50 px-3 py-1">{v.seats} {v.seats >= 5 ? "míst" : "místa"} k sezení</li> : null}
          <li className="rounded-full bg-sand-50 px-3 py-1">{v.berths} {v.berths >= 5 ? "míst" : "místa"} na spaní</li>
          <li className="rounded-full bg-sand-50 px-3 py-1">{formatNumber(v.lengthCm / 100)} m</li>
          {v.mileageKm ? <li className="rounded-full bg-sand-50 px-3 py-1">{formatNumber(v.mileageKm)} km</li> : null}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-sand-100 pt-5 mt-6">
          <div>
            {discount > 0 && <p className="text-sm text-slate-400 line-through">{formatPrice(v.originalPrice!)}</p>}
            <p className="text-2xl font-extrabold tracking-tight text-navy-900">{formatPrice(v.price)}</p>
            <p className="text-xs text-slate-500">včetně DPH</p>
          </div>
          {discount > 0 ? (
            <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-bold text-emerald-700">−{formatPrice(discount)}</span>
          ) : (
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-navy-900 text-white transition group-hover:bg-accent-500 group-hover:text-navy-950" aria-hidden>→</span>
          )}
        </div>
      </div>
    </article>
  );
}
