import Image from "next/image";
import { pageMeta } from "@/lib/meta";
import { img, photos } from "@/lib/img";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";

export const metadata = pageMeta({
  title: "Výkup karavanů a obytných vozů – peníze do 5 dnů | Hykro Praha",
  description: "Vykoupíme váš karavan nebo obytný vůz do stáří 10 let za férovou cenu. Odhad do 24 hodin zdarma, peníze do 5 pracovních dnů, protiúčet s bonusem až 20 000 Kč, komisní prodej.",
  path: "/vykup-a-komisni-prodej/",
  image: photos.buyout,
});

const options = [
  { t: "Výkup za hotové", lead: "Rychle a bez starostí", d: "Pošlete nám pár fotek a základní údaje. Do 24 hodin dostanete nezávazný odhad, konečnou cenu potvrdíme po prohlídce vozu a peníze pošleme do 5 pracovních dnů." },
  { t: "Protiúčet + bonus 20 000 Kč", lead: "Starý za nový", d: "Hodnotu vašeho vozu odečteme z ceny nového karavanu nebo obytného vozu a přidáme zvýhodnění až 20 000 Kč." },
  { t: "Komisní prodej", lead: "Nejvyšší možná cena", d: "Vůz vystavíme v našem areálu, připravíme ho k prodeji, pravidelně dobíjíme baterie a myjeme. Jednání se zájemci necháte na nás." },
];

const faq = [
  { q: "Jaké vozy vykupujete?", a: "Karavany, obytné vozy a obytné dodávky do stáří 10 let. Starší vozy můžeme nabídnout v komisním prodeji." },
  { q: "Jak rychle dostanu peníze?", a: "Po prohlídce vozu a podpisu smlouvy pošleme peníze nejpozději do 5 pracovních dnů na váš účet." },
  { q: "Co potřebuji k výkupu?", a: "Technický průkaz, osvědčení o registraci, servisní knížku, oba klíče a doklad totožnosti. Pokud je na voze úvěr, vyřešíme jeho doplacení s vámi." },
  { q: "Kolik stojí komisní prodej?", a: "Provizi stanovujeme individuálně podle ceny a stavu vozu. Zavolejte nám a pošleme vám konkrétní nabídku." },
];

export default function BuyoutPage() {
  return (
    <>
      <PageHero title="Výkup karavanů a obytných vozů" lead="Prodáte svůj vůz rychle, bezpečně a za férovou cenu. Nezávazný odhad zdarma do 24 hodin, peníze do 5 pracovních dnů." crumbs={[{ name: "Výkup a komisní prodej", href: "/vykup-a-komisni-prodej/" }]} image={photos.buyout}>
        <a href="#odhad" className="btn-primary">Chci nezávazný odhad</a>
      </PageHero>
      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {options.map((o) => (
            <div key={o.t} className="rounded-[28px] bg-white ring-1 ring-navy-900/5 p-7">
              <p className="eyebrow">{o.lead}</p>
              <h2 className="mt-2 font-display text-3xl font-normal text-navy-900">{o.t}</h2>
              <p className="mt-3 text-slate-700">{o.d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="bg-sand-50 py-16">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="prose-hykro">
            <h2 className="mt-0!">Jak výkup probíhá</h2>
            <ol>
              <li><strong>Online formulář.</strong> Vyplňte údaje o voze a přiložte fotky.</li>
              <li><strong>Odhad do 24 hodin.</strong> Pošleme vám nezávaznou cenovou nabídku.</li>
              <li><strong>Prohlídka.</strong> Přivezete vůz do Řeporyjí, zkontrolujeme technický stav a potvrdíme cenu.</li>
              <li><strong>Platba.</strong> Podepíšeme smlouvu a peníze odešleme do 5 pracovních dnů.</li>
            </ol>
            <p>Vykupujeme vozy všech značek. Nejvíc zájem je o obytné dodávky a polointegrály do 3,5 t a rodinné karavany s palandou.</p>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl"><Image src={img(photos.buyout)} alt="Výkup obytného vozu v Hykru" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" /></div>
        </div>
      </section>
      <section id="odhad" className="scroll-mt-28 py-16">
        <div className="container-x max-w-4xl">
          <h2 className="h-section">Nezávazný odhad ceny</h2>
          <p className="mt-3 text-lg text-slate-700">Čím víc informací nám pošlete, tím přesnější odhad připravíme.</p>
          <div className="mt-8">
            <LeadForm
              topic="Výkup vozu"
              submitLabel="Získat odhad"
              fields={[
                { name: "jmeno", label: "Jméno a příjmení", required: true },
                { name: "telefon", label: "Telefon", type: "tel", required: true },
                { name: "email", label: "E-mail", type: "email", required: true },
                { name: "zajem", label: "Mám zájem o", options: ["Výkup za hotové", "Protiúčet na nový vůz", "Komisní prodej", "Zatím nevím"] },
                { name: "vuz", label: "Značka a model", required: true },
                { name: "rok", label: "Rok výroby", type: "number", required: true },
                { name: "km", label: "Najeto km (u obytných vozů)", type: "number" },
                { name: "cena", label: "Vaše představa o ceně", type: "text" },
                { name: "zprava", label: "Stav vozu, výbava, servisní historie", textarea: true },
              ]}
            />
          </div>
        </div>
      </section>
      <Faq items={faq} />
    </>
  );
}
