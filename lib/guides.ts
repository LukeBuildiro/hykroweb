import { photos } from "./img";
import { flagshipGuide } from "./guide-flagship";

export type Guide = {
  slug: string;
  title: string; // H1
  metaTitle: string;
  description: string;
  lead: string;
  image: string;
  updated: string; // ISO
  published?: string; // ISO
  featured?: boolean; // vlajkový článek (zvýrazněný v poradně)
  author?: { name: string; url: string; role: string; bio: string };
  takeaways?: string[]; // box „Co se dozvíte / v kostce“
  readingMin: number;
  body: string; // HTML (vlastní obsah)
  faq?: { q: string; a: string }[];
  related?: { label: string; href: string }[];
};

const baseGuides: Guide[] = [
  {
    slug: "alkovna-polointegral-integral-rozdily",
    title: "Alkovna, polointegrál, nebo integrál? Rozdíly a pro koho se který hodí",
    metaTitle: "Alkovna vs. polointegrál vs. integrál: rozdíly obytných vozů",
    description: "Srovnání typů obytných vozů: alkovna, polointegrovaný a integrovaný vůz a obytná dodávka. Výhody, nevýhody, cena a pro koho se který typ hodí.",
    lead: "Obytné vozy se dělí podle toho, jak je nástavba spojená s kabinou řidiče. Od toho se odvíjí počet lůžek, jízdní vlastnosti i cena. Tady je přehled, který vám pomůže zúžit výběr.",
    image: "photo-ct-16604--.jpg",
    updated: "2026-12-07",
    readingMin: 7,
    body: `
<h2>Rychlé srovnání</h2>
<table>
<thead><tr><th>Typ</th><th>Lůžka</th><th>Hlavní výhoda</th><th>Pro koho</th></tr></thead>
<tbody>
<tr><td><a href="/obytne-dodavky/">Obytná dodávka</a></td><td>2–4</td><td>kompaktní, jezdí jako velké auto</td><td>páry, aktivní dovolená, město</td></tr>
<tr><td><a href="/obytne-vozy/alkovny/">Alkovna</a></td><td>4–7</td><td>nejvíc lůžek za rozumnou cenu</td><td>rodiny s dětmi</td></tr>
<tr><td><a href="/obytne-vozy/polointegrovane/">Polointegrál</a></td><td>2–5</td><td>nízká aerodynamická střecha, nižší spotřeba</td><td>páry i menší rodiny</td></tr>
<tr><td><a href="/obytne-vozy/integrovane/">Integrál</a></td><td>4–5</td><td>panoramatický výhled a největší komfort</td><td>náročnější cestovatelé</td></tr>
</tbody>
</table>

<h2>Alkovna: nejvíc místa na spaní</h2>
<p>Alkovna má nad kabinou řidiče typický „nos“, ve kterém je pevné dvojlůžko. Lůžko zůstává ustlané po celou dovolenou a dole přitom zbude místo na sezení a další postele. Proto je alkovna nejčastější volbou rodin se dvěma až čtyřmi dětmi.</p>
<p>Nevýhodou je vyšší čelní plocha. Vůz je citlivější na boční vítr a má o něco vyšší spotřebu. Do podzemních garáží nebo pod nízké průjezdy se alkovna obvykle nevejde.</p>

<h2>Polointegrovaný vůz: zlatá střední cesta</h2>
<p>Polointegrál využívá původní kabinu podvozku, ke které je napojená nízká nástavba. Má lepší aerodynamiku, menší spotřebu a jezdí se s ním příjemněji než s alkovnou. Nad sezením často bývá elektricky stahovací lůžko, takže i polointegrál pojme čtyři osoby.</p>
<p>Je to dnes nejprodávanější typ obytného vozu. Hodí se pro páry, které chtějí komfort, i pro rodiny s jedním nebo dvěma dětmi.</p>

<h2>Integrovaný vůz: komfort a výhled</h2>
<p>U integrálu výrobce kabinu podvozku nahrazuje vlastní přední částí s velkým panoramatickým oknem. Kabina je součástí obytného prostoru, otočná sedadla vytvoří velký salon a nad kabinou je stahovací lůžko. Integrál nabízí nejlepší výhled, izolaci a pocit prostoru.</p>
<p>Je to nejdražší varianta a díky širokému čelnímu sklu i o něco náročnější na opravy po nehodě. Pokud ale chcete v obytném voze trávit týdny, ocení se každý centimetr.</p>

<h2>A co obytná dodávka?</h2>
<p>Obytná dodávka (camper van) vzniká vestavbou do skříňové dodávky, nejčastěji Fiat Ducato nebo VW Crafter. Šířka kolem 2,05 m znamená, že s ní zaparkujete na běžném parkovišti a projedete úzké horské silnice. Za kompaktnost se platí menším prostorem v koupelně a obvykle jen dvěma lůžky.</p>

<h2>Jak vybrat</h2>
<ul>
<li><strong>Kolik vás pojede?</strong> Čtyři a více osob na pevných lůžkách: alkovna. Dva lidé: dodávka nebo polointegrál.</li>
<li><strong>Kde budete parkovat doma?</strong> Výška nad 3 m vylučuje většinu garáží a některá parkoviště.</li>
<li><strong>Jak často pojedete?</strong> Kdo jezdí i mimo sezónu, ocení lepší izolaci integrálu.</li>
<li><strong>Jaký máte řidičák?</strong> Většina vozů do 7 m se vejde do 3,5 t, ale s plnou výbavou to bývá těsné. Více v článku <a href="/poradna/ridicsky-prukaz-b-obytny-vuz-3-5-t/">Obytný vůz s řidičákem B</a>.</li>
</ul>
<p>Nejlepší je vozy porovnat naživo. V našem areálu v Řeporyjích máme všechny typy vedle sebe, takže za jedno odpoledne zjistíte, co vám sedí.</p>
`,
    faq: [
      { q: "Který typ obytného vozu je nejlevnější?", a: "Obecně obytná dodávka a alkovna, u nových vozů od zhruba 1,5 milionu Kč. Polointegrály začínají o něco výš a integrované vozy jsou nejdražší." },
      { q: "Jaký obytný vůz je nejlepší pro rodinu se dvěma dětmi?", a: "Nejpraktičtější je alkovna nebo polointegrál se stahovacím lůžkem a čtyřmi pevnými místy na spaní. Děti mohou spát v alkovně a rodiče vzadu, aniž by se muselo každý večer přestýlat." },
      { q: "Lze s polointegrálem nebo integrálem jezdit s řidičákem B?", a: "Ano, pokud má vůz celkovou hmotnost do 3 500 kg. Většina polointegrálů a mnoho integrálů do délky 7,5 m se do tohoto limitu vejde." },
    ],
    related: [
      { label: "Obytné vozy skladem", href: "/obytne-vozy/" },
      { label: "Obytné dodávky skladem", href: "/obytne-dodavky/" },
    ],
  },
  {
    slug: "jak-vybrat-obytny-vuz",
    title: "Jak vybrat obytný vůz: 9 otázek, které si položit před koupí",
    metaTitle: "Jak vybrat obytný vůz – praktický návod před koupí",
    description: "Praktický průvodce výběrem obytného vozu nebo karavanu: rozpočet, dispozice, hmotnost, podvozek, výbava a na co se ptát prodejce. Rady od prodejce s 30letou praxí.",
    lead: "Koupě obytného vozu je velké rozhodnutí. Za třicet let prodeje jsme viděli, co lidem dělá radost i na co po roce nadávají. Těchto devět otázek vám pomůže vybrat vůz, ve kterém budete spokojení.",
    image: photos.lot,
    updated: "2026-12-07",
    readingMin: 8,
    body: `
<h2>1. Karavan, nebo obytný vůz?</h2>
<p><a href="/karavany/">Karavan</a> je levnější, na místě ho odpojíte a s autem jezdíte na výlety. Vyžaduje ale dostatečně silné tažné vozidlo a cestování je pomalejší. <a href="/obytne-vozy/">Obytný vůz</a> je pohodlnější na cestu, rychleji zakempujete a snáz se přesouváte z místa na místo. Pokud jezdíte hlavně na jedno místo na týden a déle, vyplatí se karavan. Pokud rádi poznáváte více míst, zvolte obytný vůz nebo dodávku.</p>

<h2>2. Kolik lidí bude spát na pevných lůžkách?</h2>
<p>Počítejte s tím, kolik lidí pojede běžně, ne výjimečně. Rozkládání sezení každý večer omrzí. Pro rodiny jsou ideální dispozice s palandou nebo alkovnou, páry ocení oddělená podélná lůžka nebo francouzskou postel.</p>

<h2>3. Jaký je reálný rozpočet?</h2>
<p>Kromě ceny vozu počítejte s výbavou (nosič kol, markýza, solár, kempingový nábytek), pojištěním a servisem. Rozumná rezerva je 5–10 % z ceny vozu. Pomoci může <a href="/financovani/">financování od 5,6 % ročně</a>.</p>

<h2>4. Vejdu se do 3,5 tuny?</h2>
<p>S řidičákem skupiny B můžete řídit vůz do celkové hmotnosti 3 500 kg. Pozor na užitečnou zátěž: cestující, voda, plyn, kola a zavazadla snadno přidají 400–600 kg. Podrobnosti najdete v článku <a href="/poradna/ridicsky-prukaz-b-obytny-vuz-3-5-t/">Obytný vůz s řidičákem B</a>.</p>

<h2>5. Jaká dispozice mi sedí?</h2>
<ul>
<li><strong>Francouzská postel</strong> šetří místo, ale jeden spáč musí přelézat.</li>
<li><strong>Oddělená podélná lůžka</strong> jsou pohodlná pro dva, často s garáží pod nimi.</li>
<li><strong>Královské (ostrovní) lůžko</strong> je přístupné ze tří stran, zabere ale nejvíc místa.</li>
<li><strong>Palanda</strong> je nejlepší řešení pro děti.</li>
</ul>

<h2>6. Podvozek a motor</h2>
<p>Většina vozů stojí na Fiatu Ducato, dále se používají Ford Transit, VW Crafter, MAN a Mercedes-Benz Sprinter. Pro plně naložený vůz doporučujeme motor alespoň 140 koní. Automatická převodovka je příplatková, ale na dlouhých trasách ji oceníte.</p>

<h2>7. Zimní použití</h2>
<p>Pokud chcete jezdit na hory, hledejte vytápěné nádrže, dobrou izolaci a výkonné topení (Truma Combi 6, teplovodní topení Alde). Nejdál jsou v tomhle švédské vozy <a href="/znacky/kabe/">Kabe</a>.</p>

<h2>8. Nový, nebo ojetý?</h2>
<p>Nový vůz si nakonfigurujete a máte na něj plnou záruku. Ojetý je levnější a hned k dispozici. Srovnání najdete v článku <a href="/poradna/novy-nebo-ojety-obytny-vuz/">Nový, nebo ojetý obytný vůz</a>.</p>

<h2>9. Kdo se o vůz postará?</h2>
<p>Záruka na těsnost nástavby (u některých značek až 10 let) platí jen při pravidelné roční kontrole v autorizovaném servisu. Vyplatí se kupovat tam, kde je servis přímo na místě. U nás najdete <a href="/servis/">servis karavanů a obytných vozů</a> ve stejném areálu jako prodejnu.</p>
`,
    faq: [
      { q: "Kolik stojí nový obytný vůz?", a: "Nové obytné dodávky a alkovny začínají zhruba na 1,5 milionu Kč s DPH, dobře vybavené polointegrály se pohybují kolem 1,7 až 2,3 milionu Kč a integrované vozy začínají nad 2 miliony Kč." },
      { q: "Kdy je nejlepší čas na koupi obytného vozu?", a: "Nejvýhodnější nabídky bývají na podzim a v zimě, kdy prodejci vyprodávají skladové a předváděcí vozy před příchodem nového modelového roku." },
    ],
    related: [
      { label: "Nové vozy skladem", href: "/nove-vozy/" },
      { label: "Ojeté vozy", href: "/ojete-vozy/" },
    ],
  },
  {
    slug: "ridicsky-prukaz-b-obytny-vuz-3-5-t",
    title: "Obytný vůz a karavan s řidičákem B: limit 3,5 t a na co si dát pozor",
    metaTitle: "Řidičák B a obytný vůz do 3,5 t – co smíte řídit",
    description: "Jaký obytný vůz a karavan můžete řídit s řidičským průkazem B? Limit 3,5 t, B96, BE, užitečná hmotnost a chystaná změna EU na 4,25 t srozumitelně.",
    lead: "Většina zájemců o obytný vůz má řidičák skupiny B. Ten stačí, ale je potřeba hlídat celkovou hmotnost vozu. U karavanu zase rozhoduje hmotnost celé soupravy.",
    image: photos.roadKnaus,
    updated: "2026-12-07",
    readingMin: 6,
    body: `
<h2>Obytný vůz: rozhoduje největší povolená hmotnost</h2>
<p>Se skupinou B smíte řídit vozidlo s největší technicky přípustnou hmotností do <strong>3 500 kg</strong>. Údaj najdete v technickém průkazu. Nejde o to, kolik vůz váží prázdný, ale na kolik je homologovaný.</p>
<p>Většina obytných dodávek, polointegrálů a mnoho alkoven do délky zhruba 7 metrů je homologována právě na 3 500 kg. Větší vozy mají 4 250 kg a víc a na ty potřebujete skupinu C1.</p>

<h2>Pozor na užitečnou hmotnost</h2>
<p>Pohotovostní hmotnost vozu bývá 2 800–3 100 kg. Do limitu 3 500 kg se pak musí vejít posádka, voda, plyn, jídlo, kola a další výbava. U větších vozů to může být jen 300–400 kg. Při kontrole se váží skutečná hmotnost a za překročení hrozí pokuta i problém s pojišťovnou.</p>
<ul>
<li>Jezděte s minimem vody v nádrži, doplňte ji až v kempu.</li>
<li>Příslušenství z výroby (markýza, nosič, klimatizace) snižuje užitečnou zátěž.</li>
<li>U některých modelů lze vůz přehomologovat na vyšší hmotnost, pak už ale potřebujete C1.</li>
</ul>

<h2>Karavan: hmotnost celé soupravy</h2>
<p>S řidičákem B můžete táhnout:</p>
<ul>
<li>přívěs do 750 kg za libovolné vozidlo do 3,5 t, nebo</li>
<li>těžší přívěs, pokud souprava (auto + karavan) nepřekročí <strong>3 500 kg</strong>.</li>
</ul>
<p>S rozšířením <strong>B96</strong> (kurz v autoškole bez zkoušky z pravidel) smí souprava vážit až <strong>4 250 kg</strong>. Pro těžší soupravy je potřeba skupina <strong>BE</strong>, která umožní přívěs až do 3 500 kg.</p>
<p>Vždy také platí limit tažného zařízení vozu uvedený v technickém průkazu. Prakticky to znamená, že na většinu rodinných <a href="/karavany/jednoose/">jednoosých karavanů</a> stačí B96 nebo BE, u lehkých karavanů do 1 300 kg často i samotné B.</p>

<h2>Chystaná změna: obytné vozy do 4,25 t s řidičákem B</h2>
<p>Evropská unie v roce 2025 schválila novou směrnici o řidičských průkazech. Ta umožní řidičům se skupinou B řídit i obytné vozy do 4 250 kg. Podmínky (praxe, případně školení) a termín účinnosti si stanoví jednotlivé státy při převzetí směrnice do svých zákonů, na což mají několik let. Dokud česká legislativa změnu nepřevezme, platí limit 3,5 t.</p>

<h2>Shrnutí</h2>
<ul>
<li>Obytný vůz do 3 500 kg: stačí B.</li>
<li>Souprava do 4 250 kg: B96.</li>
<li>Souprava s přívěsem nad 750 kg nad 4 250 kg: BE.</li>
<li>Obytný vůz nad 3 500 kg: C1.</li>
</ul>
<p>Nevíte si rady, jestli se vybraný vůz vejde do vašeho řidičáku? Zavolejte nám, rádi vám to spočítáme.</p>
`,
    faq: [
      { q: "Mohu s řidičákem B řídit obytný vůz 4,25 t?", a: "Zatím ne. Na vůz nad 3 500 kg potřebujete skupinu C1. Nová směrnice EU to v budoucnu umožní, ale musí ji nejdřív převzít česká legislativa." },
      { q: "Jaký karavan utáhnu s řidičákem B?", a: "Přívěs do 750 kg kdykoli, těžší karavan jen tehdy, když celková hmotnost auta a karavanu nepřekročí 3 500 kg. S rozšířením B96 může souprava vážit až 4 250 kg." },
      { q: "Kde zjistím hmotnost obytného vozu?", a: "V technickém průkazu (osvědčení o registraci) v kolonce F.2 najdete největší technicky přípustnou hmotnost. Pohotovostní hmotnost je v kolonce G." },
    ],
    related: [
      { label: "Obytné vozy do 3,5 t skladem", href: "/obytne-vozy/" },
      { label: "Karavany skladem", href: "/karavany/" },
    ],
  },
  {
    slug: "zazimovani-obytneho-vozu-a-karavanu",
    title: "Zazimování obytného vozu a karavanu: kompletní checklist",
    metaTitle: "Zazimování obytného vozu a karavanu – postup krok za krokem",
    description: "Jak správně zazimovat obytný vůz nebo karavan: vypuštění vody, baterie, plyn, pneumatiky, větrání a zimní úschova. Checklist od servisu Hykro.",
    lead: "Nejdražší opravy, které v servisu vidíme na jaře, vznikají v zimě: popraskané vodní rozvody, vybité baterie a plíseň. Stačí přitom hodina práce na podzim.",
    image: photos.service,
    updated: "2026-12-07",
    readingMin: 5,
    body: `
<h2>1. Voda: vypustit všechno</h2>
<ul>
<li>Vypusťte nádrž na čistou vodu a odpadní nádrž.</li>
<li>Otevřete všechny kohoutky (teplou i studenou polohu) a sprchu.</li>
<li>Vypusťte bojler. U topení Truma otevřete bezpečnostní vypouštěcí ventil.</li>
<li>Vyprázdněte a vymyjte kazetu WC, těsnění ošetřete přípravkem na gumu.</li>
<li>Kohoutky nechte přes zimu otevřené.</li>
</ul>

<h2>2. Baterie</h2>
<p>Obytnou i startovací baterii plně nabijte. Pokud vůz nebude připojen na proud, baterie odpojte, ideálně je přes zimu dobíjejte udržovací nabíječkou. Hluboce vybitá AGM nebo gelová baterie se často už nevzpamatuje.</p>

<h2>3. Plyn</h2>
<p>Zavřete ventily na lahvích i spotřebičích. Lahve je lepší uskladnit mimo vůz na větraném místě.</p>

<h2>4. Interiér a větrání</h2>
<ul>
<li>Vyndejte potraviny, otevřete lednici a nechte ji pootevřenou.</li>
<li>Matrace a polštáře postavte na hranu, aby kolem nich proudil vzduch.</li>
<li>Do interiéru dejte pohlcovač vlhkosti.</li>
<li>Střešní okna nechte v poloze pro větrání, pokud to stání pod střechou dovolí.</li>
</ul>

<h2>5. Exteriér a podvozek</h2>
<ul>
<li>Vůz umyjte, ošetřete těsnění oken a dveří.</li>
<li>Zvyšte tlak v pneumatikách o 0,5 bar, u karavanu odlehčete kola podpěrami.</li>
<li>Natankujte plnou nádrž (omezí kondenzaci vody).</li>
<li>Uvolněte ruční brzdu karavanu a zajistěte kola klíny.</li>
</ul>

<h2>6. Kde vůz přezimovat</h2>
<p>Nejlepší je kryté nebo alespoň hlídané stání. Plachta přímo na voze často škodí, protože pod ní kondenzuje vlhkost. V Řeporyjích nabízíme <a href="/servis/">zimní úschovu v hlídaném areálu</a> a na jaře připravíme vůz na sezónu včetně kontroly těsnosti.</p>

<h2>Na jaře nezapomeňte</h2>
<p>Před první cestou propláchněte vodní systém dezinfekcí, zkontrolujte těsnost plynu a stáří hadic regulátoru a nechte provést roční kontrolu těsnosti nástavby, která je podmínkou záruky výrobce.</p>
`,
    faq: [
      { q: "Musím obytný vůz zazimovat, když s ním jezdím i v zimě?", a: "Pokud vůz pravidelně používáte a topíte v něm, vodu vypouštět nemusíte. Při delším odstavení v mrazu ale vodní systém vypusťte vždy." },
      { q: "Kolik stojí zimní úschova karavanu?", a: "Cena závisí na délce vozu a typu stání. Aktuální ceník vám rádi pošleme, napište na servis@hykro.cz nebo zavolejte na +420 725 737 444." },
    ],
    related: [{ label: "Servis a zimní úschova", href: "/servis/" }],
  },
  {
    slug: "novy-nebo-ojety-obytny-vuz",
    title: "Nový, nebo ojetý obytný vůz? Srovnání výhod a rizik",
    metaTitle: "Nový nebo ojetý obytný vůz – co se vyplatí víc",
    description: "Srovnání nového a ojetého obytného vozu: cena, ztráta hodnoty, záruka, výbava a na co si dát pozor u ojetin. Jak poznat zatečenou nástavbu.",
    lead: "Obytné vozy ztrácejí hodnotu pomaleji než osobní auta, takže i ojetina může být výborná koupě. Záleží ale na tom, odkud pochází a jak se o ni majitel staral.",
    image: "photo-ct-21716--.jpg",
    updated: "2026-12-07",
    readingMin: 5,
    body: `
<h2>Kdy se vyplatí nový vůz</h2>
<ul>
<li>Chcete konkrétní dispozici a výbavu podle sebe.</li>
<li>Plánujete vůz držet 6 a více let.</li>
<li>Chcete plnou záruku výrobce a záruku těsnosti nástavby 7–10 let.</li>
<li>Kupujete na firmu a uplatníte DPH a odpisy.</li>
</ul>
<p>Výhodnou kompromisní volbou jsou <strong>skladové a předváděcí vozy</strong>. Jsou nové nebo s minimem kilometrů, mají plnou záruku a bývají zlevněné o stovky tisíc korun. Najdete je v nabídce <a href="/nove-vozy/">nových vozů</a> s označením Akce nebo Předváděcí.</p>

<h2>Kdy se vyplatí ojetý vůz</h2>
<ul>
<li>Chcete ušetřit a vyzkoušet si, jestli vám karavaning sedí.</li>
<li>Potřebujete vůz hned, ne za několik měsíců.</li>
<li>Nevadí vám starší design nebo menší výbava.</li>
</ul>

<h2>Na co si dát pozor u ojetin</h2>
<h3>Vlhkost v nástavbě</h3>
<p>Zatečená nástavba je nejdražší skrytá vada. Měkká podlaha, skvrny na stropu, zápach plísně nebo boulící se stěny jsou varovné signály. Profesionální kontrola vlhkoměrem trvá pár minut.</p>
<h3>Servisní historie</h3>
<p>Ptejte se na záznamy o ročních kontrolách těsnosti, servisu podvozku a revizi plynu.</p>
<h3>Původ vozu</h3>
<p>Naše <a href="/ojete-vozy/">ojeté vozy</a> pocházejí většinou z naší vlastní půjčovny nebo od zákazníků, kteří u nás vůz kupovali a servisovali. Známe jejich historii, před prodejem projdou servisní kontrolou a nabízíme na ně <a href="/financovani/">prodlouženou záruku až 36 měsíců</a>.</p>

<h2>Prodáváte svůj starší vůz?</h2>
<p>Váš současný karavan nebo obytný vůz můžeme vykoupit nebo započítat na protiúčet s bonusem až 20 000 Kč. Více na stránce <a href="/vykup-a-komisni-prodej/">výkup a komisní prodej</a>.</p>
`,
    faq: [
      { q: "Kolik ztrácí obytný vůz na hodnotě?", a: "Orientačně 10–15 % v prvním roce a poté zhruba 5–8 % ročně. Ztráta je výrazně nižší než u osobních aut, záleží ale na značce, stavu a poptávce po dané dispozici." },
      { q: "Je ojetý vůz z půjčovny dobrá koupě?", a: "Pokud pochází z dobře vedené půjčovny, ano. Vozy z půjčoven jsou pravidelně servisované, mají známou historii a obvykle nízké stáří." },
    ],
    related: [
      { label: "Ojeté obytné vozy", href: "/ojete-vozy/" },
      { label: "Výkup a protiúčet", href: "/vykup-a-komisni-prodej/" },
    ],
  },
  {
    slug: "financovani-a-pojisteni-obytneho-vozu",
    title: "Financování a pojištění obytného vozu: úvěr, leasing a havarijní pojištění",
    metaTitle: "Financování a pojištění obytného vozu a karavanu",
    description: "Jak financovat koupi obytného vozu nebo karavanu: úvěr, leasing, akontace, vzorová kalkulace. Co pokrývá havarijní pojištění a prodloužená záruka.",
    lead: "Obytný vůz nemusíte platit najednou. Úvěr nebo leasing lze vyřídit přímo u nás během jedné návštěvy a k vozu sjednáme i pojištění.",
    image: "photo-ct-15976--.jpg",
    updated: "2026-12-07",
    readingMin: 5,
    body: `
<h2>Úvěr, nebo leasing?</h2>
<p><strong>Spotřebitelský úvěr</strong> je nejčastější volba soukromých osob. Vůz je od začátku váš, akontace bývá od 0 do 30 %. <strong>Finanční leasing</strong> využívají hlavně podnikatelé a firmy, protože splátky jsou daňově uznatelným nákladem.</p>

<h2>Jak to u nás funguje</h2>
<ol>
<li>Vyberete si vůz z nabídky nových nebo ojetých vozů.</li>
<li>Připravíme kalkulaci na míru u našich partnerů Moneta Auto a ČS Leasing.</li>
<li>Schválení zpravidla trvá do 24 hodin.</li>
<li>Podepíšete smlouvy a vyzvednete si vůz.</li>
</ol>
<p>Aktuálně nabízíme financování s úrokem od 5,6 % ročně, nebo místo zvýhodněného úroku cashback 20 000 Kč s DPH. Podrobnosti a vzorové kalkulace najdete na stránce <a href="/financovani/">financování</a>.</p>

<h2>Pojištění obytného vozu</h2>
<h3>Povinné ručení</h3>
<p>Povinné pro každé registrované vozidlo, karavan včetně. Kryje škody, které způsobíte jiným.</p>
<h3>Havarijní pojištění</h3>
<p>Kryje škody na vašem voze: nehodu, krádež, živel, vandalismus. U obytných vozů doporučujeme připojištění vybavení, skel a asistenci s odtahem i pro vozy nad 3,5 t. Při financování je havarijní pojištění obvykle podmínkou.</p>
<h3>Prodloužená záruka</h3>
<p>Ve spolupráci s Defend Insurance nabízíme prodloužení záruky na podvozkovou část až o 36 měsíců po skončení standardní dvouleté záruky. Chrání vás před drahými opravami motoru a převodovky.</p>
`,
    faq: [
      { q: "Jakou akontaci potřebuji na obytný vůz?", a: "Záleží na typu financování. U našich vzorových kalkulací počítáme s akontací 30 %, ale lze sjednat i nižší. Kalkulaci vám připravíme na míru." },
      { q: "Lze financovat i ojetý obytný vůz?", a: "Ano, úvěr i leasing lze sjednat na nové i ojeté vozy z naší nabídky." },
    ],
    related: [{ label: "Financování a vzorové kalkulace", href: "/financovani/" }],
  },
];

export const guides: Guide[] = [flagshipGuide, ...baseGuides];

export function getGuide(slug: string) {
  return guides.find((g) => g.slug === slug);
}
