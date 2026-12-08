import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/meta";
import { img, photos } from "@/lib/img";
import { company } from "@/lib/site";
import { queryVehicles } from "@/lib/inventory";
import { brands } from "@/lib/brands";
import { guides } from "@/lib/guides";
import VehicleCard from "@/components/VehicleCard";
import Faq from "@/components/Faq";
import ContactCta from "@/components/ContactCta";

export const metadata: Metadata = pageMeta({
  title: "Karavany a obytné vozy Praha – prodej nových i ojetých | Hykro",
  description: "Největší výběr karavanů a obytných vozů skladem v Praze. Autorizovaný prodejce a servis Carado, Knaus, Weinsberg, Tabbert, Fendt a Kabe. Výkup, financování od 5,6 %.",
  path: "/",
});

const categories = [
  { label: "Obytné dodávky", href: "/obytne-dodavky/", image: "photo-ct-15751--.jpg", text: "Kompaktní, obratné, do města i hor" },
  { label: "Alkovny", href: "/obytne-vozy/alkovny/", image: "photo-ct-16604--.jpg", text: "Nejvíc lůžek pro celou rodinu" },
  { label: "Polointegrované vozy", href: "/obytne-vozy/polointegrovane/", image: "photo-ct-15831--.jpg", text: "Nejoblíbenější typ obytného vozu" },
  { label: "Integrované vozy", href: "/obytne-vozy/integrovane/", image: "photo-ct-9094--.jpg", text: "Panoramatický výhled a komfort" },
  { label: "Karavany", href: "/karavany/", image: "photo-ct-16852--.jpg", text: "Jednoosé i dvouosé přívěsy" },
  { label: "Ojeté vozy", href: "/ojete-vozy/", image: "photo-ct-21740--.jpg", text: "Prověřené vozy se známou historií" },
];

const faq = [
  { q: "Kolik vozů máte skladem?", a: "Běžně máme v areálu v Praze-Řeporyjích přes 100 nových a ojetých karavanů a obytných vozů. Skladové vozy si můžete odvézt ihned po vyřízení papírů." },
  { q: "Které značky prodáváte?", a: "Jsme autorizovaným prodejcem a servisem značek Carado, Knaus, Weinsberg, Tabbert, Fendt, Kabe, Bravia a La Strada." },
  { q: "Vykoupíte můj starý karavan nebo obytný vůz?", a: "Ano. Vozy do stáří 10 let vykupujeme za hotové, na protiúčet s bonusem až 20 000 Kč, nebo je pro vás prodáme v komisi. Nezávazný odhad pošleme do 24 hodin." },
  { q: "Mohu si vůz před koupí vyzkoušet?", a: "Ano. Řadu modelů si můžete půjčit v naší půjčovně a při koupi stejného modelu vám část nájmu zohledníme. Zkušební jízdu s předváděcím vozem domluvíte s prodejcem." },
];

export default async function HomePage() {
  const all = await queryVehicles();
  const featured = all.filter((v) => v.condition === "new" && v.badges?.includes("akce")).slice(0, 6);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <Image src={img(photos.heroAreal)} alt="Areál Hykro v Praze-Řeporyjích s obytnými vozy skladem" fill priority sizes="100vw" className="object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/70 to-transparent" />
        <div className="container-x relative py-20 sm:py-28 lg:py-36">
          <p className="eyebrow text-accent-500!">Od roku {company.founded} · přes 2 500 prodaných vozů</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
            Karavany a obytné vozy v Praze
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Přes 100 nových i ojetých vozů skladem na jednom místě. Autorizovaný prodej a servis Carado, Knaus, Weinsberg, Tabbert, Fendt a Kabe. Pomůžeme s výběrem, financováním i výkupem vašeho stávajícího vozu.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/nove-vozy/" className="btn-primary">Nové vozy skladem</Link>
            <Link href="/ojete-vozy/" className="btn-ghost">Ojeté vozy</Link>
          </div>
          <dl className="mt-14 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {[
              ["30 let", "na trhu"],
              ["100+", "vozů skladem"],
              ["8", "značek"],
              ["5,6 %", "financování od"],
            ].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="text-3xl font-extrabold text-white">{n}</dd>
                <dd className="text-sm text-white/70">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* KATEGORIE */}
      <section className="py-20">
        <div className="container-x">
          <p className="eyebrow">Nabídka</p>
          <h2 className="h-section mt-2">Jaký typ vozu hledáte?</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((c) => (
              <Link key={c.href} href={c.href} className="group relative block aspect-[16/10] overflow-hidden rounded-3xl bg-navy-900">
                <Image src={img(c.image)} alt="" fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover opacity-80 transition duration-500 group-hover:scale-105 group-hover:opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                <div className="absolute bottom-0 p-6 text-white">
                  <h3 className="text-xl font-extrabold">{c.label}</h3>
                  <p className="text-sm text-white/80">{c.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* AKČNÍ VOZY */}
      <section className="bg-sand-50 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Akční nabídka</p>
              <h2 className="h-section mt-2">Skladové vozy za zvýhodněné ceny</h2>
            </div>
            <Link href="/nove-vozy/" className="btn-outline">Všechny nové vozy</Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {featured.map((v) => <VehicleCard key={v.id} v={v} />)}
          </div>
        </div>
      </section>

      {/* PROČ HYKRO */}
      <section className="py-20">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
            <Image src={img(photos.lot)} alt="Obytné vozy připravené k předání v areálu Hykro" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="eyebrow">Proč Hykro</p>
            <h2 className="h-section mt-2">Karavaningem žijeme už od roku 1996</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-700">
              Patříme k průkopníkům karavaningu v Česku. Prodej, servis, náhradní díly i financování máte u nás v jednom areálu, takže se o vůz postaráme po celou dobu, co s ním budete jezdit.
            </p>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2">
              {[
                ["Vozy skladem", "Přes 100 vozů připravených k prohlídce a rychlému předání."],
                ["Autorizovaný servis", "Záruční i pozáruční servis, kontroly těsnosti a originální díly."],
                ["Férový výkup", "Protiúčet s bonusem až 20 000 Kč nebo výkup do 5 dnů."],
                ["Financování na místě", "Úvěr a leasing od 5,6 % se schválením do 24 hodin."],
              ].map(([t, d]) => (
                <li key={t} className="rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-navy-900">{t}</h3>
                  <p className="mt-1 text-sm text-slate-600">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* SLUŽBY */}
      <section className="bg-navy-900 py-20 text-white">
        <div className="container-x">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Postaráme se o vás i po koupi</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { t: "Servis karavanů a obytných vozů", d: "Servis nástaveb, motorů a podvozků, opravy po pojistných událostech, lakovna a zimní úschova v Praze.", href: "/servis/", img: photos.service },
              { t: "Výkup a komisní prodej", d: "Vykoupíme váš vůz za férovou cenu, započítáme ho na protiúčet, nebo ho prodáme za vás.", href: "/vykup-a-komisni-prodej/", img: photos.buyout },
              { t: "Financování a pojištění", d: "Úvěr i leasing od 5,6 %, havarijní pojištění a prodloužená záruka až 36 měsíců.", href: "/financovani/", img: "photo-ct-15972--.jpg" },
            ].map((s) => (
              <Link key={s.href} href={s.href} className="group overflow-hidden rounded-3xl bg-navy-800 transition hover:bg-navy-700">
                <div className="relative aspect-[16/9]">
                  <Image src={img(s.img)} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold">{s.t}</h3>
                  <p className="mt-2 text-white/75">{s.d}</p>
                  <span className="mt-4 inline-block font-semibold text-accent-500 group-hover:underline">Více informací →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ZNAČKY */}
      <section className="py-16">
        <div className="container-x">
          <h2 className="h-section text-center">Autorizovaný prodejce a servis značek</h2>
          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {brands.map((b) => (
              <li key={b.key}>
                <Link href={`/znacky/${b.key}/`} className="block rounded-full border border-slate-200 px-6 py-3 text-lg font-bold text-navy-900 transition hover:border-navy-900 hover:bg-navy-900 hover:text-white">{b.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PORADNA */}
      <section className="bg-sand-50 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">Poradna</p>
              <h2 className="h-section mt-2">Než si vyberete obytný vůz</h2>
            </div>
            <Link href="/poradna/" className="btn-outline">Všechny články</Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {guides.slice(0, 3).map((g) => (
              <Link key={g.slug} href={`/poradna/${g.slug}/`} className="group overflow-hidden rounded-3xl bg-white">
                <div className="relative aspect-[16/9]"><Image src={img(g.image)} alt="" fill sizes="(min-width:768px) 33vw, 100vw" className="object-cover" /></div>
                <div className="p-6">
                  <h3 className="text-lg font-bold leading-snug text-navy-900 group-hover:text-brand-600">{g.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{g.readingMin} min čtení</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO TEXT */}
      <section className="py-20">
        <div className="container-x prose-hykro max-w-4xl">
          <h2>Prodej karavanů a obytných vozů v Praze</h2>
          <p>
            Hykro je jeden z největších prodejců karavanů a obytných vozů v České republice. V areálu v Praze 5 – Řeporyjích, kousek od Pražského okruhu, najdete <Link href="/obytne-dodavky/">obytné dodávky</Link>, <Link href="/obytne-vozy/alkovny/">alkovny</Link>, <Link href="/obytne-vozy/polointegrovane/">polointegrované</Link> a <Link href="/obytne-vozy/integrovane/">integrované vozy</Link> i <Link href="/karavany/">karavany</Link> předních evropských výrobců.
          </p>
          <p>
            Nové vozy si u nás můžete nakonfigurovat přesně podle sebe, nebo vybrat ze skladu a vyjet na cesty během několika dní. V nabídce <Link href="/ojete-vozy/">ojetých vozů</Link> najdete hlavně vozy z naší vlastní půjčovny se známou servisní historií.
          </p>
          <p>
            Nevíte, jaký typ vozu je pro vás ten pravý? Začněte článkem <Link href="/poradna/alkovna-polointegral-integral-rozdily/">alkovna, polointegrál, nebo integrál</Link>, nebo se rovnou zastavte. Prodej má otevřeno {company.hoursSales}.
          </p>
        </div>
      </section>

      <Faq items={faq} />
      <ContactCta />
    </>
  );
}
