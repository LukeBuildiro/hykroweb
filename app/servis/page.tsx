import Image from "next/image";
import { pageMeta } from "@/lib/meta";
import { img, photos } from "@/lib/img";
import { company } from "@/lib/site";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";
import JsonLd from "@/components/JsonLd";
import { orgId } from "@/lib/schema";

export const metadata = pageMeta({
  title: "Servis karavanů a obytných vozů Praha – autorizovaný servis | Hykro",
  description: "Autorizovaný servis karavanů a obytných vozů v Praze 5. Kontrola těsnosti, servis podvozků Fiat, opravy po pojistných událostech, lakovna a zimní úschova. Objednejte se online.",
  path: "/servis/",
  image: photos.service,
});

const services = [
  { t: "Kontrola těsnosti nástavby", d: "Roční kontrola vlhkosti je podmínkou záruky výrobce. Měříme v desítkách bodů a výsledek zapíšeme do servisní knížky." },
  { t: "Servis podvozků a motorů", d: "Pravidelné prohlídky, výměny olejů, brzdy a geometrie podvozků Fiat Ducato, Ford Transit, VW Crafter i dalších." },
  { t: "Servis obytné části", d: "Topení Truma a Alde, lednice, bojlery, vodní a elektroinstalace, revize plynu a výměny hadic." },
  { t: "Opravy po pojistných událostech", d: "Prohlídka škody, komunikace s pojišťovnou a kompletní oprava nástavby po kroupách, nehodě nebo vandalismu." },
  { t: "Lakovna a laminování", d: "Lakýrnické a laminátové práce, výroba plastových a dřevěných dílů na míru." },
  { t: "Montáž příslušenství", d: "Solární panely, markýzy, nosiče kol, satelity, couvací kamery, movery, klimatizace a autoalarmy." },
  { t: "Originální náhradní díly", d: "Díly pro karavany a obytné vozy přímo od výrobců, včetně objednávek pro jiné servisy." },
  { t: "Zimní úschova a parkování", d: "Bezpečné stání v hlídaném areálu, na jaře připravíme vůz na sezónu včetně mytí." },
];

const faq = [
  { q: "Servisujete i karavany a obytné vozy jiných značek?", a: "Ano. Záruční servis provádíme pro Knaus, Tabbert, Weinsberg, Carado, Fendt, Bravia a Kabe, pozáruční servis zajistíme pro všechny značky." },
  { q: "Jak často je potřeba kontrola těsnosti?", a: "Jednou ročně. Většina výrobců podmiňuje záruku těsnosti nástavby (7–10 let) pravidelnou roční kontrolou v autorizovaném servisu." },
  { q: "Jak dlouho se na servis čeká?", a: "Mimo sezónu obvykle do týdne. Na jaře doporučujeme objednat se s předstihem, ideálně už v zimě." },
  { q: "Řešíte opravy přes pojišťovnu?", a: "Ano. Provedeme prohlídku škody, připravíme rozpočet opravy a s pojišťovnou komunikujeme za vás." },
];

export default function ServicePage() {
  return (
    <>
      <PageHero title="Servis karavanů a obytných vozů v Praze" lead={`Autorizovaný záruční i pozáruční servis nástaveb, motorů a podvozků. Servisu se věnujeme nepřetržitě od roku 1997 a naši technici se pravidelně školí u výrobců.`} crumbs={[{ name: "Servis", href: "/servis/" }]} image={photos.service}>
        <a href="#objednavka" className="btn-primary">Objednat do servisu</a>
        <a href={company.servicePhoneHref} className="btn-ghost">{company.servicePhone}</a>
      </PageHero>
      <section className="py-16">
        <div className="container-x">
          <h2 className="h-section">S čím vám pomůžeme</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.t} className="rounded-[28px] bg-white ring-1 ring-navy-900/5 p-6">
                <h3 className="text-lg font-bold text-navy-900">{s.t}</h3>
                <p className="mt-2 text-[15px] text-slate-600">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-sand-50 py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[16/7] overflow-hidden rounded-3xl lg:aspect-[4/3]"><Image src={img(photos.serviceWide)} alt="Servisní technik u obytného vozu" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
          <div className="prose-hykro">
            <h2 className="mt-0!">Servis přímo u Pražského okruhu</h2>
            <p>Servis najdete ve stejném areálu jako prodejnu, v ulici {company.street} v Praze 5 – Řeporyjích. Snadno k nám dojedete z Pražského okruhu i z dálnice D5, takže k nám jezdí zákazníci z celých Čech.</p>
            <p>Servis má otevřeno <strong>{company.hoursService}</strong>. Při objednání vždy počkejte na potvrzení termínu od servisního technika.</p>
            <p>Před zimou se podívejte na náš <a href="/poradna/zazimovani-obytneho-vozu-a-karavanu/">checklist zazimování</a>.</p>
          </div>
        </div>
      </section>
      <section id="objednavka" className="scroll-mt-28 py-16">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="h-section">Objednávka do servisu</h2>
            <p className="mt-4 text-lg text-slate-700">Vyplňte formulář a servisní technik vám potvrdí termín. Spěcháte? Zavolejte.</p>
            <div className="mt-6 rounded-3xl bg-navy-900 p-6 text-white">
              <p className="font-bold">Příjem servisu</p>
              <a href={company.servicePhoneHref} className="mt-2 block text-2xl font-extrabold text-accent-500">{company.servicePhone}</a>
              <a href={`mailto:${company.serviceEmail}`} className="block text-white/80">{company.serviceEmail}</a>
              <p className="mt-2 text-sm text-white/70">{company.hoursService}</p>
            </div>
          </div>
          <LeadForm
            topic="Objednávka do servisu"
            submitLabel="Odeslat objednávku"
            fields={[
              { name: "jmeno", label: "Jméno a příjmení", required: true },
              { name: "telefon", label: "Telefon", type: "tel", required: true },
              { name: "email", label: "E-mail", type: "email", required: true },
              { name: "typ", label: "Typ vozu", options: ["Karavan", "Obytný vůz", "Obytná dodávka", "Přepravník na koně", "Jiné"] },
              { name: "spz", label: "SPZ nebo VIN" },
              { name: "termin", label: "Preferovaný termín", type: "date" },
              { name: "zprava", label: "Popis požadavku", textarea: true, required: true },
            ]}
          />
        </div>
      </section>
      <Faq items={faq} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Service", name: "Servis karavanů a obytných vozů", serviceType: "Servis karavanů a obytných vozů", provider: { "@id": orgId }, areaServed: ["Praha", "Středočeský kraj", "Česká republika"] }} />
    </>
  );
}
