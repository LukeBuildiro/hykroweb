import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { formatPrice } from "@/lib/format";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";
import Faq from "@/components/Faq";

export const metadata = pageMeta({
  title: "Financování obytných vozů a karavanů od 5,6 % | Hykro",
  description: "Úvěr a leasing na obytný vůz nebo karavan od 5,6 % ročně, nebo cashback 20 000 Kč. Schválení do 24 hodin, vzorové kalkulace, havarijní pojištění a prodloužená záruka.",
  path: "/financovani/",
  image: "photo-ct-15972--.jpg",
});

function payment(price: number, downPct = 0.3, rate = 0.056, months = 60) {
  const loan = price * (1 - downPct);
  const r = rate / 12;
  return { down: price * downPct, loan, monthly: (loan * r) / (1 - Math.pow(1 + r, -months)) };
}

const examples = [
  { type: "Obytná dodávka", name: "Bravia Swan 599", price: 1599000, href: "/obytne-dodavky/" },
  { type: "Obytný vůz", name: "Carado T 447", price: 1699000, href: "/obytne-vozy/" },
  { type: "Karavan", name: "Weinsberg CaraOne 500 FDK", price: 599000, href: "/karavany/" },
];

const faq = [
  { q: "Jak rychle je úvěr schválený?", a: "Obvykle do 24 hodin od dodání podkladů. Celé financování vyřídíme u nás na prodejně." },
  { q: "Mohu si vybrat mezi nižším úrokem a slevou?", a: "Ano. Zvolíte buď financování s úrokem od 5,6 % ročně, nebo slevu (cashback) 20 000 Kč s DPH z prodejní ceny." },
  { q: "Lze financovat vůz na firmu?", a: "Ano, nabízíme úvěr i finanční leasing pro podnikatele a firmy." },
  { q: "Co je prodloužená záruka?", a: "Ve spolupráci s Defend Insurance lze prodloužit záruku na podvozkovou část až o 36 měsíců po skončení standardní dvouleté záruky." },
];

export default function FinancePage() {
  return (
    <>
      <PageHero title="Financování a pojištění obytných vozů" lead="Splňte si sen o cestování hned. Úvěr i leasing vyřídíme na místě ve spolupráci s Moneta Auto a ČS Leasing, včetně pojištění a prodloužené záruky." crumbs={[{ name: "Financování a pojištění", href: "/financovani/" }]} image="photo-ct-15972--.jpg">
        <a href="#kalkulace" className="btn-primary">Chci kalkulaci</a>
      </PageHero>
      <section className="py-16">
        <div className="container-x grid gap-6 md:grid-cols-3">
          {[
            ["Úrok od 5,6 % ročně", "Výhodná sazba u předních tuzemských finančních společností."],
            ["Nebo cashback 20 000 Kč", "Místo nižšího úroku můžete zvolit slevu z prodejní ceny vozu."],
            ["Schválení do 24 hodin", "Vše vyřídíme na jednom místě, bez zbytečné administrativy."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-3xl bg-sand-50 p-7">
              <h2 className="font-display text-3xl font-normal text-navy-900">{t}</h2>
              <p className="mt-2 text-slate-700">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="pb-16">
        <div className="container-x">
          <h2 className="h-section">Vzorové kalkulace</h2>
          <p className="mt-3 text-slate-600">Orientační výpočet: akontace 30 %, splatnost 60 měsíců, úrok 5,6 % p. a., bez pojištění. Přesnou nabídku připravíme na míru.</p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {examples.map((e) => {
              const p = payment(e.price);
              return (
                <div key={e.name} className="rounded-[28px] bg-white ring-1 ring-navy-900/5 p-7">
                  <p className="eyebrow">{e.type}</p>
                  <h3 className="mt-2 text-xl font-extrabold text-navy-900">{e.name}</h3>
                  <dl className="mt-4 space-y-2 text-[15px]">
                    <div className="flex justify-between"><dt className="text-slate-500">Cena s DPH</dt><dd className="font-semibold">{formatPrice(e.price)}</dd></div>
                    <div className="flex justify-between"><dt className="text-slate-500">Akontace</dt><dd className="font-semibold">{formatPrice(p.down)}</dd></div>
                    <div className="flex justify-between"><dt className="text-slate-500">Výše úvěru</dt><dd className="font-semibold">{formatPrice(p.loan)}</dd></div>
                  </dl>
                  <p className="mt-5 text-sm text-slate-500">Měsíční splátka od</p>
                  <p className="text-3xl font-extrabold text-navy-900">{formatPrice(Math.round(p.monthly))}</p>
                  <Link href={e.href} className="mt-5 inline-block font-semibold text-brand-600 underline">Zobrazit nabídku</Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section className="bg-sand-50 py-16">
        <div className="container-x prose-hykro max-w-4xl">
          <h2 className="mt-0!">Pojištění a prodloužená záruka</h2>
          <p>K vozu vám sjednáme <strong>povinné ručení</strong> i <strong>havarijní pojištění</strong> s připojištěním skel, vybavení a asistence. Pro klid na cestách nabízíme i <strong>prodlouženou záruku až 36 měsíců</strong> na podvozkovou část ve spolupráci s Defend Insurance.</p>
          <p>Podrobněji o možnostech píšeme v článku <Link href="/poradna/financovani-a-pojisteni-obytneho-vozu/">financování a pojištění obytného vozu</Link>.</p>
        </div>
      </section>
      <section id="kalkulace" className="scroll-mt-28 py-16">
        <div className="container-x max-w-4xl">
          <h2 className="h-section">Kalkulace na míru</h2>
          <div className="mt-8"><LeadForm topic="Financování" submitLabel="Poslat kalkulaci" /></div>
        </div>
      </section>
      <Faq items={faq} />
    </>
  );
}
