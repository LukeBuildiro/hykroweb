import type { VehicleQuery } from "./inventory";
import { caravanCats, motorhomeCats } from "./categories";
import { photos } from "./img";

export type Landing = {
  path: string;
  crumbs: { name: string; href: string }[];
  h1: string;
  title: string;
  description: string;
  lead: string;
  image: string;
  query: VehicleQuery;
  showConditionFilter?: boolean;
  subnav?: { label: string; href: string }[];
  body: string;
  faq: { q: string; a: string }[];
};

const motorhomeSub = [
  { label: "Alkovny", href: "/obytne-vozy/alkovny/" },
  { label: "Polointegrované", href: "/obytne-vozy/polointegrovane/" },
  { label: "Integrované", href: "/obytne-vozy/integrovane/" },
];
const caravanSub = [
  { label: "Jednoosé karavany", href: "/karavany/jednoose/" },
  { label: "Dvouosé karavany", href: "/karavany/dvouose/" },
];
const usedSub = [
  { label: "Ojeté obytné dodávky", href: "/ojete-vozy/obytne-dodavky/" },
  { label: "Ojeté obytné vozy", href: "/ojete-vozy/obytne-vozy/" },
  { label: "Ojeté karavany", href: "/ojete-vozy/karavany/" },
];

export const landings: Record<string, Landing> = {
  "nove-vozy": {
    path: "/nove-vozy/",
    crumbs: [{ name: "Nové vozy", href: "/nove-vozy/" }],
    h1: "Nové karavany a obytné vozy skladem",
    title: "Nové karavany a obytné vozy skladem – akční ceny | Hykro Praha",
    description: "Nové obytné vozy, obytné dodávky a karavany Carado, Knaus, Weinsberg, Tabbert a Fendt skladem v Praze. Akční a předváděcí vozy se slevou, financování od 5,6 %.",
    lead: "Vozy skladem si můžete prohlédnout v Řeporyjích a odjet s nimi během několika dní. Předváděcí a akční vozy nabízíme se slevou až stovky tisíc korun.",
    image: photos.roadKnaus2,
    query: { condition: "new" },
    subnav: [{ label: "Obytné dodávky", href: "/obytne-dodavky/" }, ...motorhomeSub, { label: "Karavany", href: "/karavany/" }],
    body: `
<h2>Nový obytný vůz skladem, nebo na objednávku?</h2>
<p>Skladový vůz má výhodu rychlého předání a často i výrazné slevy. Pokud máte jasnou představu o dispozici a výbavě, objednáme vám vůz přímo z výroby. Dodací lhůty se podle značky a modelu pohybují obvykle mezi třemi a devíti měsíci.</p>
<h2>Co dostanete ke každému novému vozu</h2>
<ul>
<li>plnou záruku výrobce a záruku těsnosti nástavby 7–10 let podle značky,</li>
<li>předprodejní servis a podrobné předání vozu s instruktáží,</li>
<li>možnost montáže příslušenství (nosiče, solár, markýza, satelit),</li>
<li>financování a pojištění vyřízené na místě.</li>
</ul>
<p>Nevíte si rady s výběrem? Přečtěte si náš návod <a href="/poradna/jak-vybrat-obytny-vuz/">jak vybrat obytný vůz</a>.</p>`,
    faq: [
      { q: "Jak rychle si mohu odvézt nový vůz skladem?", a: "Obvykle do jednoho až dvou týdnů. Potřebujeme vůz přihlásit, připravit a domluvit předání. Při financování přidejte den na schválení." },
      { q: "Co znamená předváděcí vůz?", a: "Je to nový vůz, který sloužil k předvádění nebo na výstavách. Má minimum najetých kilometrů, plnou záruku a bývá výrazně zlevněný." },
    ],
  },
  "ojete-vozy": {
    path: "/ojete-vozy/",
    crumbs: [{ name: "Ojeté vozy", href: "/ojete-vozy/" }],
    h1: "Ojeté obytné vozy a karavany",
    title: "Ojeté obytné vozy a karavany s historií – prodej Praha | Hykro",
    description: "Prověřené ojeté obytné vozy, dodávky a karavany hlavně z naší půjčovny. Známá servisní historie, kontrola před prodejem, prodloužená záruka a financování.",
    lead: "Nejsme klasický bazar. Nabízíme hlavně vozy z vlastní půjčovny a od zákazníků, jejichž vozy jsme servisovali. Každý vůz před prodejem projde servisní kontrolou.",
    image: photos.roadKnaus,
    query: { condition: "used" },
    subnav: usedSub,
    body: `
<h2>Proč koupit ojetý vůz u Hykra</h2>
<ul>
<li><strong>Známá historie.</strong> Většina vozů pochází z naší půjčovny a pravidelně se servisovala u nás.</li>
<li><strong>Kontrola před prodejem.</strong> Kontrolujeme těsnost nástavby, plyn, elektroinstalaci i podvozek.</li>
<li><strong>Prodloužená záruka.</strong> Na podvozkovou část lze sjednat záruku až 36 měsíců.</li>
<li><strong>Protiúčet.</strong> Váš stávající vůz můžeme vykoupit a započítat do ceny.</li>
</ul>
<p>Na co se zaměřit při koupi ojetiny, popisujeme v článku <a href="/poradna/novy-nebo-ojety-obytny-vuz/">nový, nebo ojetý obytný vůz</a>.</p>`,
    faq: [
      { q: "Odkud pocházejí vaše ojeté vozy?", a: "Převážně z naší vlastní půjčovny obytných vozů, dále z protiúčtů a komisního prodeje. U každého vozu vám řekneme, odkud pochází." },
      { q: "Mají ojeté vozy záruku?", a: "Ojeté vozy prodáváme se zákonnou odpovědností za vady a na podvozkovou část lze sjednat prodlouženou záruku až 36 měsíců. Mladší vozy mají často ještě záruku výrobce." },
    ],
  },
  "obytne-dodavky": {
    path: "/obytne-dodavky/",
    crumbs: [{ name: "Obytné dodávky", href: "/obytne-dodavky/" }],
    h1: "Obytné dodávky",
    title: "Obytné dodávky (campery) – prodej nových i ojetých | Hykro Praha",
    description: "Obytné dodávky Knaus BoxLife, Carado CV, Bravia Swan a další skladem v Praze. Kompaktní campery do 3,5 t s koupelnou a pevným lůžkem. Financování od 5,6 %.",
    lead: "Obytná dodávka spojuje výhody osobního auta a obytného vozu. Zaparkujete s ní na běžném parkovišti, projedete úzké horské silnice a přitom máte vlastní koupelnu, kuchyň a pevnou postel.",
    image: "photo-ct-15750--.jpg",
    query: { categories: ["obytne-dodavky"] },
    showConditionFilter: true,
    subnav: [{ label: "Ojeté obytné dodávky", href: "/ojete-vozy/obytne-dodavky/" }],
    body: `
<h2>Pro koho je obytná dodávka</h2>
<p>Obytná dodávka (camper van) je ideální pro páry a aktivní cestovatele, kteří se často přesouvají. Díky šířce kolem 2,05 m a délce 5,4–6,4 m se řídí podobně jako velké SUV. Většina dodávek stojí na podvozku Fiat Ducato, prémiové modely na VW Crafter nebo Mercedes-Benz Sprinter.</p>
<h2>Na co se zaměřit při výběru</h2>
<ul>
<li><strong>Délka:</strong> 5,4 m pro maximální obratnost, 6,0–6,4 m pro oddělená podélná lůžka a větší koupelnu.</li>
<li><strong>Uspořádání lůžek:</strong> příčná postel šetří místo, podélná lůžka jsou pohodlnější a nemusíte přes sebe přelézat.</li>
<li><strong>Výška:</strong> varianty se zvedací střechou nabídnou další dvě místa na spaní.</li>
<li><strong>Motor a převodovka:</strong> pro časté cesty po dálnici doporučujeme alespoň 140 k, automat zvyšuje komfort.</li>
</ul>
<p>Rozdíly mezi dodávkou a ostatními typy obytných vozů shrnujeme v článku <a href="/poradna/alkovna-polointegral-integral-rozdily/">alkovna, polointegrál, nebo integrál</a>.</p>`,
    faq: [
      { q: "Kolik stojí nová obytná dodávka?", a: "Nové obytné dodávky začínají zhruba na 1,5 milionu Kč s DPH. Dobře vybavené modely s automatem a delší karoserií se pohybují kolem 2 až 2,5 milionu Kč." },
      { q: "Mohu obytnou dodávku používat jako běžné auto?", a: "Ano. S šířkou kolem 2 m a výškou pod 2,7 m se většina dodávek vejde na běžná parkoviště a je řiditelná s řidičákem B." },
      { q: "Kolik lidí může v obytné dodávce spát?", a: "Většina dodávek má dvě pevná místa na spaní. Varianty se zvedací střechou nebo rozkládacím sezením nabídnou až čtyři." },
    ],
  },
  "obytne-vozy": {
    path: "/obytne-vozy/",
    crumbs: [{ name: "Obytné vozy", href: "/obytne-vozy/" }],
    h1: "Obytné vozy",
    title: "Obytné vozy – prodej nových a ojetých obytňáků | Hykro Praha",
    description: "Alkovny, polointegrované a integrované obytné vozy Carado, Knaus, Weinsberg a Kabe skladem v Praze. Nové i ojeté obytňáky, výkup na protiúčet a financování.",
    lead: "Vyberte si z alkoven pro velké rodiny, oblíbených polointegrálů i komfortních integrovaných vozů. Všechny typy máme v areálu vedle sebe, abyste je mohli porovnat naživo.",
    image: photos.heroAreal,
    query: { categories: motorhomeCats },
    showConditionFilter: true,
    subnav: motorhomeSub,
    body: `
<h2>Typy obytných vozů</h2>
<p><a href="/obytne-vozy/alkovny/">Alkovna</a> má lůžko nad kabinou řidiče a nabízí nejvíc míst na spaní. <a href="/obytne-vozy/polointegrovane/">Polointegrovaný vůz</a> má nižší a aerodynamičtější nástavbu a je dnes nejprodávanějším typem. <a href="/obytne-vozy/integrovane/">Integrovaný vůz</a> má vlastní přední část s panoramatickým oknem a nabízí nejvyšší komfort.</p>
<h2>Obytné vozy do 3,5 tuny</h2>
<p>Většinu našich obytných vozů můžete řídit s řidičským průkazem skupiny B. Hlídejte ale užitečnou hmotnost: posádka, voda a výbava se do limitu musí vejít. Vše vysvětlujeme v článku <a href="/poradna/ridicsky-prukaz-b-obytny-vuz-3-5-t/">obytný vůz s řidičákem B</a>.</p>`,
    faq: [
      { q: "Jaký obytný vůz je nejlepší pro začátečníky?", a: "Pro první obytný vůz doporučujeme polointegrál do délky 7 m nebo obytnou dodávku. Jsou snadno ovladatelné a dobře se s nimi parkuje." },
      { q: "Jaká je spotřeba obytného vozu?", a: "Obytné vozy na podvozku Fiat Ducato mají obvykle spotřebu 10–13 litrů nafty na 100 km podle typu nástavby, zatížení a stylu jízdy." },
    ],
  },
  "obytne-vozy/alkovny": {
    path: "/obytne-vozy/alkovny/",
    crumbs: [{ name: "Obytné vozy", href: "/obytne-vozy/" }, { name: "Alkovny", href: "/obytne-vozy/alkovny/" }],
    h1: "Alkovny – obytné vozy pro celou rodinu",
    title: "Alkovny – obytné vozy pro rodiny skladem | Hykro Praha",
    description: "Obytné vozy s alkovnou Carado A, Weinsberg CaraHome a Knaus pro 4–7 osob. Nové i ojeté alkovny skladem v Praze, výkup na protiúčet a financování.",
    lead: "Alkovna má nad kabinou řidiče prostorné dvojlůžko, které zůstává ustlané po celou dovolenou. Proto je to nejoblíbenější volba rodin s dětmi.",
    image: "photo-ct-16601--.jpg",
    query: { categories: ["alkovny"] },
    showConditionFilter: true,
    subnav: motorhomeSub,
    body: `
<h2>Výhody alkovny</h2>
<ul>
<li>až 7 míst na spaní, z toho většina pevných,</li>
<li>velké úložné prostory a často garáž na kola,</li>
<li>nejvíc místa za rozumnou cenu.</li>
</ul>
<h2>Na co myslet</h2>
<p>Alkovna je vyšší (obvykle kolem 3,1–3,2 m) a citlivější na boční vítr. Před koupí si ověřte, kde budete vůz doma parkovat. Typy obytných vozů srovnáváme v článku <a href="/poradna/alkovna-polointegral-integral-rozdily/">alkovna, polointegrál, nebo integrál</a>.</p>`,
    faq: [
      { q: "Pro kolik osob je alkovna?", a: "Běžné alkovny nabízejí 4 až 6 míst na spaní, některé dispozice s palandou až 7." },
      { q: "Je alkovna vhodná na zimu?", a: "Moderní alkovny mají dobře izolovanou nástavbu a výkonné topení. Prostor v alkovně se vytápí díky stoupajícímu teplu velmi dobře." },
    ],
  },
  "obytne-vozy/polointegrovane": {
    path: "/obytne-vozy/polointegrovane/",
    crumbs: [{ name: "Obytné vozy", href: "/obytne-vozy/" }, { name: "Polointegrované vozy", href: "/obytne-vozy/polointegrovane/" }],
    h1: "Polointegrované obytné vozy",
    title: "Polointegrované obytné vozy (polointegrály) skladem | Hykro Praha",
    description: "Polointegrály Carado T, Weinsberg CaraSuite a CaraCore, Knaus Van Ti skladem v Praze. Nové i ojeté polointegrované obytné vozy do 3,5 t, financování od 5,6 %.",
    lead: "Polointegrál je nejprodávanější typ obytného vozu. Nízká aerodynamická nástavba znamená nižší spotřebu a příjemnou jízdu, přitom uvnitř je dost místa pro páry i menší rodiny.",
    image: "photo-ct-15828--.jpg",
    query: { categories: ["polointegrovane"] },
    showConditionFilter: true,
    subnav: motorhomeSub,
    body: `
<h2>Proč je polointegrál tak oblíbený</h2>
<p>Využívá původní kabinu podvozku, takže je jednodušší a levnější na údržbu než integrál. Nástavba plynule navazuje na kabinu, má menší čelní plochu než alkovna a díky tomu nižší spotřebu a menší citlivost na vítr.</p>
<h2>Polointegrál pro čtyři</h2>
<p>Mnoho modelů má nad sezením elektricky stahovací lůžko. Ve dne není vidět, večer ho jedním tlačítkem spustíte a vznikne další dvojlůžko. Hledejte v nabídce dispozice s označením „stahovací lůžko“.</p>`,
    faq: [
      { q: "Jaký je rozdíl mezi polointegrálem a integrálem?", a: "Polointegrál používá původní kabinu podvozku, integrál má vlastní přední část s velkým čelním sklem. Integrál nabízí lepší výhled a víc prostoru vpředu, polointegrál je levnější." },
      { q: "Vejde se polointegrál do 3,5 t?", a: "Většina polointegrálů do délky 7,5 m je homologována na 3 500 kg a lze je řídit s řidičákem B." },
    ],
  },
  "obytne-vozy/integrovane": {
    path: "/obytne-vozy/integrovane/",
    crumbs: [{ name: "Obytné vozy", href: "/obytne-vozy/" }, { name: "Integrované vozy", href: "/obytne-vozy/integrovane/" }],
    h1: "Integrované obytné vozy",
    title: "Integrované obytné vozy (integrály) – Knaus, Carado, Kabe | Hykro",
    description: "Integrované obytné vozy Knaus L!VE I, Carado I a Kabe s panoramatickým výhledem a nejvyšším komfortem. Prodej nových i ojetých integrálů v Praze.",
    lead: "Integrál nabízí panoramatický výhled, velký salon s otočnými sedadly a stahovací lůžko nad kabinou. Je to volba pro ty, kdo v obytném voze tráví týdny.",
    image: "photo-pg-6605---.jpg",
    query: { categories: ["integrovane"] },
    showConditionFilter: true,
    subnav: motorhomeSub,
    body: `
<h2>Výhody integrovaného vozu</h2>
<ul>
<li>velké panoramatické čelní okno a skvělý výhled,</li>
<li>kabina je plnohodnotnou součástí obytného prostoru,</li>
<li>stahovací lůžko nad kabinou bez kompromisů v prostoru,</li>
<li>lepší izolace kabiny a vhodnost pro celoroční provoz.</li>
</ul>
<p>Pro zimní cestování doporučujeme švédské integrály <a href="/znacky/kabe/">Kabe</a> s teplovodním podlahovým topením.</p>`,
    faq: [
      { q: "Jsou integrované vozy dražší na údržbu?", a: "Servis podvozku je stejný jako u jiných typů. Dražší může být výměna velkého čelního skla po poškození, proto doporučujeme připojištění skel." },
    ],
  },
  karavany: {
    path: "/karavany/",
    crumbs: [{ name: "Karavany", href: "/karavany/" }],
    h1: "Karavany",
    title: "Karavany – prodej nových a ojetých karavanů | Hykro Praha",
    description: "Karavany Weinsberg CaraOne, Knaus Sport a Azur, Tabbert, Fendt a Kabe skladem v Praze. Jednoosé i dvouosé karavany, nové i ojeté, financování od 5,6 %.",
    lead: "Karavan je nejdostupnější cesta ke karavaningu. Na místě ho odpojíte a s autem vyrážíte na výlety. Máme lehké karavany pro menší auta i luxusní dvouosé přívěsy.",
    image: "photo-ct-16853--.jpg",
    query: { categories: caravanCats },
    showConditionFilter: true,
    subnav: caravanSub,
    body: `
<h2>Jak vybrat karavan</h2>
<p>Začněte u auta. Maximální hmotnost brzděného přívěsu najdete v technickém průkazu a ta určuje, jak těžký karavan utáhnete. Doporučujeme, aby hmotnost naloženého karavanu nepřesáhla 85 % hmotnosti tažného vozu.</p>
<p>Pak vyberte dispozici podle počtu osob. Palanda pro děti, francouzská postel, oddělená lůžka nebo příčné dvojlůžko vzadu. Hodně záleží i na tom, jestli chcete jezdit jen v létě, nebo i v zimě.</p>
<h2>Řidičák na karavan</h2>
<p>S řidičákem B utáhnete přívěs do 750 kg nebo soupravu do 3 500 kg. Pro většinu rodinných karavanů budete potřebovat rozšíření B96 nebo skupinu BE. Vše vysvětlujeme v článku <a href="/poradna/ridicsky-prukaz-b-obytny-vuz-3-5-t/">řidičák B a karavan</a>.</p>`,
    faq: [
      { q: "Kolik stojí nový karavan?", a: "Nové rodinné karavany začínají zhruba na 600 000 Kč s DPH. Prémiové karavany Tabbert, Fendt nebo Kabe se pohybují od 800 000 Kč výš." },
      { q: "Jaké auto potřebuji na karavan?", a: "Na lehké karavany do 1 300 kg stačí běžné kombi nebo SUV. Pro rodinné karavany 1 500–2 000 kg doporučujeme silnější SUV nebo pick-up s dostatečnou povolenou hmotností přívěsu." },
    ],
  },
  "karavany/jednoose": {
    path: "/karavany/jednoose/",
    crumbs: [{ name: "Karavany", href: "/karavany/" }, { name: "Jednoosé karavany", href: "/karavany/jednoose/" }],
    h1: "Jednoosé karavany",
    title: "Jednoosé karavany – Weinsberg, Knaus, Tabbert skladem | Hykro",
    description: "Jednoosé karavany Weinsberg CaraOne, Knaus Sport, Südwind a Azur, Tabbert Senara skladem v Praze. Lehké i rodinné karavany pro 2–6 osob, financování od 5,6 %.",
    lead: "Jednoosé karavany jsou lehčí, snáz se s nimi manévruje a utáhne je širší okruh aut. Délky od 5 do 8 metrů pokryjí potřeby párů i rodin s dětmi.",
    image: "photo-ct-16219--.jpg",
    query: { categories: ["karavany-jednoose"] },
    showConditionFilter: true,
    subnav: caravanSub,
    body: `
<h2>Výhody jednoosého karavanu</h2>
<ul>
<li>nižší hmotnost a menší nároky na tažné vozidlo,</li>
<li>snadné ruční manévrování na místě (případně s mover systémem),</li>
<li>nižší pořizovací cena i provozní náklady.</li>
</ul>`,
    faq: [
      { q: "Do jaké délky se vyrábějí jednoosé karavany?", a: "Jednoosé karavany se běžně vyrábějí do celkové délky kolem 8 metrů a hmotnosti do 2 500 kg. Delší a těžší karavany mají dvě nápravy." },
    ],
  },
  "karavany/dvouose": {
    path: "/karavany/dvouose/",
    crumbs: [{ name: "Karavany", href: "/karavany/" }, { name: "Dvouosé karavany", href: "/karavany/dvouose/" }],
    h1: "Dvouosé karavany",
    title: "Dvouosé karavany – velké a luxusní přívěsy | Hykro Praha",
    description: "Dvouosé karavany Tabbert, Fendt, Kabe a Knaus pro dlouhé pobyty. Stabilní jízda, velký obytný prostor a celoroční výbava. Prodej a servis v Praze.",
    lead: "Dvouosé karavany nabízejí nejvíc prostoru a stabilní jízdu i ve vyšších rychlostech. Hodí se pro dlouhé pobyty a sezónní stání.",
    image: "photo-ct-16222--.jpg",
    query: { categories: ["karavany-dvouose"] },
    showConditionFilter: true,
    subnav: caravanSub,
    body: `
<h2>Kdy zvolit dvouosý karavan</h2>
<p>Dvouosý karavan je stabilnější za jízdy a unese víc výbavy. Je ideální pro rodiny, které jezdí na dlouhé pobyty, nebo pro sezónní stání v kempu. Počítejte ale s vyšší hmotností, a tedy silnějším tažným vozem a obvykle řidičákem BE.</p>
<p>Dvouosé karavany často objednáváme na zakázku podle vašich požadavků. Zavolejte nám a probereme dostupné modely a termíny.</p>`,
    faq: [
      { q: "Jaký řidičák potřebuji na dvouosý karavan?", a: "Kvůli vyšší hmotnosti obvykle skupinu BE, která umožňuje táhnout přívěs až do 3 500 kg." },
    ],
  },
  "ojete-vozy/obytne-dodavky": {
    path: "/ojete-vozy/obytne-dodavky/",
    crumbs: [{ name: "Ojeté vozy", href: "/ojete-vozy/" }, { name: "Ojeté obytné dodávky", href: "/ojete-vozy/obytne-dodavky/" }],
    h1: "Ojeté obytné dodávky",
    title: "Ojeté obytné dodávky – prověřené campery | Hykro Praha",
    description: "Ojeté obytné dodávky Bravia, Knaus a Carado se známou historií, hlavně z naší půjčovny. Kontrola před prodejem, prodloužená záruka a financování.",
    lead: "Prověřené obytné dodávky, většinou mladší tří let, se servisní historií z našeho servisu.",
    image: "photo-ct-21085--.jpg",
    query: { condition: "used", categories: ["obytne-dodavky"] },
    subnav: usedSub,
    body: `<p>Každou ojetou dodávku před prodejem kontrolujeme: těsnost nástavby, plynový a elektrický systém, podvozek i stav interiéru. Hledáte něco konkrétního? Zavolejte, část vozů ještě není zveřejněná.</p>`,
    faq: [{ q: "Lze ojetou obytnou dodávku financovat?", a: "Ano, úvěr i leasing sjednáme i na ojeté vozy z naší nabídky." }],
  },
  "ojete-vozy/obytne-vozy": {
    path: "/ojete-vozy/obytne-vozy/",
    crumbs: [{ name: "Ojeté vozy", href: "/ojete-vozy/" }, { name: "Ojeté obytné vozy", href: "/ojete-vozy/obytne-vozy/" }],
    h1: "Ojeté obytné vozy",
    title: "Ojeté obytné vozy – alkovny, polointegrály, integrály | Hykro",
    description: "Ojeté obytné vozy Carado, Weinsberg, Knaus a Kabe se známou historií. Alkovny, polointegrály a integrály po servisní kontrole, výkup na protiúčet.",
    lead: "Ojeté alkovny, polointegrály a integrály, převážně z naší půjčovny. Známe jejich historii a před prodejem prochází kompletní kontrolou.",
    image: "photo-ct-21738--.jpg",
    query: { condition: "used", categories: motorhomeCats },
    subnav: usedSub,
    body: `<p>Ojeté obytné vozy z půjčovny jsou obvykle 1–3 roky staré, pravidelně servisované a za výrazně nižší cenu než nové. Svůj stávající vůz můžete <a href="/vykup-a-komisni-prodej/">započítat na protiúčet</a>.</p>`,
    faq: [{ q: "Kolik kilometrů mívají ojeté vozy z půjčovny?", a: "Obvykle 10 000–30 000 km za sezónu. Nástavba ani podvozek tím nejsou opotřebované, protože vozy jsou pravidelně servisované." }],
  },
  "ojete-vozy/karavany": {
    path: "/ojete-vozy/karavany/",
    crumbs: [{ name: "Ojeté vozy", href: "/ojete-vozy/" }, { name: "Ojeté karavany", href: "/ojete-vozy/karavany/" }],
    h1: "Ojeté karavany",
    title: "Ojeté karavany – prověřené přívěsy | Hykro Praha",
    description: "Ojeté karavany Weinsberg, Knaus, Tabbert a Fendt po servisní kontrole. Výkup a protiúčet, financování a servis na jednom místě v Praze.",
    lead: "Ojeté karavany z protiúčtů a komisního prodeje po kontrole v našem servisu.",
    image: "photo-ct-16857--.jpg",
    query: { condition: "used", categories: caravanCats },
    subnav: usedSub,
    body: `<p>Ojeté karavany se u nás rychle prodávají. Pokud teď žádný neodpovídá vašim představám, nechte nám kontakt a dáme vám vědět, jakmile se vhodný karavan objeví.</p>`,
    faq: [{ q: "Na co si dát pozor u ojetého karavanu?", a: "Hlavně na vlhkost v nástavbě, stav podvozku a pneumatik (stáří nad 6 let je důvod k výměně) a revizi plynu. Všechny tyto věci kontrolujeme před prodejem." }],
  },
};
