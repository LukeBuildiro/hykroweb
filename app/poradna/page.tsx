import Image from "next/image";
import Link from "next/link";
import { guides } from "@/lib/guides";
import { pageMeta } from "@/lib/meta";
import { img } from "@/lib/img";
import PageHero from "@/components/PageHero";
import ContactCta from "@/components/ContactCta";

export const metadata = pageMeta({
  title: "Poradna – jak vybrat a provozovat obytný vůz a karavan | Hykro",
  description: "Praktické návody pro karavanisty: jak vybrat obytný vůz, rozdíly alkovna/polointegrál/integrál, řidičák B a 3,5 t, zazimování, financování a pojištění.",
  path: "/poradna/",
});

export default function GuidesPage() {
  return (
    <>
      <PageHero title="Poradna karavanisty" lead="Za 30 let jsme odpověděli na tisíce otázek. Ty nejčastější jsme sepsali do praktických návodů." crumbs={[{ name: "Poradna", href: "/poradna/" }]} />
      <section className="py-16">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {guides.map((g) => (
            <article key={g.slug} className={`group overflow-hidden rounded-[28px] bg-white ring-1 ring-navy-900/5 ${g.featured ? "md:col-span-2 ring-2 ring-accent-500/60" : ""}`}>
              <Link href={`/poradna/${g.slug}/`}>
                <div className="relative aspect-[16/9]"><Image src={img(g.image)} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" /></div>
                <div className="p-6">
                  {g.featured && <p className="mb-3 inline-flex rounded-full bg-accent-500 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950">Doporučený průvodce · Visibility</p>}
                  <h2 className="font-display text-2xl font-bold leading-snug text-navy-900 group-hover:text-sunset-500">{g.title}</h2>
                  <p className="mt-3 text-[15px] text-slate-600">{g.description}</p>
                  <p className="mt-4 text-sm font-semibold text-brand-600">{g.readingMin} min čtení →</p>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
      <ContactCta title="Nenašli jste odpověď?" text="Zavolejte nebo napište, naši prodejci i servisní technici vám rádi poradí." />
    </>
  );
}
