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
import HeroFinder from "@/components/HeroFinder";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = pageMeta({
  title: "Karavany a obytné vozy Praha – prodej nových i ojetých | Hykro",
  description: "Největší výběr karavanů a obytných vozů skladem v Praze. Autorizovaný prodejce a servis Carado, Knaus, Weinsberg, Tabbert, Fendt a Kabe. Výkup, financování od 5,6 %.",
  path: "/",
  image: photos.roadKnaus,
});

const personas = [
  { kicker: "Ve dvou", title: "Kam vás to zrovna táhne", text: "Obratná obytná dodávka, se kterou zaparkujete u moře i v centru města.", href: "/obytne-dodavky/", cta: "Obytné dodávky", image: photos.cutoutVan, tone: "from-[#f6dcc4] to-[#f2eadc]" },
  { kicker: "S dětmi", title: "Dovolená, na kterou se vzpomíná", text: "Alkovny a polointegrály s pevnými lůžky pro celou rodinu a garáží na kola.", href: "/obytne-vozy/", cta: "Obytné vozy", image: photos.cutoutDuo, tone: "from-[#d7e7ee] to-[#eef3f1]" },
  { kicker: "Bez kompromisů", title: "Komfort hotelu, výhled z terasy", text: "Integrované vozy s panoramatickým oknem a izolací pro celoroční cestování.", href: "/obytne-vozy/integrovane/", cta: "Integrované vozy", image: photos.cutoutIntegral, tone: "from-[#e4dccd] to-[#f5f0e6]" },
  { kicker: "Na celou sezónu", title: "Druhý domov u jezera", text: "Karavany, které odpojíte v kempu a s autem vyrážíte na výlety po okolí.", href: "/karavany/", cta: "Karavany", image: photos.cutoutCaravan, tone: "from-[#dfe6d6] to-[#f1f2ea]" },
];

const steps = [
  ["Vyberte", "Projděte si vozy online nebo přijeďte do Řeporyjí. Všechny typy máme vedle sebe, takže rozdíly uvidíte na první pohled."],
  ["Vyzkoušejte", "Sedněte si za volant, rozložte postele, otevřete lednici. Prodejce vám ukáže každý detail a domluví zkušební jízdu."],
  ["Financujte", "Úvěr nebo leasing od 5,6 % vyřídíme na místě. Váš stávající vůz započteme na protiúčet s bonusem až 20 000 Kč."],
  ["Vyražte", "Vůz připravíme, předáme s instruktáží a po návratu se o něj postará náš servis ve stejném areálu."],
];

const faq = [
  { q: "Kolik vozů máte skladem?", a: "Běžně máme v areálu v Praze-Řeporyjích přes 100 nových a ojetých karavanů a obytných vozů. Skladové vozy si můžete odvézt ihned po vyřízení papírů." },
  { q: "Které značky prodáváte?", a: "Jsme autorizovaným prodejcem a servisem značek Carado, Knaus, Weinsberg, Tabbert, Fendt, Kabe, Bravia a La Strada." },
  { q: "Vykoupíte můj starý karavan nebo obytný vůz?", a: "Ano. Vozy do stáří 10 let vykupujeme za hotové, na protiúčet s bonusem až 20 000 Kč, nebo je pro vás prodáme v komisi. Nezávazný odhad pošleme do 24 hodin." },
  { q: "Mohu si vůz před koupí vyzkoušet?", a: "Ano. Řadu modelů si můžete půjčit v naší půjčovně a zkušební jízdu s předváděcím vozem domluvíte s prodejcem." },
];

export default async function HomePage() {
  const all = await queryVehicles();
  const featured = all.filter((v) => v.condition === "new").sort((a, b) => Number(!!b.badges?.includes("akce")) - Number(!!a.badges?.includes("akce"))).slice(0, 6);
  const [mainGuide, ...sideGuides] = guides;

  return (
    <>
      {/* HERO */}
      <section className="grain relative flex min-h-[92svh] items-end overflow-hidden bg-navy-950 text-white">
        <Image src={img(photos.roadKnaus)} alt="Obytný vůz Knaus na horské silnici" fill priority sizes="100vw" className="animate-kenburns object-cover object-[60%_center]" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/55 to-navy-950/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-transparent to-navy-950/40" />
        <div className="container-x relative pb-14 pt-40 sm:pb-20">
          <p className="eyebrow animate-fade-up text-accent-500!">Od roku {company.founded} · Praha</p>
          <h1 className="mt-6 max-w-4xl animate-fade-up font-display text-5xl font-light leading-[0.98] tracking-tight [animation-delay:120ms] sm:text-7xl lg:text-[88px]">
            Obytné vozy a karavany <em className="font-normal italic text-accent-500">pro cesty bez&nbsp;hranic</em>
          </h1>
          <p className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/80 [animation-delay:240ms]">
            Přes 100 nových i ojetých vozů skladem, autorizovaný servis a lidé, kteří karavaningem žijí třicet let. Najděte vůz, se kterým budete doma kdekoli.
          </p>
          <div className="mt-10 max-w-3xl animate-fade-up [animation-delay:360ms]">
            <HeroFinder />
          </div>
          <dl className="mt-14 grid max-w-3xl animate-fade-up grid-cols-2 gap-y-6 border-t border-white/15 pt-8 [animation-delay:480ms] sm:grid-cols-4">
            {[["30 let", "zkušeností"], ["2 500+", "prodaných vozů"], ["100+", "vozů skladem"], ["8", "evropských značek"]].map(([n, l]) => (
              <div key={l}>
                <dt className="sr-only">{l}</dt>
                <dd className="font-display text-4xl font-light">{n}</dd>
                <dd className="mt-1 text-xs uppercase tracking-[0.18em] text-white/60">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ZNAČKY – MARQUEE */}
      <section aria-label="Značky" className="overflow-hidden border-b border-navy-900/10 bg-sand-50 py-7">
        <div className="flex w-max animate-marquee gap-16 whitespace-nowrap hover:[animation-play-state:paused]">
          {[...brands, ...brands].map((b, i) => (
            <Link key={`${b.key}-${i}`} href={`/znacky/${b.key}/`} aria-hidden={i >= brands.length} tabIndex={i >= brands.length ? -1 : undefined} className="font-display text-3xl font-light italic text-navy-900/45 transition hover:text-navy-900">
              {b.name}
            </Link>
          ))}
        </div>
      </section>

      {/* EDITORIAL INTRO */}
      <section className="py-24 sm:py-32">
        <div className="container-x grid items-center gap-16 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <p className="eyebrow">Život je cesta</p>
            <h2 className="h-section mt-5">Kde zaparkujete, <em className="italic text-sunset-500">tam jste doma.</em></h2>
            <p className="mt-7 text-lg leading-relaxed text-slate-600">
              Ranní káva s výhledem na hory, večer u moře a mezi tím jen silnice, která vede tam, kam chcete vy. Obytný vůz není jen auto. Je to svoboda, kterou si nesete s sebou.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              Pomůžeme vám najít vůz, který sedí vašemu stylu cestování. A postaráme se o něj, ať s ním najezdíte tisíce kilometrů bez starostí.
            </p>
            <Link href="/o-nas/" className="btn-outline mt-9">Poznejte nás</Link>
          </Reveal>
          <div className="relative grid grid-cols-6 grid-rows-6 gap-3 h-[440px] sm:gap-4 sm:h-[560px]">
            <Reveal className="relative col-span-4 row-span-4 overflow-hidden rounded-[32px] shadow-2xl shadow-navy-900/20">
              <Image src={img(photos.cliffsVan)} alt="Obytná dodávka mezi skalami" fill sizes="(min-width:1024px) 35vw, 70vw" className="object-cover" />
            </Reveal>
            <Reveal delay={150} className="relative col-span-2 col-start-5 row-span-3 row-start-2 overflow-hidden rounded-[28px]">
              <Image src={img(photos.lot)} alt="Obytné vozy v areálu Hykro" fill sizes="20vw" className="object-cover" />
            </Reveal>
            <Reveal delay={300} className="relative col-span-3 col-start-3 row-span-2 row-start-5 overflow-hidden rounded-[28px] border-8 border-sand-50">
              <Image src={img(photos.coastVan)} alt="Obytný vůz Knaus u moře" fill sizes="25vw" className="object-cover" />
            </Reveal>
            <div className="absolute -bottom-4 left-0 hidden animate-float rounded-3xl bg-navy-900 px-6 py-5 text-white shadow-xl sm:block">
              <p className="font-display text-4xl font-light">1996</p>
              <p className="text-xs uppercase tracking-[0.18em] text-white/60">s vámi na cestách</p>
            </div>
          </div>
        </div>
      </section>

      {/* JAK CHCETE CESTOVAT */}
      <section className="pb-24 sm:pb-32">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Inspirace</p>
            <h2 className="h-section mt-5">Jak chcete cestovat?</h2>
          </Reveal>
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {personas.map((p, i) => (
              <Reveal key={p.href} delay={i * 100}>
                <Link href={p.href} className={`group relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-[32px] bg-gradient-to-br ${p.tone} p-8 transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-navy-900/15 sm:p-10`}>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-sunset-500">{p.kicker}</p>
                  <h3 className="mt-3 max-w-sm font-display text-3xl font-normal leading-tight text-navy-900 sm:text-4xl">{p.title}</h3>
                  <p className="mt-3 max-w-xs text-slate-600">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-navy-900">
                    {p.cta} <span className="transition group-hover:translate-x-1" aria-hidden>→</span>
                  </span>
                  <div className="pointer-events-none absolute -bottom-4 -right-6 h-[58%] w-[72%] transition duration-700 group-hover:-translate-x-3 group-hover:scale-105">
                    <Image src={img(p.image)} alt="" fill sizes="(min-width:768px) 30vw, 70vw" className="object-contain object-bottom mix-blend-multiply" />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* AKČNÍ VOZY */}
      <section className="bg-navy-900 py-24 text-white sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow text-accent-500!">Skladem ihned</p>
              <h2 className="mt-5 font-display text-4xl font-light leading-tight sm:text-5xl">Vozy připravené <em className="italic text-accent-500">vyrazit</em></h2>
              <p className="mt-4 max-w-xl text-white/70">Skladové a předváděcí vozy se zvýhodněním až stovky tisíc korun. Prohlédnout si je můžete ještě tento týden.</p>
            </div>
            <Link href="/nove-vozy/" className="btn-ghost">Celá nabídka</Link>
          </Reveal>
          <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 xl:grid-cols-3">
            {featured.map((v, i) => (
              <Reveal key={v.id} delay={(i % 3) * 100} className="w-[85%] shrink-0 snap-start sm:w-auto">
                <VehicleCard v={v} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CINEMATIC QUOTE */}
      <section className="grain relative flex min-h-[70svh] items-center overflow-hidden bg-navy-950 text-white">
        <Image src={img(photos.cliffsVan)} alt="" fill sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 via-navy-950/30 to-navy-950/80" />
        <Reveal className="container-x relative text-center">
          <p className="mx-auto max-w-4xl font-display text-4xl font-light italic leading-tight sm:text-6xl">
            „Nejkrásnější místa na mapě nemají adresu. Mají jen dobré parkování.“
          </p>
          <p className="mt-8 text-sm uppercase tracking-[0.25em] text-white/60">Tým Hykro · karavaningem žijeme od roku 1996</p>
        </Reveal>
      </section>

      {/* CESTA K VOZU */}
      <section className="py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Jak to u nás chodí</p>
            <h2 className="h-section mt-5">Od snu k první cestě</h2>
          </Reveal>
          <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={i * 120} className="relative border-t border-navy-900/15 pt-8">
                <span className="font-display text-7xl font-light italic text-accent-500/80">0{i + 1}</span>
                <h3 className="mt-4 text-2xl font-bold text-navy-900">{t}</h3>
                <p className="mt-3 leading-relaxed text-slate-600">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* SLUŽBY */}
      <section className="pb-24 sm:pb-32">
        <div className="container-x grid gap-6 lg:grid-cols-3">
          {[
            { t: "Servis", h: "Autorizovaný servis karavanů a obytných vozů", href: "/servis/", img: photos.service },
            { t: "Výkup", h: "Výkup, protiúčet a komisní prodej", href: "/vykup-a-komisni-prodej/", img: photos.buyout },
            { t: "Financování", h: "Úvěr a leasing od 5,6 %, pojištění na míru", href: "/financovani/", img: photos.heroAreal },
          ].map((s, i) => (
            <Reveal key={s.href} delay={i * 100}>
              <Link href={s.href} className="group relative block aspect-[4/5] overflow-hidden rounded-[32px] bg-navy-900 text-white">
                <Image src={img(s.img)} alt="" fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover opacity-75 transition duration-700 group-hover:scale-105 group-hover:opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent-500">{s.t}</p>
                  <h3 className="mt-3 font-display text-3xl font-light leading-tight">{s.h}</h3>
                  <span className="mt-5 inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/40 transition group-hover:bg-accent-500 group-hover:text-navy-950" aria-hidden>→</span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* MAGAZÍN */}
      <section className="bg-sand-100 py-24 sm:py-32">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow">Poradna</p>
              <h2 className="h-section mt-5">Čtení na cestu</h2>
            </div>
            <Link href="/poradna/" className="btn-outline">Všechny články</Link>
          </Reveal>
          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            <Reveal>
              <Link href={`/poradna/${mainGuide.slug}/`} className="group block">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]"><Image src={img(mainGuide.image)} alt="" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" /></div>
                <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{mainGuide.readingMin} min čtení</p>
                <h3 className="mt-2 font-display text-3xl font-normal leading-tight text-navy-900 group-hover:text-sunset-500 sm:text-4xl">{mainGuide.title}</h3>
              </Link>
            </Reveal>
            <div className="flex flex-col gap-6">
              {sideGuides.slice(0, 4).map((g, i) => (
                <Reveal key={g.slug} delay={i * 80}>
                  <Link href={`/poradna/${g.slug}/`} className="group grid grid-cols-[120px_1fr] items-center gap-6 sm:grid-cols-[160px_1fr]">
                    <div className="relative aspect-square overflow-hidden rounded-3xl"><Image src={img(g.image)} alt="" fill sizes="160px" className="object-cover transition duration-700 group-hover:scale-110" /></div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{g.readingMin} min</p>
                      <h3 className="mt-1 font-display text-xl font-normal leading-snug text-navy-900 group-hover:text-sunset-500 sm:text-2xl">{g.title}</h3>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SEO TEXT */}
      <section className="py-24">
        <div className="container-x prose-hykro max-w-3xl">
          <h2 className="mt-0!">Prodej karavanů a obytných vozů v Praze</h2>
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
