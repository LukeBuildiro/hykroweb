import { sampleVehicles } from "@/data/vehicles";
import type { CategoryKey, Condition, Vehicle } from "./types";

/**
 * Jediné místo, odkud web bere vozy.
 * Napojení feedu: nahraďte tělo getAllVehicles() načtením feedu
 * (např. fetch(process.env.INVENTORY_FEED_URL, { next: { revalidate: 3600 } }))
 * a namapujte položky na typ Vehicle.
 */
export async function getAllVehicles(): Promise<Vehicle[]> {
  return sampleVehicles;
}

export type VehicleQuery = {
  condition?: Condition;
  categories?: CategoryKey[];
  brand?: string;
};

export async function queryVehicles(q: VehicleQuery = {}): Promise<Vehicle[]> {
  const all = await getAllVehicles();
  return all.filter(
    (v) =>
      (!q.condition || v.condition === q.condition) &&
      (!q.categories || q.categories.includes(v.category)) &&
      (!q.brand || v.brand === q.brand),
  );
}

export async function getVehicle(slug: string) {
  const all = await getAllVehicles();
  return all.find((v) => v.slug === slug);
}

export { formatPrice, formatNumber, vehicleName, vehicleUrl, vehicleTypeLabel } from "./format";
