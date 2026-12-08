import { img, photos } from "./img";
import type { Guide } from "./guides";

const fig = (src: string, alt: string, caption: string) =>
  `<figure><img src="${img(src)}" alt="${alt}" loading="lazy" width="1200" height="675" /><figcaption>${caption}</figcaption></figure>`;

/**
 * Vzorový „vlajkový“ článek podle SEO standardů (Visibility).
 * Cílové dotazy: kolik stojí obytný vůz, cena obytného vozu, náklady na provoz obytného vozu,
 * cena karavanu, obytný vůz koupě vs. půjčení.
 */
export const flagshipGuide: Guide = {
  slug: "kolik-stoji-obytny-vuz",
  title: "Kolik stojí obytný vůz v roce 2027: ceny, provoz a skryté náklady",
  metaTitle: "Kolik stojí obytný vůz 2027: ceny nových i ojetých a náklady na provoz",
  description:
    "Kolik stojí obytný vůz a karavan v roce 2027? Ceny nových i ojetých vozů podle typu, roční náklady na provoz, pojištění, financování a srovnání koupě s půjčováním.",
  lead:
    "Cena obytného vozu nekončí u částky v ceníku. Spočítali jsme, kolik zaplatíte za nový i ojetý vůz podle typu, kolik stojí rok provozu a kdy se koupě vyplatí víc než půjčovna.",
  image: photos.roadKnaus,
  published: "2026-12-08",
  updated: "2026-12-08",
  readingMin: 14,
  featured: true,
  author: {
    name: "Visibility",
    url: "https://www.visibility.cz/",
    role: "Obsah připravila agentura Visibility",
    bio: "Specialisté na SEO a obsahový marketing. Článek vznikl ve spolupráci s prodejním a servisním týmem Hykro, který údaje o cenách a provozu odborně zkontroloval.",
  },
  takeaways: [
    "Nový obytný vůz pořídíte zhruba od 1,4 milionu Kč (dodávka nebo alkovna), integrované vozy se pohybují od 2,2 milionu Kč výš.",
    "Nový karavan stojí přibližně od 600 tisíc Kč, prémiové severské karavany přesahují 1,5 milionu Kč.",
    "Roční provoz bez paliva vychází typicky na 45 až 120 tisíc Kč. K tomu je třeba připočítat ztrátu hodnoty, která je u nového vozu největší položkou.",
    "Silniční daň obytné vozy v osobním užívání neplatí. Roční dálniční známka stojí 2 570 Kč.",
    "Čistě finančně se koupě proti půjčovně vyrovná zhruba při 7 až 8 týdnech cestování ročně. Vlastní vůz ale nabízí volnost na víkendy a zůstatkovou hodnotu.",
  ],
  body: `
<h2 id="shrnuti-cen">Ceny obytných vozů v kostce</h2>
<p>Obytné vozy se v posledních letech cenově ustálily. Po prudkém zdražení v letech 2021 až 2023, kdy chyběly podvozky i komponenty, se nabídka nových vozů vrátila k normálu a výrobci opět nabízejí akční ceny i skladové vozy k okamžitému odběru. Pro orientaci uvádíme rozpětí cen, za které se v České republice prodávají nové vozy včetně DPH.</p>

<div class="table-wrap">
<table>
<caption>Orientační ceny nových obytných vozů a karavanů v ČR (s DPH, 2027)</caption>
<thead><tr><th>Typ vozu</th><th>Základní výbava</th><th>Dobře vybavený vůz</th><th>Typický počet lůžek</th></tr></thead>
<tbody>
<tr><td><a href="/obytne-dodavky/">Obytná dodávka</a></td><td>1,4 až 1,7 mil. Kč</td><td>1,8 až 2,3 mil. Kč</td><td>2 až 4</td></tr>
<tr><td><a href="/obytne-vozy/alkovny/">Alkovna</a></td><td>1,5 až 1,8 mil. Kč</td><td>1,9 až 2,3 mil. Kč</td><td>4 až 7</td></tr>
<tr><td><a href="/obytne-vozy/polointegrovane/">Polointegrovaný vůz</a></td><td>1,6 až 1,9 mil. Kč</td><td>2,0 až 2,8 mil. Kč</td><td>2 až 5</td></tr>
<tr><td><a href="/obytne-vozy/integrovane/">Integrovaný vůz</a></td><td>2,2 až 2,6 mil. Kč</td><td>2,7 až 4,5 mil. Kč</td><td>4 až 5</td></tr>
<tr><td><a href="/karavany/jednoose/">Karavan jednoosý</a></td><td>0,6 až 0,8 mil. Kč</td><td>0,9 až 1,4 mil. Kč</td><td>2 až 6</td></tr>
<tr><td><a href="/karavany/dvouose/">Karavan dvouosý</a></td><td>1,1 až 1,4 mil. Kč</td><td>1,5 až 2,5 mil. Kč</td><td>4 až 7</td></tr>
</tbody>
</table>
</div>
<p class="note">Ceny jsou orientační a vycházejí z aktuální nabídky na českém trhu. Konkrétní cenu ovlivňuje značka, podvozek, motorizace a příplatková výbava. Aktuální ceny skladových vozů najdete v nabídce <a href="/obytne-vozy/">obytných vozů</a> a <a href="/karavany/">karavanů</a>.</p>

${fig(photos.lot, "Nové obytné vozy a karavany v areálu Hykro v Praze-Řeporyjích", "Nejlepší představu o cenách získáte při porovnání vozů naživo. V areálu Hykro stojí všechny typy vedle sebe.")}

<h2 id="co-ovlivnuje-cenu">Co nejvíc ovlivňuje cenu obytného vozu</h2>
<p>Dva vozy stejné délky se mohou cenově lišit i o milion korun. Rozdíl dělá hlavně těchto pět faktorů.</p>
<ol>
<li><strong>Typ nástavby.</strong> Integrovaný vůz má vlastní přední část s panoramatickým oknem, a proto je nejdražší. Dodávky a alkovny jsou nejdostupnější.</li>
<li><strong>Podvozek a motor.</strong> Fiat Ducato s manuální převodovkou je základ. Automatická převodovka, silnější motor, Mercedes-Benz Sprinter nebo pohon 4×4 přidají 100 až 400 tisíc Kč.</li>
<li><strong>Značka a třída.</strong> Vstupní značky jako <a href="/znacky/carado/">Carado</a> nebo <a href="/znacky/weinsberg/">Weinsberg</a> nabízejí nejlepší poměr ceny a výbavy. Prémiové značky jako <a href="/znacky/kabe/">Kabe</a> nebo <a href="/znacky/fendt/">Fendt</a> stojí víc, ale nabízejí lepší izolaci a materiály.</li>
<li><strong>Výbavové balíčky.</strong> Podvozkový a obytný paket, markýza, nosič kol, satelit nebo solární panel snadno přidají 150 až 300 tisíc Kč. Paketová výbava bývá výrazně levnější než stejné položky jednotlivě.</li>
<li><strong>Celoroční použitelnost.</strong> Teplovodní topení, vyhřívaná nádrž a lepší izolace pro zimní provoz zvyšují cenu, ale i hodnotu vozu při prodeji.</li>
</ol>

<div class="callout"><strong>Tip od prodejce:</strong> Při porovnávání nabídek se dívejte na cenu vozu včetně výbavy, kterou skutečně potřebujete. Levnější základ s dlouhým seznamem příplatků často vyjde dráž než lépe vybavený skladový vůz v akci.</div>

<h2 id="ojete-vozy">Kolik stojí ojetý obytný vůz</h2>
<p>Obytné vozy ztrácejí hodnotu pomaleji než osobní auta. Dobře udržovaný vůz se servisní historií a doloženými kontrolami těsnosti si drží cenu velmi dobře. Nejvíc ztrácí v prvních dvou letech, potom se pokles zpomalí.</p>

<div class="table-wrap">
<table>
<caption>Orientační pokles hodnoty obytného vozu (původní cena 2 000 000 Kč)</caption>
<thead><tr><th>Stáří vozu</th><th>Hodnota oproti novému</th><th>Orientační cena</th></tr></thead>
<tbody>
<tr><td>1 rok</td><td>85 až 90 %</td><td>1,70 až 1,80 mil. Kč</td></tr>
<tr><td>3 roky</td><td>72 až 80 %</td><td>1,44 až 1,60 mil. Kč</td></tr>
<tr><td>5 let</td><td>62 až 70 %</td><td>1,24 až 1,40 mil. Kč</td></tr>
<tr><td>8 let</td><td>48 až 58 %</td><td>0,96 až 1,16 mil. Kč</td></tr>
<tr><td>10 a více let</td><td>35 až 50 %</td><td>0,70 až 1,00 mil. Kč</td></tr>
</tbody>
</table>
</div>
<p>Hodnotu ojetého vozu nejvíc snižuje vlhkost v nástavbě, chybějící servisní historie a vysoký nájezd u podvozku. Na co se při prohlídce zaměřit, popisujeme v článku <a href="/poradna/novy-nebo-ojety-obytny-vuz/">Nový, nebo ojetý obytný vůz</a>. Prověřené vozy s historií najdete v <a href="/ojete-vozy/">nabídce ojetých vozů</a>.</p>

<h2 id="naklady-na-provoz">Roční náklady na provoz obytného vozu</h2>
<p>Pořizovací cena je jen část rozpočtu. Následující tabulka ukazuje, s čím počítat každý rok u obytného vozu v hodnotě kolem 2 milionů Kč, který najede 8 000 km ročně.</p>

<div class="table-wrap">
<table>
<caption>Roční náklady na provoz obytného vozu (orientačně, vůz do 3,5 t)</caption>
<thead><tr><th>Položka</th><th>Ročně</th><th>Poznámka</th></tr></thead>
<tbody>
<tr><td>Povinné ručení</td><td>3 000 až 7 000 Kč</td><td>podle pojišťovny, bonusu a objemu motoru</td></tr>
<tr><td>Havarijní pojištění</td><td>25 000 až 45 000 Kč</td><td>obvykle 1,2 až 2,5 % ceny vozu, podmínka u financování</td></tr>
<tr><td>Servis podvozku</td><td>6 000 až 12 000 Kč</td><td>olej, filtry, brzdy podle servisního plánu</td></tr>
<tr><td>Kontrola těsnosti nástavby</td><td>3 000 až 5 000 Kč</td><td>jednou ročně, podmínka záruky na těsnost</td></tr>
<tr><td>Revize plynu a údržba obytné části</td><td>2 000 až 5 000 Kč</td><td>plynové zařízení, topení, bojler, vodní systém</td></tr>
<tr><td>Dálniční známka ČR</td><td>2 570 Kč</td><td>roční známka pro vozidla do 3,5 t</td></tr>
<tr><td>Silniční daň</td><td>0 Kč</td><td>osobní vozy (M1) v osobním užívání jsou od roku 2022 osvobozené</td></tr>
<tr><td>Parkování nebo garážování</td><td>0 až 36 000 Kč</td><td>doma zdarma, kryté stání zhruba 1 500 až 3 000 Kč měsíčně</td></tr>
<tr><td>Pneumatiky (rozpočítané)</td><td>3 000 až 5 000 Kč</td><td>sada C pneumatik vydrží zhruba 5 až 6 let</td></tr>
<tr><td><strong>Celkem bez paliva</strong></td><td><strong>45 000 až 118 000 Kč</strong></td><td>bez ztráty hodnoty a financování</td></tr>
</tbody>
</table>
</div>

<h3 id="palivo">Palivo a spotřeba</h3>
<p>Moderní obytný vůz s motorem 2,2 l nebo 2,3 l spotřebuje podle typu nástavby a stylu jízdy 9 až 13 litrů nafty na 100 km. Dodávky a polointegrály jsou úspornější, alkovny kvůli vyšší čelní ploše spotřebují nejvíc. Při 8 000 km ročně a spotřebě 11 l/100 km zaplatíte za naftu zhruba 30 až 35 tisíc Kč.</p>

<h3 id="stk">STK a pravidelné kontroly</h3>
<p>Nový obytný vůz kategorie M1 jede na první technickou kontrolu po čtyřech letech, další jsou každé dva roky. Stejný interval platí pro karavany do 3,5 t. Doporučujeme spojit STK se servisní prohlídkou, ušetříte čas i jednu cestu. Termín si můžete domluvit v našem <a href="/servis/">servisu karavanů a obytných vozů</a>.</p>

${fig(photos.service, "Servis obytných vozů Hykro, kontrola těsnosti nástavby", "Pravidelná kontrola těsnosti je nejlevnější pojistka proti drahé opravě nástavby a drží hodnotu vozu při prodeji.")}

<h2 id="karavan-vs-obytny-vuz">Karavan, nebo obytný vůz: srovnání celkových nákladů</h2>
<p>Karavan je při pořízení zhruba o polovinu levnější, ale potřebujete vhodné tažné vozidlo. Pokud ho už máte, karavan vyjde výrazně levněji. Obytný vůz je zase pohodlnější na cestování s častými přesuny.</p>

<div class="table-wrap">
<table>
<caption>Karavan vs. obytný vůz (orientačně, střední třída)</caption>
<thead><tr><th>Kritérium</th><th>Karavan</th><th>Obytný vůz</th></tr></thead>
<tbody>
<tr><td>Pořizovací cena</td><td>0,8 až 1,2 mil. Kč</td><td>1,7 až 2,3 mil. Kč</td></tr>
<tr><td>Roční provoz bez paliva</td><td>15 000 až 40 000 Kč</td><td>45 000 až 118 000 Kč</td></tr>
<tr><td>Tažné vozidlo</td><td>nutné, ideálně s rezervou výkonu</td><td>není potřeba</td></tr>
<tr><td>Auto na místě pobytu</td><td>ano, karavan odpojíte</td><td>ne, nebo jen s nosičem skútru</td></tr>
<tr><td>Řidičské oprávnění</td><td>B do 3 500 kg soupravy, jinak B96 nebo BE</td><td>B do 3 500 kg</td></tr>
<tr><td>Vhodné pro</td><td>delší pobyty na jednom místě</td><td>okružní cesty a časté přesuny</td></tr>
</tbody>
</table>
</div>
<p>Kombinace hmotnosti soupravy a řidičského oprávnění je častým kamenem úrazu. Podrobně ji vysvětlujeme v článku <a href="/poradna/ridicsky-prukaz-b-obytny-vuz-3-5-t/">Obytný vůz a karavan s řidičákem B</a>.</p>

<h2 id="koupe-vs-pujceni">Vyplatí se koupit, nebo půjčovat?</h2>
<p>Půjčení obytného vozu v hlavní sezóně stojí zhruba 3 000 až 5 000 Kč za den, mimo sezónu méně. Pokud cestujete jeden nebo dva týdny ročně, půjčovna vyjde jednoznačně levněji. Čistě finančně se vlastní vůz vyrovná půjčovně zhruba při sedmi až osmi týdnech cestování ročně. Do toho se ale počítají i prodloužené víkendy, na které se půjčovna kvůli minimální délce pronájmu často nevyplatí, a hlavně volnost vyrazit kdykoli bez rezervace.</p>

<div class="table-wrap">
<table>
<caption>Modelový příklad: vlastní vůz za 2 mil. Kč vs. půjčovna (5 let)</caption>
<thead><tr><th>Cestování ročně</th><th>Půjčovna za 5 let</th><th>Vlastní vůz za 5 let</th><th>Výhodnější</th></tr></thead>
<tbody>
<tr><td>2 týdny</td><td>cca 280 000 Kč</td><td>cca 1 050 000 Kč</td><td>půjčovna</td></tr>
<tr><td>5 týdnů</td><td>cca 700 000 Kč</td><td>cca 1 050 000 Kč</td><td>půjčovna</td></tr>
<tr><td>8 týdnů</td><td>cca 1 120 000 Kč</td><td>cca 1 050 000 Kč</td><td>vyrovnané až vlastní vůz</td></tr>
<tr><td>10 týdnů</td><td>cca 1 400 000 Kč</td><td>cca 1 050 000 Kč</td><td>vlastní vůz</td></tr>
</tbody>
</table>
</div>
<p class="note">Výpočet počítá s průměrnou cenou půjčovného 4 000 Kč za den, ztrátou hodnoty vlastního vozu 35 % za 5 let a ročními náklady 70 000 Kč. Nezahrnuje palivo, které platíte v obou případech, ani náklady na financování.</p>

<h2 id="financovani">Financování obytného vozu: modelový výpočet</h2>
<p>Většina zákazníků kupuje obytný vůz na úvěr nebo leasing. Splátka záleží hlavně na výši akontace a délce úvěru. Následující příklad ukazuje vůz za 2 000 000 Kč při úroku 5,6 % ročně.</p>

<div class="table-wrap">
<table>
<caption>Orientační měsíční splátka vozu za 2 000 000 Kč (úrok 5,6 % p. a.)</caption>
<thead><tr><th>Akontace</th><th>Výše úvěru</th><th>48 měsíců</th><th>60 měsíců</th><th>84 měsíců</th></tr></thead>
<tbody>
<tr><td>20 %</td><td>1 600 000 Kč</td><td>37 300 Kč</td><td>30 650 Kč</td><td>23 050 Kč</td></tr>
<tr><td>30 %</td><td>1 400 000 Kč</td><td>32 600 Kč</td><td>26 800 Kč</td><td>20 200 Kč</td></tr>
<tr><td>40 %</td><td>1 200 000 Kč</td><td>27 950 Kč</td><td>23 000 Kč</td><td>17 300 Kč</td></tr>
</tbody>
</table>
</div>
<p>Konkrétní nabídku včetně pojištění vám připravíme na míru. Podmínky a vzorové kalkulace najdete na stránce <a href="/financovani/">Financování</a>, souvislosti s pojištěním v článku <a href="/poradna/financovani-a-pojisteni-obytneho-vozu/">Financování a pojištění obytného vozu</a>.</p>

${fig(photos.interior, "Interiér moderního obytného vozu se salonem a kuchyní", "Za vyšší cenu dostanete hlavně lepší izolaci, kvalitnější materiály a promyšlenější úložné prostory.")}

<h2 id="jak-usetrit">Jak ušetřit při koupi obytného vozu</h2>
<ul>
<li><strong>Kupujte na podzim a v zimě.</strong> Po sezóně prodejci uvolňují sklad pro nové modelové roky a nabízejí nejvýraznější slevy.</li>
<li><strong>Zvažte skladový nebo předváděcí vůz.</strong> Předváděcí vozy mají zlomek najetých kilometrů, plnou záruku a cenu nižší o 10 až 15 %.</li>
<li><strong>Využijte výkup na protiúčet.</strong> Starý vůz nemusíte prodávat sami. Při <a href="/vykup-a-komisni-prodej/">výkupu na protiúčet</a> získáte bonus a ušetříte čas.</li>
<li><strong>Vybírejte výbavu v paketech.</strong> Paket bývá o 30 až 50 % levnější než stejné položky objednané jednotlivě.</li>
<li><strong>Myslete na prodej.</strong> Automatická převodovka, markýza a dobrý stav nástavby zvyšují zůstatkovou hodnotu víc, než kolik stojí.</li>
</ul>

<h2 id="zaver">Shrnutí: s jakým rozpočtem počítat</h2>
<p>Pro nový, dobře vybavený obytný vůz pro čtyřčlennou rodinu počítejte s rozpočtem 1,8 až 2,3 milionu Kč a s ročními náklady kolem 70 až 100 tisíc Kč včetně paliva. Karavan pořídíte za polovinu, pokud máte vhodné tažné auto. Čistě finančně se koupě vyplatí od sedmi až osmi týdnů cestování ročně včetně víkendů. Pro mnoho rodin ale rozhoduje hlavně volnost vyrazit kdykoli.</p>
<p>Nejpřesnější odpověď dostanete při osobní konzultaci. <a href="/kontakt/">Domluvte si prohlídku</a> v našem areálu v Praze-Řeporyjích, kde si můžete porovnat desítky vozů a rovnou probrat financování i výkup.</p>
`,
  faq: [
    { q: "Kolik stojí nejlevnější nový obytný vůz?", a: "Nejlevnější nové obytné vozy, obvykle obytné dodávky nebo alkovny vstupních značek, začínají v ČR zhruba na 1,4 až 1,5 milionu Kč včetně DPH." },
    { q: "Kolik stojí provoz obytného vozu za rok?", a: "Bez paliva počítejte s 45 až 118 tisíci Kč ročně. Největší položky jsou havarijní pojištění, servis a případné kryté stání. Palivo při 8 000 km ročně vyjde zhruba na 30 až 35 tisíc Kč." },
    { q: "Platí se za obytný vůz silniční daň?", a: "Ne, pokud jde o osobní vozidlo kategorie M1 používané soukromě. Od roku 2022 se silniční daň vztahuje jen na nákladní vozidla N2, N3 a jejich přívěsy." },
    { q: "Kolik stojí dálniční známka pro obytný vůz?", a: "Obytný vůz do 3,5 t potřebuje běžnou dálniční známku, roční stojí 2 570 Kč. Vozy nad 3,5 t platí mýtné podle ujetých kilometrů." },
    { q: "Jak rychle ztrácí obytný vůz hodnotu?", a: "Pomaleji než osobní auto. Po třech letech má dobře udržovaný vůz obvykle 72 až 80 % původní ceny, po pěti letech 62 až 70 %." },
    { q: "Vyplatí se víc koupit obytný vůz, nebo ho půjčovat?", a: "Při jednom až pěti týdnech cestování ročně je finančně výhodnější půjčovna. Zhruba od sedmi až osmi týdnů ročně, včetně víkendových výjezdů, vychází levněji vlastní vůz. Vlastní vůz navíc nabízí volnost bez rezervací a zůstatkovou hodnotu při prodeji." },
  ],
  related: [
    { label: "Obytné vozy skladem", href: "/obytne-vozy/" },
    { label: "Karavany skladem", href: "/karavany/" },
    { label: "Financování", href: "/financovani/" },
  ],
};
