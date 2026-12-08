export type Brand = {
  key: string;
  name: string;
  country: string;
  logo?: string;
  types: string; // co Hykro od značky prodává
  title: string;
  description: string;
  intro: string[];
  highlights: string[];
  faq?: { q: string; a: string }[];
};

export const brands: Brand[] = [
  {
    key: "weinsberg",
    name: "Weinsberg",
    country: "Německo",
    logo: "photo-pg-50--.jpg",
    types: "karavany, polointegrované vozy, alkovny, obytné dodávky",
    title: "Weinsberg – karavany a obytné vozy skladem | Hykro Praha",
    description:
      "Karavany CaraOne a CaraCito, obytné vozy CaraSuite, CaraHome a CaraCore. Autorizovaný prodejce a servis Weinsberg v Praze, vozy skladem a možnost financování.",
    intro: [
      "Weinsberg patří do skupiny Knaus Tabbert a staví vozy pro lidi, kteří chtějí moderní design a promyšlenou dispozici za rozumnou cenu. Je to jedna z nejprodávanějších značek v Evropě a u nás dlouhodobě patří k nejoblíbenějším.",
      "V Hykru máme Weinsberg v plné šíři: od lehkých karavanů CaraCito, které utáhne i běžné SUV, přes rodinné karavany CaraOne až po polointegrované vozy CaraSuite a CaraCore a alkovny CaraHome. Jako autorizovaný partner zajišťujeme i záruční servis a originální díly.",
    ],
    highlights: [
      "Karavany CaraOne a CaraCito s dispozicemi pro páry i rodiny s dětmi",
      "Polointegrály CaraSuite a CaraCore na podvozcích Fiat a Ford",
      "Alkovny CaraHome až pro 6 osob",
      "Záruka těsnosti nástavby až 10 let",
    ],
    faq: [
      { q: "Jaký je rozdíl mezi Weinsberg CaraOne a CaraCito?", a: "CaraCito je lehčí a jednodušší řada se zaměřením na nízkou hmotnost a cenu. CaraOne nabízí bohatší výbavu, více dispozic a lepší izolaci, takže se hodí i na delší cesty mimo hlavní sezónu." },
      { q: "Servisujete vozy Weinsberg i v záruce?", a: "Ano. Jsme autorizovaný servis Weinsberg, provádíme předprodejní, záruční i pozáruční servis včetně kontroly těsnosti nástavby, která je podmínkou záruky." },
    ],
  },
  {
    key: "carado",
    name: "Carado",
    country: "Německo",
    logo: "photo-pg-54--.png",
    types: "polointegrované vozy, alkovny, integrované vozy, obytné dodávky",
    title: "Carado – obytné vozy a dodávky skladem | Hykro Praha",
    description:
      "Obytné vozy Carado (řady A, T, I) a obytné dodávky CV a V. Autorizovaný prodejce Carado v Praze, desítky vozů skladem, financování a servis na jednom místě.",
    intro: [
      "Carado vychází z koncernu Erwin Hymer Group a nabízí ověřenou techniku za dostupnou cenu. Výrobce vsází na jednoduché ovládání, praktické dispozice a solidní výbavu už v základu, proto je Carado častou volbou pro první obytný vůz.",
      "U nás najdete alkovny řady A, polointegrály T, integrované vozy I a obytné dodávky CV a V. Většina vozů stojí přímo v areálu v Řeporyjích, takže si je můžete prohlédnout a porovnat naživo.",
    ],
    highlights: [
      "Alkovny A pro rodiny, polointegrály T pro páry i rodiny",
      "Obytné dodávky CV a V na podvozku Fiat Ducato",
      "Záruka těsnosti nástavby 7 let",
      "Výhodný poměr ceny a výbavy",
    ],
    faq: [
      { q: "Pro koho je vhodné Carado?", a: "Pro každého, kdo chce spolehlivý obytný vůz bez zbytečných příplatků. Carado je oblíbené u lidí, kteří kupují první obytňák, i u rodin, které ocení alkovnu s velkým lůžkem nad kabinou." },
    ],
  },
  {
    key: "knaus",
    name: "Knaus",
    country: "Německo",
    logo: "photo-pg-3989--.jpg",
    types: "karavany, polointegrované a integrované vozy, obytné dodávky",
    title: "Knaus – karavany, obytné vozy a dodávky BoxLife | Hykro Praha",
    description:
      "Karavany Knaus Sport, Südwind a Azur, obytné dodávky BoxLife a BoxStar, vozy Van Ti a L!VE. Autorizovaný prodejce a servis Knaus v Praze.",
    intro: [
      "Knaus je jedna z nejstarších karavanových značek v Evropě. Je známá inovacemi, kvalitním zpracováním a širokou nabídkou od kompaktních karavanů po luxusní integrované vozy.",
      "V nabídce máme karavany Sport, Südwind, Azur a Nordwind, obytné dodávky BoxLife a BoxTime, kompaktní polointegrály Van Ti a Tourer CUV a integrované vozy L!VE I. Vše s autorizovaným servisem přímo u nás.",
    ],
    highlights: [
      "Obytné dodávky BoxLife a BoxTime na Fiat Ducato",
      "Kompaktní polointegrály Van Ti na VW Crafter a Fiat",
      "Karavany od lehkého Sport po luxusní Azur a Nordwind",
      "Integrované vozy L!VE I",
    ],
  },
  {
    key: "tabbert",
    name: "Tabbert",
    country: "Německo",
    logo: "photo-pg-3988--.jpg",
    types: "prémiové karavany",
    title: "Tabbert – prémiové karavany skladem | Hykro Praha",
    description:
      "Prémiové karavany Tabbert Senara, Puccini, Pantiga a Cazadora. Masivní nábytek, výborná izolace a celoroční použití. Prodej a servis Tabbert v Praze.",
    intro: [
      "Tabbert je synonymem prémiového karavanu. Vozy se vyznačují kvalitním nábytkem, výbornou izolací a výbavou, která zvládne i zimní kempování.",
      "Nabízíme řady Senara, Cazadora, Pantiga a Puccini. Senara je vstupní model s velmi dobrou výbavou, Puccini a Pantiga jsou vlajkové lodě pro náročné.",
    ],
    highlights: [
      "Podvozek AL-KO s nápravou na vlečných ramenech",
      "Záruka těsnosti nástavby 10 let",
      "Celoročně použitelné karavany",
    ],
  },
  {
    key: "fendt",
    name: "Fendt",
    country: "Německo",
    logo: "photo-pg-6649--.png",
    types: "karavany",
    title: "Fendt Caravan – karavany Bianco a Apero | Hykro Praha",
    description:
      "Karavany Fendt Bianco Activ, Bianco Selection a Apero. Robustní stavba, kvalitní interiér a dlouhá životnost. Prodej a servis Fendt v Praze.",
    intro: [
      "Fendt Caravan staví karavany s důrazem na pevnou konstrukci a dlouhou životnost. Interiéry jsou útulné a dobře promyšlené, proto Fendt oceňují hlavně zkušení karavanisté.",
      "U nás najdete řady Bianco Activ, Bianco Selection a Apero v různých délkách a dispozicích.",
    ],
    highlights: ["Robustní konstrukce a kvalitní zpracování", "Dispozice s oddělenými lůžky i francouzskou postelí"],
  },
  {
    key: "kabe",
    name: "Kabe",
    country: "Švédsko",
    logo: "photo-pg-3976--.png",
    types: "prémiové karavany a obytné vozy pro celoroční provoz",
    title: "Kabe – švédské karavany a obytné vozy do zimy | Hykro Praha",
    description:
      "Švédské karavany a obytné vozy Kabe stavěné pro severskou zimu. Podlahové topení, špičková izolace a celoroční provoz. Prodej a servis Kabe v Praze.",
    intro: [
      "Kabe vyrábí ve Švédsku karavany a obytné vozy pro drsné severské podmínky. Mají silnou izolaci, teplovodní podlahové topení a okna s dvojitým zasklením, takže v nich je teplo i při silných mrazech.",
      "Pokud chcete jezdit na hory v zimě nebo v obytném voze trávit hodně času mimo sezónu, je Kabe jedna z nejlepších voleb na trhu.",
    ],
    highlights: ["Teplovodní podlahové topení", "Izolace pro provoz i v silných mrazech", "Prémiová švédská kvalita"],
  },
  {
    key: "bravia",
    name: "Bravia",
    country: "Slovinsko",
    types: "obytné dodávky",
    title: "Bravia – obytné dodávky Swan skladem | Hykro Praha",
    description:
      "Obytné dodávky Bravia Swan s chytrou dispozicí a výbornou cenou. Délky 5,4 až 6,4 m na podvozku Fiat Ducato. Prodej a servis v Praze.",
    intro: [
      "Bravia je slovinský výrobce obytných dodávek, který si získal oblibu díky chytrým dispozicím a výbornému poměru ceny a výbavy.",
      "Nejoblíbenější je řada Swan v délkách od 5,4 do 6,4 metru. Vejde se na běžné parkoviště a přitom nabídne plnohodnotnou koupelnu, kuchyň i pevné lůžko.",
    ],
    highlights: ["Kompaktní rozměry, plnohodnotná výbava", "Podvozek Fiat Ducato", "Výborný poměr cena/výkon"],
  },
  {
    key: "la-strada",
    name: "La Strada",
    country: "Německo",
    types: "prémiové obytné dodávky",
    title: "La Strada – prémiové obytné dodávky | Hykro Praha",
    description:
      "Prémiové obytné dodávky La Strada s ručním zpracováním interiéru. Kompaktní vozy pro náročné cestovatele. Prodej a servis v Praze.",
    intro: [
      "La Strada je německý výrobce prémiových obytných dodávek, které jsou známé ručně zpracovaným interiérem a nadstandardní výbavou.",
      "Hodí se pro ty, kdo chtějí kompaktní vůz do města i do hor bez kompromisů v komfortu.",
    ],
    highlights: ["Ručně zpracovaný interiér", "Nadstandardní výbava", "Kompaktní rozměry"],
  },
];

export function getBrand(key: string) {
  return brands.find((b) => b.key === key);
}
