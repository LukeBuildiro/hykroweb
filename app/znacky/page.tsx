import Image from "next/image";
import Link from "next/link";
import { brands } from "@/lib/brands";
import { pageMeta } from "@/lib/meta";
import { img } from "@/lib/img";
import PageHero from "@/components/PageHero";
import ContactCta from "@/components/ContactCta";

export const metadata = pageMeta({
  title: "Značky karavanů a obytných vozů – autorizovaný prodejce | Hykro",
  description: "Autorizovaný prodej a servis značek Carado, Knaus, Weinsberg, Tabbert, Fendt, Kabe, Bravia a La Strada v Praze. Přehled značek a modelů skladem.",
  path: "/znacky/",
});

export default function BrandsPage() {
  return (
    <>
      <PageHero title="Značky karavanů a obytných vozů" lead="Jsme autorizovaným prodejcem a servisem osmi evropských značek. Každá má svůj charakter, rádi vám pomůžeme vybrat tu, která vám sedí." crumbs={[{ name: "Značky", href: "/znacky/" }]} />
      <section className="py-16">
        <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((b) => (
            <Link key={b.key} href={`/znacky/${b.key}/`} className="group flex flex-col rounded-[28px] bg-white ring-1 ring-navy-900/5 p-6 transition hover:shadow-xl hover:shadow-navy-900/10">
              <div className="flex h-16 items-center">
                {b.logo ? <Image src={img(b.logo)} alt={`Logo ${b.name}`} width={160} height={48} className="h-12 w-auto object-contain" /> : <span className="font-display text-3xl font-normal text-navy-900">{b.name}</span>}
              </div>
              <h2 className="mt-4 text-xl font-extrabold text-navy-900 group-hover:text-brand-600">{b.name}</h2>
              <p className="mt-1 text-sm text-slate-500">{b.country} · {b.types}</p>
              <p className="mt-3 text-[15px] text-slate-700">{b.intro[0].split(". ")[0]}.</p>
            </Link>
          ))}
        </div>
      </section>
      <ContactCta />
    </>
  );
}
