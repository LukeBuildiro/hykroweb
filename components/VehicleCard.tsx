import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BedDouble, Calendar, Cog, Gauge, Rotate3d, Ruler, Sparkles, Tag, Users, Weight } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { Vehicle } from "@/lib/types";
import { img } from "@/lib/img";
import { formatNumber, formatPrice, monthlyPayment, vehicleName, vehicleTypeLabel, vehicleUrl } from "@/lib/format";
import { getBrand } from "@/lib/brands";

const badgeText = { akce: "Akce", skladem: "Skladem", demo: "Předváděcí", novinka: "Novinka" } as const;

function Spec({ icon: Icon, value, label }: { icon: LucideIcon; value: string; label: string }) {
  return (
    <li className="flex flex-col items-center gap-1 rounded-2xl bg-sand-50 px-2 py-3 text-center ring-1 ring-sand-100" title={label}>
      <Icon className="h-[18px] w-[18px] text-brand-600" strokeWidth={1.8} aria-hidden />
      <span className="text-sm font-bold leading-none text-navy-900">{value}</span>
      <span className="text-[10.5px] font-medium uppercase tracking-wide text-slate-500">{label}</span>
    </li>
  );
}

export default function VehicleCard({ v, priority }: { v: Vehicle; priority?: boolean }) {
  const name = vehicleName(v);
  const discount = v.originalPrice && v.originalPrice > v.price ? v.originalPrice - v.price : 0;
  const isCaravan = v.category.startsWith("karavany");
  const specs: { icon: LucideIcon; value: string; label: string }[] = [
    { icon: BedDouble, value: String(v.berths), label: "lůžka" },
  ];
  if (v.seats) specs.push({ icon: Users, value: String(v.seats), label: "místa" });
  specs.push({ icon: Ruler, value: `${formatNumber(v.lengthCm / 100)} m`, label: "délka" });
  if (v.condition === "used" && v.mileageKm) specs.push({ icon: Gauge, value: `${formatNumber(Math.round(v.mileageKm / 1000))} tis.`, label: "km" });
  else if (isCaravan && v.maxWeightKg) specs.push({ icon: Weight, value: `${formatNumber(v.maxWeightKg)}`, label: "kg" });
  else if (v.transmission) specs.push({ icon: Cog, value: v.transmission === "automatická" ? "Auto" : "Manuál", label: "převod." });
  else specs.push({ icon: Calendar, value: String(v.year), label: "rok" });
  const shown = specs.slice(0, 4);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[28px] bg-white text-slate-800 ring-1 ring-navy-900/5 transition duration-500 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-navy-900/15">
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-b from-[#eceae6] to-[#dcd9d3]">
        <Image src={img(v.images[0])} alt={`${name} (${v.year})`} fill sizes="(min-width:1280px) 400px, (min-width:640px) 50vw, 85vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]" priority={priority} />
        <div className="absolute inset-x-0 top-0 flex flex-wrap gap-1.5 p-4">
          {v.badges?.map((b) => (
            <span key={b} className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider backdrop-blur-md ${b === "akce" ? "bg-sunset-500 text-white" : "bg-white/85 text-navy-900"}`}>
              {b === "akce" ? <Tag className="h-3 w-3" aria-hidden /> : b === "novinka" ? <Sparkles className="h-3 w-3" aria-hidden /> : null}
              {badgeText[b]}
            </span>
          ))}
        </div>
        {v.tour360 && (
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-navy-950/75 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
            <Rotate3d className="h-3.5 w-3.5" aria-hidden /> 360°
          </span>
        )}
        <span className="absolute bottom-4 left-4 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold text-navy-900 backdrop-blur-md">
          {v.condition === "new" ? "Nový vůz" : "Ojetý vůz"} · {v.year}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-brand-600">{vehicleTypeLabel(v)}</p>
        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-navy-900 sm:text-[22px]">
          <Link href={vehicleUrl(v)} className="after:absolute after:inset-0 after:content-['']">
            <span className="text-slate-500">{getBrand(v.brand)?.name}</span> {v.model}
          </Link>
        </h3>
        <ul className={`mb-6 mt-4 grid gap-2 ${shown.length === 4 ? "grid-cols-4" : "grid-cols-3"}`}>
          {shown.map((s) => <Spec key={s.label} {...s} />)}
        </ul>
        <div className="mt-auto flex items-end justify-between gap-3 border-t border-dashed border-sand-200 pt-5">
          <div>
            {discount > 0 && (
              <p className="flex items-center gap-2 text-sm">
                <span className="text-slate-400 line-through">{formatPrice(v.originalPrice!)}</span>
                <span className="rounded-full bg-sunset-500/10 px-2 py-0.5 text-xs font-bold text-sunset-500">−{formatPrice(discount)}</span>
              </p>
            )}
            <p className="text-2xl font-extrabold tracking-tight text-navy-900">{formatPrice(v.price)}</p>
            <p className="text-xs text-slate-500">s DPH · splátka od {formatPrice(monthlyPayment(v.price))}/měs.</p>
          </div>
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white transition group-hover:bg-accent-500 group-hover:text-navy-950" aria-hidden>
            <ArrowUpRight className="h-5 w-5" />
          </span>
        </div>
      </div>
    </article>
  );
}
