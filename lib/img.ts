/**
 * Fotky pocházejí z původního webu hykro.cz.
 * Výchozí stav: načítají se přímo z www.hykro.cz (Next/Vercel je optimalizuje).
 * Po spuštění `node scripts/stahni-fotky.mjs` a nastavení NEXT_PUBLIC_LOCAL_IMAGES=1
 * se použijí lokální kopie z /public/foto/.
 */
const LOCAL = process.env.NEXT_PUBLIC_LOCAL_IMAGES === "1";

export function img(file: string): string {
  if (file.startsWith("http") || file.startsWith("/")) return file;
  return LOCAL ? `/foto/${file}` : `https://www.hykro.cz/${file}`;
}

export const photos = {
  heroAreal: "photo-pg-371---.jpg",
  lot: "photo-pg-6605---.jpg",
  roadKnaus: "photo-pg-3999---.jpg",
  roadKnaus2: "photo-pg-4000---.jpg",
  service: "photo-pg-6871---.jpg",
  serviceWide: "servis-obytnych-aut-photo-pg-7107---.png",
  about1: "dlouhodobe-zkusenosti-photo-pg-3867-860-528-.jpg",
  about2: "dlouhodobe-zkusenosti-photo-pg-3869-860-528-.jpg",
  buyout: "v1-photo-pg-7055-860-528-.png",
  interior: "assets/front/images/picture-menu-simple.jpg",
  cliffsVan: "https://pujcovna.hykro.cz/wp-content/themes/hykro-pujcovna/build/images/pujcovna-obytnych-vozu.2f296e04.jpg",
  coastVan: "knaus-van-ti-photo-pg-6793-769-321-.jpg",
  cutoutVan: "https://pujcovna.hykro.cz/wp-content/themes/hykro-pujcovna/img/kategorie/obytnadodavka.jpg",
  cutoutIntegral: "https://pujcovna.hykro.cz/wp-content/themes/hykro-pujcovna/img/kategorie/integral.jpg",
  cutoutCaravan: "https://pujcovna.hykro.cz/wp-content/themes/hykro-pujcovna/img/kategorie/karavan.jpg",
  cutoutDuo: "photo-pg-6888---.png",
  logo: "assets/front/images/logo.svg",
  logoFooter: "assets/front/images/logo-footer.svg",
};
