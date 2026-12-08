export type CategoryKey =
  | "obytne-dodavky"
  | "alkovny"
  | "polointegrovane"
  | "integrovane"
  | "karavany-jednoose"
  | "karavany-dvouose";

export type Condition = "new" | "used";

/**
 * Datový model vozu. Feed skladových vozů (XML/JSON/API) stačí namapovat
 * na tento typ v lib/inventory.ts — zbytek webu se nemusí měnit.
 */
export type Vehicle = {
  id: string; // interní / skladové číslo
  slug: string;
  condition: Condition;
  brand: string; // klíč značky, např. "weinsberg"
  model: string; // celé jméno modelu, např. "CaraOne 500 FDK"
  series?: string;
  category: CategoryKey;
  year: number;
  price: number; // aktuální cena s DPH v Kč
  originalPrice?: number; // původní cena s DPH (pro zobrazení slevy)
  vatDeductible?: boolean;
  seats?: number;
  berths: number;
  lengthCm: number;
  widthCm?: number;
  heightCm?: number;
  maxWeightKg?: number;
  mileageKm?: number;
  chassis?: string;
  engine?: string;
  transmission?: "manuální" | "automatická";
  fuel?: "nafta" | "benzín" | "elektro";
  features: string[];
  images: string[];
  tour360?: string;
  badges?: ("akce" | "skladem" | "demo" | "novinka")[];
  description?: string;
};
