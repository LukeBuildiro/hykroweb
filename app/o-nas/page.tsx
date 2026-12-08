import Image from "next/image";
import { pageMeta } from "@/lib/meta";
import { img, photos } from "@/lib/img";
import { company } from "@/lib/site";
import PageHero from "@/components/PageHero";
import ContactCta from "@/components/ContactCta";

export const metadata = pageMeta({
  title: "O nás – Hykro, průkopník karavaningu v Česku od roku 1996",
  description: "Hykro prodává a servisuje karavany a obytné vozy od roku 1996. Přes 2 500 prodaných vozů, moderní areál v Praze-Řeporyjích a součást skupiny HAVEX group.",
  path: "/o-nas/",
  image: photos.about1,
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="Karavaningem žijeme od roku 1996" lead="Byli jsme u prvních obytných vozů a karavanů dovezených do Česka. Dnes patříme k největším prodejcům a servisům v zemi." crumbs={[{ name: "O nás", href: "/o-nas/" }]} image={photos.heroAreal} />
      <section className="py-16">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="prose-hykro">
            <h2 className="mt-0!">Třicet let zkušeností</h2>
            <p>Prodejem, půjčováním a servisem obytných aut a přívěsů se zabýváme od roku {company.founded}. Za tu dobu jsme prodali přes 2 500 vozů a navázali úzkou spolupráci se všemi významnými evropskými výrobci.</p>
            <p>V moderním areálu v Praze 5 – Řeporyjích vybíráte z vozů značek Knaus, Weinsberg, Carado, La Strada, Bravia, Tabbert, Fendt a švédské prémiové značky Kabe.</p>
            <p>Od konce roku 2023 jsme součástí automotive skupiny {company.group}, která nám dává stabilní zázemí a možnost nabídnout i osobní a užitkové vozy.</p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="relative aspect-[3/4] overflow-hidden rounded-3xl"><Image src={img(photos.about1)} alt="Prodejní areál Hykro" fill sizes="25vw" className="object-cover" /></div>
            <div className="relative mt-10 aspect-[3/4] overflow-hidden rounded-3xl"><Image src={img(photos.about2)} alt="Obytné vozy v areálu Hykro" fill sizes="25vw" className="object-cover" /></div>
          </div>
        </div>
      </section>
      <section className="bg-navy-900 py-16 text-white">
        <div className="container-x grid gap-8 md:grid-cols-3">
          {[
            ["Vše na jednom místě", "Vůz u nás koupíte, vybavíte, pojistíte a necháte servisovat. Záruční i pozáruční servis, náhradní díly i montáž příslušenství."],
            ["Profesionální tým", "Naši technici a prodejci se pravidelně školí u výrobců. Rozumíme tomu, co prodáváme, protože karavaning sami žijeme."],
            ["Dlouhodobé vztahy", "Zákazníci se k nám vracejí pro druhý i třetí vůz. Férové jednání je pro nás důležitější než jeden rychlý obchod."],
          ].map(([t, d]) => (
            <div key={t}>
              <h2 className="text-2xl font-extrabold">{t}</h2>
              <p className="mt-3 text-white/75">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <ContactCta title="Přijeďte se podívat" text={`Najdete nás v ulici ${company.street}, ${company.city}, kousek od Pražského okruhu. Prodej má otevřeno ${company.hoursSales}.`} />
    </>
  );
}
