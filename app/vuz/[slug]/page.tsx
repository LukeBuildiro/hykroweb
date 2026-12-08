import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  BadgeCheck, Banknote, BedDouble, Calendar, CarFront, Cog, Fuel, Gauge, Hash, Info, Layers, MapPin, Phone, RefreshCw,
  Rotate3d, Ruler, Tag, Truck, Users, Weight, Wrench, type LucideIcon,
} from "lucide-react";
import { getAllVehicles, getVehicle, queryVehicles } from "@/lib/inventory";
import { formatNumber, formatPrice, monthlyPayment, vehicleName, vehicleTypeLabel, vehicleUrl } from "@/lib/format";
import { categoryLabels } from "@/lib/categories";
import { getBrand } from "@/lib/brands";
import { featureMeta, groupOrder, type FeatureGroup } from "@/lib/features";
import { img } from "@/lib/img";
import { pageMeta } from "@/lib/meta";
import { company, SITE_URL, salesTeam } from "@/lib/site";
import { orgId } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import VehicleCard from "@/components/VehicleCard";
import JsonLd from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getAllVehicles()).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = await getVehicle((await params).slug);
  if (!v) return {};
  const name = vehicleName(v);
  const cond = v.condition === "new" ? "Nový" : "Ojetý";
  return pageMeta({
    title: `${name} ${v.year} – ${cond.toLowerCase()} ${vehicleTypeLabel(v).toLowerCase()} za ${formatPrice(v.price)} | Hykro`,
    description: `${cond} ${vehicleTypeLabel(v).toLowerCase()} ${name}, rok ${v.year}, ${v.berths} míst na spaní, délka ${formatNumber(v.lengthCm / 100)} m${v.mileageKm ? `, ${formatNumber(v.mileageKm)} km` : ""}. Cena ${formatPrice(v.price)} s DPH. Skladem v Praze, financování a výkup na protiúčet.`,
    path: vehicleUrl(v),
    image: v.images[0],
  });
}

function SpecTile({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string }) {
  return (
    <li className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-navy-900/5">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sand-100 text-navy-900">
        <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden />
      </span>
      <span>
        <span className="block text-xs font-medium uppercase tracking-wider text-slate-500">{label}</span>
        <span className="block font-display text-lg font-bold text-navy-900">{value}</span>
      </span>
    </li>
  );
}

export default async function VehiclePage({ params }: Props) {
  const v = await getVehicle((await params).slug);
  if (!v) notFound();
  const name = vehicleName(v);
  const brand = getBrand(v.brand);
  const cat = categoryLabels[v.category];
  const listPath = v.condition === "new" ? cat.path : "/ojete-vozy/";
  const discount = v.originalPrice && v.originalPrice > v.price ? v.originalPrice - v.price : 0;
  const similar = (await queryVehicles({ categories: [v.category] })).filter((x) => x.id !== v.id).slice(0, 3);

  const keySpecs: { icon: LucideIcon; label: string; value: string }[] = [
    { icon: BedDouble, label: "Míst na spaní", value: String(v.berths) },
    ...(v.seats ? [{ icon: Users, label: "Míst k sezení", value: String(v.seats) }] : []),
    { icon: Ruler, label: "Délka", value: `${formatNumber(v.lengthCm / 100)} m` },
    v.mileageKm ? { icon: Gauge, label: "Najeto", value: `${formatNumber(v.mileageKm)} km` } : { icon: Calendar, label: "Rok výroby", value: String(v.year) },
    ...(v.transmission ? [{ icon: Cog, label: "Převodovka", value: v.transmission }] : []),
    ...(v.chassis ? [{ icon: Truck, label: "Podvozek", value: v.chassis }] : v.maxWeightKg ? [{ icon: Weight, label: "Hmotnost", value: `${formatNumber(v.maxWeightKg)} kg` }] : []),
  ].slice(0, 6);

  const specGroups: { title: string; rows: { icon: LucideIcon; k: string; val?: string }[] }[] = [
    {
      title: "Základní údaje",
      rows: [
        { icon: BadgeCheck, k: "Stav", val: v.condition === "new" ? "Nový vůz" : "Ojetý vůz" },
        { icon: Layers, k: "Typ", val: cat.singular },
        { icon: Tag, k: "Značka a řada", val: [brand?.name, v.series].filter(Boolean).join(" · ") },
        { icon: Calendar, k: "Rok výroby", val: String(v.year) },
        { icon: Gauge, k: "Najeto", val: v.mileageKm ? `${formatNumber(v.mileageKm)} km` : undefined },
        { icon: Hash, k: "Skladové číslo", val: v.id },
      ],
    },
    {
      title: "Rozměry a kapacita",
      rows: [
        { icon: Ruler, k: "Délka", val: `${formatNumber(v.lengthCm)} cm` },
        { icon: Ruler, k: "Šířka", val: v.widthCm ? `${formatNumber(v.widthCm)} cm` : undefined },
        { icon: Ruler, k: "Výška", val: v.heightCm ? `${formatNumber(v.heightCm)} cm` : undefined },
        { icon: Weight, k: "Celková hmotnost", val: v.maxWeightKg ? `${formatNumber(v.maxWeightKg)} kg` : undefined },
        { icon: Users, k: "Míst k sezení", val: v.seats ? String(v.seats) : undefined },
        { icon: BedDouble, k: "Míst na spaní", val: String(v.berths) },
      ],
    },
    {
      title: "Podvozek a motor",
      rows: [
        { icon: Truck, k: "Podvozek", val: v.chassis },
        { icon: CarFront, k: "Motor", val: v.engine },
        { icon: Cog, k: "Převodovka", val: v.transmission },
        { icon: Fuel, k: "Palivo", val: v.fuel },
      ],
    },
  ].map((g) => ({ ...g, rows: g.rows.filter((r) => r.val) })).filter((g) => g.rows.length);

  const grouped = new Map<FeatureGroup, { label: string; icon: LucideIcon }[]>();
  for (const f of v.features) {
    const m = featureMeta(f);
    grouped.set(m.group, [...(grouped.get(m.group) ?? []), { label: f, icon: m.icon }]);
  }

  const schema = {
    "@context": "https://schema.org",
    "@type": ["Product", "Vehicle"],
    name,
    brand: { "@type": "Brand", name: brand?.name },
    model: v.model,
    vehicleModelDate: String(v.year),
    productionDate: String(v.year),
    itemCondition: v.condition === "new" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
    bodyType: cat.singular,
    ...(v.mileageKm ? { mileageFromOdometer: { "@type": "QuantitativeValue", value: v.mileageKm, unitCode: "KMT" } } : {}),
    ...(v.seats ? { seatingCapacity: v.seats } : {}),
    ...(v.transmission ? { vehicleTransmission: v.transmission } : {}),
    ...(v.fuel ? { fuelType: v.fuel } : {}),
    image: v.images.map(img),
    sku: v.id,
    url: `${SITE_URL}${vehicleUrl(v)}`,
    offers: {
      "@type": "Offer",
      price: v.price,
      priceCurrency: "CZK",
      availability: v.badges?.includes("skladem") ? "https://schema.org/InStock" : "https://schema.org/PreOrder",
      itemCondition: v.condition === "new" ? "https://schema.org/NewCondition" : "https://schema.org/UsedCondition",
      seller: { "@id": orgId },
      url: `${SITE_URL}${vehicleUrl(v)}`,
    },
  };

  return (
    <>
      <div className="container-x pt-8">
        <Breadcrumbs items={[{ name: v.condition === "new" ? cat.plural : "Ojeté vozy", href: listPath }, { name, href: vehicleUrl(v) }]} />
      </div>

      {/* HORNÍ ČÁST */}
      <section className="container-x grid gap-10 py-8 lg:grid-cols-[1.45fr_1fr]">
        <Gallery images={v.images} alt={name} />
        <div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-semibold text-white">{v.condition === "new" ? "Nový vůz" : "Ojetý vůz"}</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 ring-1 ring-navy-900/10">{cat.singular}</span>
            {v.badges?.includes("skladem") && <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-600/20">Skladem v Praze</span>}
            {v.badges?.includes("demo") && <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-navy-900 ring-1 ring-navy-900/10">Předváděcí</span>}
          </div>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight text-navy-900 sm:text-5xl">
            <span className="text-slate-400">{brand?.name}</span> {v.model}
          </h1>
          <p className="mt-2 text-slate-500">Modelový rok {v.year}{v.chassis ? ` · ${v.chassis}` : ""}</p>

          <div className="mt-6 rounded-[24px] bg-white p-6 shadow-xl shadow-navy-900/5 ring-1 ring-navy-900/5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                {discount > 0 && <p className="text-sm text-slate-400 line-through">{formatPrice(v.originalPrice!)}</p>}
                <p className="font-display text-4xl font-extrabold text-navy-900">{formatPrice(v.price)}</p>
                <p className="text-sm text-slate-500">cena včetně 21 % DPH</p>
              </div>
              {discount > 0 && <span className="rounded-xl bg-sunset-500 px-3 py-2 text-sm font-bold text-white">Ušetříte {formatPrice(discount)}</span>}
            </div>
            <div className="mt-5 flex items-center gap-3 rounded-2xl bg-sand-50 p-4">
              <Banknote className="h-6 w-6 shrink-0 text-brand-600" strokeWidth={1.6} aria-hidden />
              <p className="text-sm text-slate-700">
                Splátka od <strong className="text-navy-900">{formatPrice(monthlyPayment(v.price))}/měs.</strong>
                <span className="block text-xs text-slate-500">akontace 30 %, 60 měsíců, úrok od 5,6 % · <Link href="/financovani/" className="underline">podrobnosti</Link></span>
              </p>
            </div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <a href="#poptavka" className="btn-primary">Mám zájem o vůz</a>
              <a href={company.phoneHref} className="btn-dark"><Phone className="h-4 w-4" aria-hidden /> {company.phone}</a>
            </div>
            {v.tour360 && (
              <a href={v.tour360} target="_blank" rel="noopener" className="btn-outline mt-3 w-full"><Rotate3d className="h-4 w-4" aria-hidden /> Virtuální prohlídka 360°</a>
            )}
          </div>

          <ul className="mt-5 grid gap-2 text-sm text-slate-600">
            <li className="flex items-center gap-3"><Wrench className="h-4 w-4 text-brand-600" aria-hidden /> Předprodejní servis a předání s instruktáží</li>
            <li className="flex items-center gap-3"><RefreshCw className="h-4 w-4 text-brand-600" aria-hidden /> Výkup vašeho vozu na protiúčet s bonusem až 20 000 Kč</li>
            <li className="flex items-center gap-3"><MapPin className="h-4 w-4 text-brand-600" aria-hidden /> K prohlídce v Praze 5 – Řeporyjích</li>
          </ul>
        </div>
      </section>

      {/* KLÍČOVÉ PARAMETRY */}
      <section className="container-x pb-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {keySpecs.map((s) => <SpecTile key={s.label} {...s} />)}
        </ul>
      </section>

      <section className="container-x grid gap-10 py-12 lg:grid-cols-[1.45fr_1fr]">
        <div className="space-y-14">
          {/* POPIS */}
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">O voze</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
              {v.description ??
                `${name} je ${v.condition === "new" ? "nový" : "ojetý"} ${cat.singular.toLowerCase()} z roku ${v.year} s ${v.berths} místy na spaní a délkou ${formatNumber(v.lengthCm / 100)} m${v.chassis ? ` na podvozku ${v.chassis}` : ""}. Vůz si můžete prohlédnout v našem areálu v Praze-Řeporyjích. Rádi vám ho ukážeme, vysvětlíme ovládání a připravíme nabídku financování nebo výkupu vašeho stávajícího vozu.`}
            </p>
          </div>

          {/* VÝBAVA */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">Výbava</h2>
              <span className="text-sm text-slate-500">{v.features.length} položek</span>
            </div>
            <div className="mt-6 space-y-6">
              {groupOrder.filter((g) => grouped.has(g)).map((g) => (
                <div key={g}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">{g}</h3>
                  <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                    {grouped.get(g)!.map(({ label, icon: Icon }) => (
                      <li key={label} className="flex items-center gap-3 rounded-2xl bg-white p-3 pr-4 ring-1 ring-navy-900/5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                          <Icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
                        </span>
                        <span className="text-[15px] font-medium text-slate-800 first-letter:uppercase">{label}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="mt-5 flex items-start gap-2 text-sm text-slate-500"><Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Kompletní seznam výbavy vám rádi pošleme. Výbava se může lišit podle konkrétního vozu.</p>
          </div>

          {/* PARAMETRY */}
          <div>
            <h2 className="font-display text-2xl font-bold text-navy-900 sm:text-3xl">Technické parametry</h2>
            <div className="mt-6 grid gap-5 md:grid-cols-2">
              {specGroups.map((g) => (
                <div key={g.title} className="rounded-[24px] bg-white p-6 ring-1 ring-navy-900/5 [&:last-child:nth-child(odd)]:md:col-span-2">
                  <h3 className="font-display text-lg font-bold text-navy-900">{g.title}</h3>
                  <dl className="mt-4 divide-y divide-sand-100">
                    {g.rows.map(({ icon: Icon, k, val }) => (
                      <div key={k} className="flex items-center justify-between gap-4 py-3">
                        <dt className="flex items-center gap-3 text-[15px] text-slate-500"><Icon className="h-4 w-4 text-slate-400" strokeWidth={1.8} aria-hidden />{k}</dt>
                        <dd className="text-right text-[15px] font-semibold text-navy-900 first-letter:uppercase">{val}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
            {brand && (
              <Link href={`/znacky/${brand.key}/`} className="mt-6 flex items-center justify-between rounded-[24px] bg-navy-900 p-6 text-white transition hover:bg-navy-800">
                <span><span className="block text-xs uppercase tracking-[0.16em] text-white/60">Značka</span><span className="font-display text-xl font-bold">Vše o vozech {brand.name}</span></span>
                <span aria-hidden className="text-2xl">→</span>
              </Link>
            )}
          </div>
        </div>

        <aside id="poptavka" className="h-fit scroll-mt-28 rounded-[24px] bg-white p-7 shadow-xl shadow-navy-900/5 ring-1 ring-navy-900/5 lg:sticky lg:top-28">
          <h2 className="font-display text-xl font-bold text-navy-900">Domluvte si prohlídku</h2>
          <p className="mt-2 text-sm text-slate-600">Ozveme se vám nejpozději další pracovní den. Nebo volejte {salesTeam[0].name} na {salesTeam[0].phone}.</p>
          <div className="mt-6">
            <LeadForm topic={`Vůz: ${name} (${v.id})`} defaultMessage={`Dobrý den, mám zájem o vůz ${name} (skladové číslo ${v.id}). Prosím o kontakt.`} submitLabel="Odeslat dotaz" />
          </div>
        </aside>
      </section>

      {similar.length > 0 && (
        <section className="bg-sand-100 py-20">
          <div className="container-x">
            <h2 className="h-section">Podobné vozy</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{similar.map((s) => <VehicleCard key={s.id} v={s} />)}</div>
          </div>
        </section>
      )}
      <JsonLd data={schema} />
    </>
  );
}
