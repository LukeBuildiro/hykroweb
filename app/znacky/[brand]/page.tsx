import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { brands, getBrand } from "@/lib/brands";
import { queryVehicles } from "@/lib/inventory";
import { pageMeta } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import VehicleList from "@/components/VehicleList";
import Faq from "@/components/Faq";
import ContactCta from "@/components/ContactCta";

type Props = { params: Promise<{ brand: string }> };

export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.key }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const b = getBrand((await params).brand);
  if (!b) return {};
  return pageMeta({ title: b.title, description: b.description, path: `/znacky/${b.key}/` });
}

export default async function BrandPage({ params }: Props) {
  const b = getBrand((await params).brand);
  if (!b) notFound();
  const vehicles = await queryVehicles({ brand: b.key });
  return (
    <>
      <PageHero title={`${b.name} – karavany a obytné vozy`} lead={b.intro[0]} crumbs={[{ name: "Značky", href: "/znacky/" }, { name: b.name, href: `/znacky/${b.key}/` }]} image={vehicles[0]?.images[0]} />
      <section className="py-14">
        <div className="container-x grid gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="prose-hykro">
            <h2 className="mt-0!">{b.name} v Hykru</h2>
            {b.intro.slice(1).map((p) => <p key={p}>{p}</p>)}
            <p>Země původu: {b.country}. V nabídce: {b.types}.</p>
          </div>
          <ul className="space-y-3 rounded-3xl bg-sand-50 p-6">
            <li className="text-sm font-bold uppercase tracking-wider text-navy-900">Proč {b.name}</li>
            {b.highlights.map((h) => <li key={h} className="flex gap-2 text-slate-700"><span className="text-brand-600" aria-hidden>✓</span>{h}</li>)}
          </ul>
        </div>
      </section>
      <section className="pb-16">
        <div className="container-x">
          <h2 className="h-section mb-6">{b.name} skladem</h2>
          {vehicles.length ? <VehicleList vehicles={vehicles} showConditionFilter /> : <p className="rounded-3xl border border-dashed border-slate-300 p-10 text-center text-slate-600">Vozy {b.name} vám rádi nabídneme na objednávku. Zavolejte nám a probereme modely a dodací lhůty.</p>}
        </div>
      </section>
      {b.faq && <Faq items={b.faq} title={`Časté dotazy ke značce ${b.name}`} />}
      <ContactCta />
    </>
  );
}
