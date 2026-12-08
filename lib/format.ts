import type { Vehicle } from "./types";
import { getBrand } from "./brands";
import { categoryLabels } from "./categories";

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("cs-CZ", { style: "currency", currency: "CZK", maximumFractionDigits: 0 }).format(n);
export const formatNumber = (n: number) => new Intl.NumberFormat("cs-CZ").format(n);
export const vehicleName = (v: Vehicle) => `${getBrand(v.brand)?.name ?? v.brand} ${v.model}`;
export const vehicleUrl = (v: Vehicle) => `/vuz/${v.slug}/`;
export const vehicleTypeLabel = (v: Vehicle) => categoryLabels[v.category].singular;

/** Orientační splátka: akontace 30 %, 60 měsíců, 5,6 % p. a. */
export function monthlyPayment(price: number, downPct = 0.3, rate = 0.056, months = 60) {
  const loan = price * (1 - downPct);
  const r = rate / 12;
  return Math.round((loan * r) / (1 - Math.pow(1 + r, -months)));
}
