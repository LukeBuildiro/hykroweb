import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { landings } from "@/lib/landings";
import { brands } from "@/lib/brands";
import { guides } from "@/lib/guides";
import { getAllVehicles } from "@/lib/inventory";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const staticPaths = ["/", "/znacky/", "/poradna/", "/servis/", "/vykup-a-komisni-prodej/", "/financovani/", "/o-nas/", "/kontakt/"];
  const vehicles = await getAllVehicles();
  return [
    ...staticPaths.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "weekly" as const, priority: p === "/" ? 1 : 0.7 })),
    ...Object.values(landings).map((l) => ({ url: `${SITE_URL}${l.path}`, lastModified: now, changeFrequency: "daily" as const, priority: 0.9 })),
    ...brands.map((b) => ({ url: `${SITE_URL}/znacky/${b.key}/`, lastModified: now, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...guides.map((g) => ({ url: `${SITE_URL}/poradna/${g.slug}/`, lastModified: new Date(g.updated), changeFrequency: "monthly" as const, priority: 0.6 })),
    ...vehicles.map((v) => ({ url: `${SITE_URL}/vuz/${v.slug}/`, lastModified: now, changeFrequency: "daily" as const, priority: 0.6 })),
  ];
}
