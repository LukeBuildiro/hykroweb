import {
  AppWindow, Armchair, BatteryFull, BedDouble, Bike, Bug, Camera, Check, CircleDot, CookingPot, Droplets, Flame, Footprints,
  Gauge, House, Lightbulb, Lock, Navigation, Refrigerator, Satellite, ShieldCheck, ShowerHead, Snowflake, Truck, Umbrella,
  Warehouse, Baby, Cog, Sofa, type LucideIcon,
} from "lucide-react";

export type FeatureGroup = "Spaní a obytný prostor" | "Kuchyň, voda a energie" | "Jízda a bezpečnost" | "Komfort a příslušenství";

type Rule = { re: RegExp; icon: LucideIcon; group: FeatureGroup };

// Pořadí pravidel je důležité – vyhraje první shoda.
const rules: Rule[] = [
  { re: /záruk|těsnost/i, icon: ShieldCheck, group: "Jízda a bezpečnost" },
  { re: /airbag|ABS|ESP|asistent/i, icon: ShieldCheck, group: "Jízda a bezpečnost" },
  { re: /topení|Truma|Alde|podlahov/i, icon: Flame, group: "Kuchyň, voda a energie" },
  { re: /klimatiz|zimní izolace/i, icon: Snowflake, group: "Komfort a příslušenství" },
  { re: /WC|toalet|koupeln|sprch/i, icon: ShowerHead, group: "Kuchyň, voda a energie" },
  { re: /vařič|kuch/i, icon: CookingPot, group: "Kuchyň, voda a energie" },
  { re: /lednic/i, icon: Refrigerator, group: "Kuchyň, voda a energie" },
  { re: /nádrž na .*vod|vod[ay]|čerpadl/i, icon: Droplets, group: "Kuchyň, voda a energie" },
  { re: /baterie|solár/i, icon: BatteryFull, group: "Kuchyň, voda a energie" },
  { re: /PB lahv|plyn/i, icon: Flame, group: "Kuchyň, voda a energie" },
  { re: /lůžk|postel|matrac|palanda|dvojlůžk|dětský pokoj/i, icon: BedDouble, group: "Spaní a obytný prostor" },
  { re: /sezení|salon/i, icon: Sofa, group: "Spaní a obytný prostor" },
  { re: /sedačk|sedadl|Captain/i, icon: Armchair, group: "Komfort a příslušenství" },
  { re: /okn|panoram/i, icon: AppWindow, group: "Spaní a obytný prostor" },
  { re: /střech|GFK|nástavb/i, icon: House, group: "Spaní a obytný prostor" },
  { re: /garáž/i, icon: Warehouse, group: "Spaní a obytný prostor" },
  { re: /kol[ao] |nosič/i, icon: Bike, group: "Komfort a příslušenství" },
  { re: /markýz/i, icon: Umbrella, group: "Komfort a příslušenství" },
  { re: /navigac/i, icon: Navigation, group: "Komfort a příslušenství" },
  { re: /satelit/i, icon: Satellite, group: "Komfort a příslušenství" },
  { re: /kamer/i, icon: Camera, group: "Jízda a bezpečnost" },
  { re: /tempomat/i, icon: Gauge, group: "Jízda a bezpečnost" },
  { re: /převodovk|automat/i, icon: Cog, group: "Jízda a bezpečnost" },
  { re: /disk|kola|pneu|hliník/i, icon: CircleDot, group: "Jízda a bezpečnost" },
  { re: /podvozek|náprav|AL-KO|brzd|vzpěr|kolečk|nafty/i, icon: Truck, group: "Jízda a bezpečnost" },
  { re: /Isofix/i, icon: Baby, group: "Jízda a bezpečnost" },
  { re: /moskyt/i, icon: Bug, group: "Komfort a příslušenství" },
  { re: /LED|osvětlen/i, icon: Lightbulb, group: "Komfort a příslušenství" },
  { re: /schůdek/i, icon: Footprints, group: "Komfort a příslušenství" },
  { re: /zamyk/i, icon: Lock, group: "Jízda a bezpečnost" },
];

export function featureMeta(label: string): { icon: LucideIcon; group: FeatureGroup } {
  const r = rules.find((x) => x.re.test(label));
  return r ? { icon: r.icon, group: r.group } : { icon: Check, group: "Komfort a příslušenství" };
}

export const groupOrder: FeatureGroup[] = ["Spaní a obytný prostor", "Kuchyň, voda a energie", "Jízda a bezpečnost", "Komfort a příslušenství"];
