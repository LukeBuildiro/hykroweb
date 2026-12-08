import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getAllVehicles, getVehicle, queryVehicles } from "@/lib/inventory";
import { formatNumber, formatPrice, vehicleName, vehicleTypeLabel, vehicleUrl } from "@/lib/format";
import { categoryLabels } from "@/lib/categories";
import { getBrand } from "@/lib/brands";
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

export default async function VehiclePage({ params }: Props) {
  const v = await getVehicle((await params).slug);
  if (!v) notFound();
  const name = vehicleName(v);
  const brand = getBrand(v.brand);
  const cat = categoryLabels[v.category];
  const listPath = v.condition === "new" ? cat.path : "/ojete-vozy/";
  const discount = v.originalPrice && v.originalPrice > v.price ? v.originalPrice - v.price : 0;
  const similar = (await queryVehicles({ categories: [v.category] })).filter((x) => x.id !== v.id).slice(0, 3);

  const specs: [string, string | undefined][] = [
    ["Stav", v.condition === "new" ? "nový" : "ojetý"],
    ["Typ", cat.singular],
    ["Značka", brand?.name],
    ["Rok výroby", String(v.year)],
    ["Najeto", v.mileageKm ? `${formatNumber(v.mileageKm)} km` : undefined],
    ["Míst k sezení", v.seats ? String(v.seats) : undefined],
    ["Míst na spaní", String(v.berths)],
    ["Délka", `${formatNumber(v.lengthCm)} cm`],
    ["Celková hmotnost", v.maxWeightKg ? `${formatNumber(v.maxWeightKg)} kg` : undefined],
    ["Podvozek", v.chassis],
    ["Motor", v.engine],
    ["Převodovka", v.transmission],
    ["Palivo", v.fuel],
    ["Skladové číslo", v.id],
  ];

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
      <section className="container-x grid gap-10 py-8 lg:grid-cols-[1.4fr_1fr]">
        <Gallery images={v.images} alt={name} />
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">{cat.singular} · {v.condition === "new" ? "nový vůz" : "ojetý vůz"} · {v.year}</p>
          <h1 className="mt-3 font-display text-4xl font-light leading-tight tracking-tight text-navy-900 sm:text-5xl">{name}</h1>
          <div className="mt-6 rounded-[28px] bg-white p-7 shadow-xl shadow-navy-900/5 ring-1 ring-navy-900/5">
            {discount > 0 && <p className="text-slate-400 line-through">{formatPrice(v.originalPrice!)}</p>}
            <p className="font-display text-5xl font-light text-navy-900">{formatPrice(v.price)}</p>
            <p className="text-sm text-slate-500">cena včetně 21 % DPH</p>
            {discount > 0 && <p className="mt-3 inline-block rounded-full bg-green-50 px-3 py-1 text-sm font-bold text-green-700">Sleva {formatPrice(discount)}</p>}
            <p className="mt-4 text-sm text-slate-600">Financování od 5,6 % ročně nebo cashback 20 000 Kč. <Link href="/financovani/" className="font-semibold text-brand-600 underline">Spočítat splátky</Link></p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a href="#poptavka" className="btn-primary flex-1">Mám zájem o vůz</a>
              <a href={company.phoneHref} className="btn-dark flex-1">{company.phone}</a>
            </div>
            {v.tour360 && <a href={v.tour360} target="_blank" rel="noopener" className="btn-outline mt-3 w-full">Virtuální prohlídka 360°</a>}
          </div>
          <ul className="mt-6 grid grid-cols-2 gap-3 text-sm">
            <li className="rounded-2xl border border-slate-200 p-4"><span className="block text-slate-500">Na spaní</span><strong className="text-lg text-navy-900">{v.berths} osob</strong></li>
            <li className="rounded-2xl border border-slate-200 p-4"><span className="block text-slate-500">Délka</span><strong className="text-lg text-navy-900">{formatNumber(v.lengthCm / 100)} m</strong></li>
            {v.seats ? <li className="rounded-2xl border border-slate-200 p-4"><span className="block text-slate-500">K sezení</span><strong className="text-lg text-navy-900">{v.seats} osob</strong></li> : null}
            {v.mileageKm ? <li className="rounded-2xl border border-slate-200 p-4"><span className="block text-slate-500">Najeto</span><strong className="text-lg text-navy-900">{formatNumber(v.mileageKm)} km</strong></li> : <li className="rounded-2xl border border-slate-200 p-4"><span className="block text-slate-500">Rok</span><strong className="text-lg text-navy-900">{v.year}</strong></li>}
          </ul>
        </div>
      </section>

      <section className="container-x grid gap-10 pb-16 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <h2 className="font-display text-3xl font-normal text-navy-900">O voze</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-slate-700">
            {v.description ??
              `${name} je ${v.condition === "new" ? "nový" : "ojetý"} ${cat.singular.toLowerCase()} z roku ${v.year} s ${v.berths} místy na spaní a délkou ${formatNumber(v.lengthCm / 100)} m${v.chassis ? ` na podvozku ${v.chassis}` : ""}. Vůz si můžete prohlédnout v našem areálu v Praze-Řeporyjích. Rádi vám ho ukážeme, vysvětlíme ovládání a připravíme nabídku financování nebo výkupu vašeho stávajícího vozu.`}
          </p>
          <h3 className="mt-10 text-xl font-bold text-navy-900">Výbava</h3>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {v.features.map((f) => (
              <li key={f} className="flex gap-2 text-slate-700"><span className="text-brand-600" aria-hidden>✓</span>{f}</li>
            ))}
          </ul>
          <h3 className="mt-10 text-xl font-bold text-navy-900">Technické parametry</h3>
          <table className="mt-4 w-full text-left text-[15px]">
            <tbody>
              {specs.filter(([, val]) => val).map(([k, val]) => (
                <tr key={k} className="border-b border-slate-200"><th className="w-1/2 py-3 font-medium text-slate-500">{k}</th><td className="py-3 font-semibold text-navy-900">{val}</td></tr>
              ))}
            </tbody>
          </table>
          {brand && <p className="mt-6 text-slate-600">Více o značce: <Link href={`/znacky/${brand.key}/`} className="font-semibold text-brand-600 underline">{brand.name}</Link></p>}
        </div>
        <aside id="poptavka" className="h-fit scroll-mt-28 rounded-[28px] bg-white p-7 shadow-xl shadow-navy-900/5 ring-1 ring-navy-900/5 lg:sticky lg:top-28">
          <h2 className="text-xl font-extrabold text-navy-900">Domluvte si prohlídku</h2>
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
