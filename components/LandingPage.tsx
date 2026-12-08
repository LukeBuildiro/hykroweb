import Link from "next/link";
import type { Metadata } from "next";
import { landings } from "@/lib/landings";
import { queryVehicles } from "@/lib/inventory";
import { pageMeta } from "@/lib/meta";
import { SITE_URL } from "@/lib/site";
import { vehicleName, vehicleUrl } from "@/lib/format";
import PageHero from "./PageHero";
import VehicleList from "./VehicleList";
import Faq from "./Faq";
import ContactCta from "./ContactCta";
import JsonLd from "./JsonLd";

export function landingMetadata(key: string): Metadata {
  const l = landings[key];
  return pageMeta({ title: l.title, description: l.description, path: l.path, image: l.image });
}

export default async function LandingPage({ id }: { id: string }) {
  const l = landings[id];
  const vehicles = await queryVehicles(l.query);
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: l.h1,
    numberOfItems: vehicles.length,
    itemListElement: vehicles.map((v, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}${vehicleUrl(v)}`, name: vehicleName(v) })),
  };
  return (
    <>
      <PageHero title={l.h1} lead={l.lead} crumbs={l.crumbs} image={l.image}>
        {l.subnav?.map((s) => (
          <Link key={s.href} href={s.href} className="rounded-full border border-white/30 px-4 py-2 text-sm font-semibold text-white hover:bg-white/10">{s.label}</Link>
        ))}
      </PageHero>
      <section className="py-12">
        <div className="container-x">
          <h2 className="sr-only">Nabídka vozů</h2>
          <VehicleList vehicles={vehicles} showConditionFilter={l.showConditionFilter} />
        </div>
      </section>
      <section className="pb-6">
        <div className="container-x prose-hykro max-w-4xl" dangerouslySetInnerHTML={{ __html: l.body }} />
      </section>
      <Faq items={l.faq} />
      <ContactCta />
      <JsonLd data={itemList} />
    </>
  );
}
