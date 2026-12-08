import type { CategoryKey } from "./types";

export const categoryLabels: Record<CategoryKey, { singular: string; plural: string; path: string }> = {
  "obytne-dodavky": { singular: "Obytná dodávka", plural: "Obytné dodávky", path: "/obytne-dodavky/" },
  alkovny: { singular: "Alkovna", plural: "Alkovny", path: "/obytne-vozy/alkovny/" },
  polointegrovane: { singular: "Polointegrovaný vůz", plural: "Polointegrované vozy", path: "/obytne-vozy/polointegrovane/" },
  integrovane: { singular: "Integrovaný vůz", plural: "Integrované vozy", path: "/obytne-vozy/integrovane/" },
  "karavany-jednoose": { singular: "Jednoosý karavan", plural: "Jednoosé karavany", path: "/karavany/jednoose/" },
  "karavany-dvouose": { singular: "Dvouosý karavan", plural: "Dvouosé karavany", path: "/karavany/dvouose/" },
};

export const motorhomeCats: CategoryKey[] = ["alkovny", "polointegrovane", "integrovane"];
export const caravanCats: CategoryKey[] = ["karavany-jednoose", "karavany-dvouose"];

export function isCaravan(c: CategoryKey) {
  return caravanCats.includes(c);
}
