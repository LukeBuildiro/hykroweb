import type { Vehicle } from "./types";
import { getBrand } from "./brands";
import { categoryLabels } from "./categories";

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("cs-CZ", { style: "currency", currency: "CZK", maximumFractionDigits: 0 }).format(n);
export const formatNumber = (n: number) => new Intl.NumberFormat("cs-CZ").format(n);
export const vehicleName = (v: Vehicle) => `${getBrand(v.brand)?.name ?? v.brand} ${v.model}`;
export const vehicleUrl = (v: Vehicle) => `/vuz/${v.slug}/`;
export const vehicleTypeLabel = (v: Vehicle) => categoryLabels[v.category].singular;
