import type { Vehicle } from "@/lib/types";

/**
 * VZOROVÁ DATA. Ceny, výbava a fotky vycházejí z nabídky na hykro.cz (12/2026),
 * nájezdy ojetých vozů a některé parametry jsou ilustrativní.
 * Po napojení feedu se tento soubor nahradí — viz lib/inventory.ts.
 */
const ct = (ids: number[], ext = "jpg") => ids.map((id) => `photo-ct-${id}--.${ext}`);

export const sampleVehicles: Vehicle[] = [
  {
    id: "30", slug: "knaus-azur-500-fu-2024-30", condition: "new", brand: "knaus", model: "Azur 500 FU", series: "Azur",
    category: "karavany-jednoose", year: 2024, price: 940000, originalPrice: 1319920, berths: 4, lengthCm: 734,
    features: ["nezávislé topení", "kazetové WC s elektrickým splachováním", "příďové kolečko s ukazatelem zatížení", "francouzská postel", "velká rohová kuchyně"],
    images: ct([11334, 11333, 11337, 11339, 11340, 11336, 11338, 11335]), badges: ["akce", "skladem", "demo"],
  },
  {
    id: "77", slug: "knaus-boxlife-600-me-2025-77", condition: "new", brand: "knaus", model: "BoxLife 600 ME", series: "BoxLife",
    category: "obytne-dodavky", year: 2025, price: 1949000, originalPrice: 2260600, seats: 4, berths: 2, lengthCm: 599,
    chassis: "Fiat Ducato", engine: "2,2 Multijet, 140 k, Euro 6d", transmission: "manuální", fuel: "nafta",
    features: ["oddělená podélná lůžka", "motorová klimatizace", "tempomat", "Isofix pro dvě sedačky", "nádrž nafty 75 l", "moskytiéra ve vstupních dveřích"],
    images: ct([15751, 15750, 15754, 15753, 15755, 15752, 15756, 15757]), tour360: "https://my.matterport.com/show/?m=HFPEhWwz9bc&brand=0", badges: ["skladem"],
  },
  {
    id: "40", slug: "carado-t-448-2025-40", condition: "new", brand: "carado", model: "T 448", series: "T",
    category: "polointegrovane", year: 2025, price: 1744000, originalPrice: 2059900, seats: 4, berths: 4, lengthCm: 729,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["královské lůžko vzadu", "stahovací lůžko nad sezením", "airbag řidiče i spolujezdce", "elektrický vstupní schůdek", "baterie AGM 95 Ah", "záruka těsnosti 7 let"],
    images: ct([15831, 15828, 15832, 15829, 15833, 15830, 15834, 15835]), tour360: "https://carado.com/gb/en_GB/photosphere-image/6842", badges: ["akce", "skladem", "demo"],
  },
  {
    id: "60", slug: "tabbert-senara-460-e-2025-60", condition: "new", brand: "tabbert", model: "Senara 460 E 2,3", series: "Senara",
    category: "karavany-jednoose", year: 2025, price: 719000, originalPrice: 835660, berths: 3, lengthCm: 697, maxWeightKg: 2300,
    features: ["podvozek AL-KO s tlumiči", "oddělená lůžka", "tříhořákový vařič", "nádrž na vodu 45 l", "záruka těsnosti 10 let"],
    images: ct([16039, 16037, 16038, 16040, 16042, 16041, 16043, 16044]), badges: ["skladem"],
  },
  {
    id: "38", slug: "weinsberg-carasuite-650-meg-ford-2025-38", condition: "new", brand: "weinsberg", model: "CaraSuite 650 MEG Ford", series: "CaraSuite",
    category: "polointegrovane", year: 2025, price: 1925000, originalPrice: 2279200, seats: 4, berths: 4, lengthCm: 699,
    chassis: "Ford Transit", fuel: "nafta", transmission: "manuální",
    features: ["oddělená lůžka vzadu", "topení Truma Combi 6", "tempomat", "GFK střecha odolná proti kroupám", "záruka těsnosti 10 let"],
    images: ct([15976, 15972, 15974, 15975, 15971, 15973, 15977, 15978]), badges: ["akce", "skladem", "demo"],
  },
  {
    id: "44", slug: "tabbert-senara-550-dmk-2025-44", condition: "new", brand: "tabbert", model: "Senara 550 DMK 2,5", series: "Senara",
    category: "karavany-jednoose", year: 2025, price: 875000, originalPrice: 1010800, berths: 6, lengthCm: 775, maxWeightKg: 2500,
    features: ["dětský pokoj s palandou", "podvozek AL-KO s tlumiči", "tříhořákový vařič", "nádrž na vodu 45 l", "záruka těsnosti 10 let"],
    images: ct([16221, 16219, 16222, 16220, 16223, 16224, 16226, 16225]), badges: ["skladem"],
  },
  {
    id: "37", slug: "weinsberg-carahome-650-meg-2025-37", condition: "new", brand: "weinsberg", model: "CaraHome 650 MEG", series: "CaraHome",
    category: "alkovny", year: 2025, price: 1799000, originalPrice: 2031900, seats: 4, berths: 5, lengthCm: 699,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["velké lůžko v alkovně", "oddělená lůžka vzadu", "garáž na kola", "topení Truma Combi"],
    images: ct([16604, 16601, 16605, 16602, 16603, 16600, 16606, 16607]), tour360: "https://my.matterport.com/show/?m=dSAwtDdX79M&brand=0", badges: ["akce", "skladem"],
  },
  {
    id: "90", slug: "weinsberg-caraone-500-fdk-2025-90", condition: "new", brand: "weinsberg", model: "CaraOne 500 FDK", series: "CaraOne",
    category: "karavany-jednoose", year: 2025, price: 599000, originalPrice: 671360, berths: 5, lengthCm: 719,
    features: ["palanda pro děti", "matrace EvoPore HRC", "2× střešní okno", "nájezdová brzda s couvací automatikou", "GFK střecha odolná proti kroupám"],
    images: ct([16852, 16853, 16854, 16855, 16856, 16857, 16858, 16859]), badges: ["skladem"],
  },
  {
    id: "81", slug: "weinsberg-caraone-480-qdk-2025-81", condition: "new", brand: "weinsberg", model: "CaraOne 480 QDK", series: "CaraOne",
    category: "karavany-jednoose", year: 2025, price: 599000, originalPrice: 663900, berths: 5, lengthCm: 707,
    features: ["příčná palanda", "koupelna s toaletou", "skříňka na 2 PB lahve", "pohodlné příčné dvojlůžko"],
    images: ct([17134, 17136, 17137, 17139, 17138, 17135, 17140, 17141]), badges: ["akce", "skladem"],
  },
  {
    id: "105", slug: "knaus-live-i-700-meg-2025-105", condition: "new", brand: "knaus", model: "L!VE I 700 MEG", series: "L!VE I",
    category: "integrovane", year: 2025, price: 2490000, seats: 4, berths: 4, lengthCm: 741,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["panoramatické čelní sklo", "oddělená lůžka vzadu", "stahovací lůžko nad kabinou", "velká garáž"],
    images: ["photo-ct-9094--.jpg"], badges: ["novinka"],
    description: "Integrovaný vůz s velkým výhledem a stahovacím lůžkem nad kabinou. Vzorový záznam bez skladového čísla.",
  },
  // ---------- OJETÉ ----------
  {
    id: "6", slug: "bravia-swan-599-trend-2024-6", condition: "used", brand: "bravia", model: "Swan 599 TREND", series: "Swan",
    category: "obytne-dodavky", year: 2024, price: 1438000, originalPrice: 1499000, seats: 4, berths: 2, lengthCm: 599, mileageKm: 14800,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["koupelna s toaletou", "airbag řidiče i spolujezdce", "pěnové matrace na laťovém roštu"],
    images: ct([21760, 21759, 21762, 21764, 21763, 21761, 21765, 21766]), badges: ["akce", "skladem"],
  },
  {
    id: "201", slug: "carado-t-338-2024-201", condition: "used", brand: "carado", model: "T 338", series: "T",
    category: "polointegrovane", year: 2024, price: 1638000, originalPrice: 1725900, seats: 4, berths: 4, lengthCm: 696, mileageKm: 21300,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["WC s elektrickým splachováním", "baterie AGM 95 Ah", "záruka těsnosti 7 let"],
    images: ct([21716, 21717, 21718, 21720, 21719, 21721, 21722, 21724]), tour360: "https://carado.com/gb/en_GB/photosphere-image/16074", badges: ["skladem"],
  },
  {
    id: "121", slug: "knaus-tourer-cuv-500-mq-2024-121", condition: "used", brand: "knaus", model: "Tourer CUV 500 MQ Cuvision", series: "Tourer Van",
    category: "polointegrovane", year: 2024, price: 1999000, originalPrice: 2643440, seats: 4, berths: 4, lengthCm: 589, mileageKm: 9600,
    chassis: "Volkswagen Crafter", fuel: "nafta", transmission: "automatická",
    features: ["automatická převodovka", "navigace", "satelitní set", "markýza", "couvací kamera", "vyhřívaná přední sedadla", "17\" hliníková kola"],
    images: ct([23943, 23944, 23942, 23945, 23946, 23947, 23948, 23949]), badges: ["akce", "skladem"],
  },
  {
    id: "23", slug: "bravia-swan-599-2024-23", condition: "used", brand: "bravia", model: "Swan 599", series: "Swan",
    category: "obytne-dodavky", year: 2024, price: 1535000, originalPrice: 1599000, seats: 4, berths: 2, lengthCm: 599, mileageKm: 18200,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["koupelna se sprchou", "kazetové WC Thetford", "topení Truma Combi 4", "dvouhořákový vařič"],
    images: ct([21085, 21084, 21089, 21087, 21088, 21086, 21090, 21091]), badges: ["skladem"],
  },
  {
    id: "147", slug: "carado-t-447-2024-147", condition: "used", brand: "carado", model: "T 447", series: "T",
    category: "polointegrovane", year: 2024, price: 1598000, originalPrice: 1699000, seats: 4, berths: 4, lengthCm: 740, mileageKm: 24500,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["Basic Paket s panoramatickým oknem", "sedačky Captain Chair", "centrální zamykání", "2× střešní okno"],
    images: ct([21740, 21738, 21739, 21741, 21742, 21743, 21744, 21745]), tour360: "https://carado.com/gb/en_GB/photosphere-image/6878", badges: ["skladem"],
  },
  {
    id: "5", slug: "weinsberg-carasuite-650-meg-ford-2026-5", condition: "used", brand: "weinsberg", model: "CaraSuite 650 MEG Ford", series: "CaraSuite",
    category: "polointegrovane", year: 2026, price: 1798000, originalPrice: 1899000, seats: 4, berths: 4, lengthCm: 699, mileageKm: 6100,
    chassis: "Ford Transit", fuel: "nafta", transmission: "manuální",
    features: ["topení Truma Combi 6", "tempomat", "GFK střecha", "záruka těsnosti 10 let"],
    images: ct([21022, 21023, 21025, 21024, 21026, 21021, 21027, 21028]), badges: ["skladem"],
  },
  {
    id: "13", slug: "weinsberg-caracore-700-meg-2024-13", condition: "used", brand: "weinsberg", model: "CaraCore 700 MEG", series: "CaraCore",
    category: "polointegrovane", year: 2024, price: 2199000, originalPrice: 2299000, seats: 4, berths: 4, lengthCm: 741, mileageKm: 17900,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["garáž s nosností 150 kg", "stahovací lůžko vpředu", "matrace EvoPore HRC", "LED osvětlení"],
    images: ct([23923, 23921, 23925, 23922, 23924, 23926, 23927, 23928]), tour360: "https://my.matterport.com/show/?m=t9XRvRYpc5M&brand=0", badges: ["skladem"],
  },
  {
    id: "33", slug: "carado-t-338-edition24-2024-33", condition: "used", brand: "carado", model: "T 338 EDITION24", series: "T",
    category: "polointegrovane", year: 2024, price: 1578000, originalPrice: 1649000, seats: 4, berths: 4, lengthCm: 699, mileageKm: 19800,
    chassis: "Fiat Ducato", fuel: "nafta", transmission: "manuální",
    features: ["edice EDITION24 s rozšířenou výbavou", "WC s elektrickým splachováním", "baterie AGM 95 Ah"],
    images: ct([23323, 23328, 23327, 23325, 23324, 23326, 23329, 23330]), tour360: "https://carado.com/gb/en_GB/photosphere-image/16074", badges: ["skladem"],
  },
  {
    id: "212", slug: "kabe-travel-master-imperial-810-lgb-212", condition: "used", brand: "kabe", model: "Travel Master Imperial RI 810 LGB", series: "Travel Master",
    category: "integrovane", year: 2022, price: 3290000, seats: 4, berths: 4, lengthCm: 810, mileageKm: 31000,
    chassis: "Mercedes-Benz Sprinter", fuel: "nafta", transmission: "automatická",
    features: ["teplovodní podlahové topení", "zimní izolace", "oddělená lůžka", "automatická převodovka"],
    images: ["photo-ct-17425--.jpg"], badges: ["skladem"],
    description: "Švédský integrovaný vůz stavěný pro celoroční provoz. Vzorový záznam, parametry jsou orientační.",
  },
];
