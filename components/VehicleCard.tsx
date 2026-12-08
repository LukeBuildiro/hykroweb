import Image from "next/image";
import Link from "next/link";
import type { Vehicle } from "@/lib/types";
import { img } from "@/lib/img";
import { formatNumber, formatPrice, vehicleName, vehicleTypeLabel, vehicleUrl } from "@/lib/format";

const badgeText = { akce: "Akce", skladem: "Skladem", demo: "Předváděcí", novinka: "Novinka" } as const;

export default function VehicleCard({ v, priority }: { v: Vehicle; priority?: boolean }) {
  const name = vehicleName(v);
  const discount = v.originalPrice && v.originalPrice > v.price ? v.originalPrice - v.price : 0;
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-navy-900/10">
      <Link href={vehicleUrl(v)} className="relative block aspect-[4/3] overflow-hidden bg-sand-100" aria-label={name}>
        <Image src={img(v.images[0])} alt={`${name} (${v.year})`} fill sizes="(min-width:1280px) 400px, (min-width:768px) 50vw, 100vw" className="object-cover transition duration-500 group-hover:scale-105" priority={priority} />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {v.badges?.map((b) => (
            <span key={b} className={`rounded-full px-2.5 py-1 text-xs font-bold ${b === "akce" ? "bg-accent-500 text-navy-950" : "bg-white/90 text-navy-900"}`}>{badgeText[b]}</span>
          ))}
        </div>
        {v.tour360 && <span className="absolute bottom-3 right-3 rounded-full bg-navy-900/85 px-2.5 py-1 text-xs font-bold text-white">360° prohlídka</span>}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{vehicleTypeLabel(v)} · {v.condition === "new" ? "nový" : "ojetý"} · {v.year}</p>
        <h3 className="mt-1 text-lg font-extrabold leading-snug text-navy-900">
          <Link href={vehicleUrl(v)} className="hover:text-brand-600">{name}</Link>
        </h3>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-600">
          {v.seats ? <li>{v.seats} {v.seats >= 5 ? "míst" : "místa"} k sezení</li> : null}
          <li>{v.berths} {v.berths >= 5 ? "míst" : "místa"} na spaní</li>
          <li>délka {formatNumber(v.lengthCm / 100)} m</li>
          {v.mileageKm ? <li>{formatNumber(v.mileageKm)} km</li> : null}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div>
            {discount > 0 && <p className="text-sm text-slate-400 line-through">{formatPrice(v.originalPrice!)}</p>}
            <p className="text-xl font-extrabold text-navy-900">{formatPrice(v.price)}</p>
            <p className="text-xs text-slate-500">včetně DPH</p>
          </div>
          {discount > 0 && <span className="rounded-full bg-green-50 px-2.5 py-1 text-xs font-bold text-green-700">Ušetříte {formatPrice(discount)}</span>}
        </div>
      </div>
    </article>
  );
}
