# Hykro – nový web (Next.js)

Návrh nového webu hykro.cz: prodej nových a ojetých karavanů a obytných vozů, servis, výkup, financování a poradna. Půjčovna a e-shop zatím nejsou součástí.

## Spuštění

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Nasazení na Vercel

1. Importujte repozitář do Vercelu (framework Next.js se rozpozná sám).
2. Nastavte proměnné prostředí podle `.env.example`. **Na pracovní doméně vždy `NEXT_PUBLIC_NOINDEX=1`**, aby se web neindexoval a nevznikl duplicitní obsah.
3. Při spuštění na ostré doméně: `NEXT_PUBLIC_SITE_URL=https://www.hykro.cz`, `NEXT_PUBLIC_NOINDEX` smazat.

## Struktura URL

| Stránka | URL |
|---|---|
| Nové / ojeté vozy | `/nove-vozy/`, `/ojete-vozy/` |
| Kategorie | `/obytne-dodavky/`, `/obytne-vozy/` (+ `/alkovny/`, `/polointegrovane/`, `/integrovane/`), `/karavany/` (+ `/jednoose/`, `/dvouose/`) |
| Ojeté podle typu | `/ojete-vozy/obytne-dodavky/`, `/ojete-vozy/obytne-vozy/`, `/ojete-vozy/karavany/` |
| Detail vozu | `/vuz/<slug>/` |
| Značky | `/znacky/`, `/znacky/<znacka>/` |
| Poradna | `/poradna/`, `/poradna/<clanek>/` |
| Služby | `/servis/`, `/vykup-a-komisni-prodej/`, `/financovani/` |
| Ostatní | `/o-nas/`, `/kontakt/` |

301 přesměrování hlavních starých URL je v `next.config.ts`. Před spuštěním doplnit podle crawlu starého webu (Screaming Frog) i staré detaily vozů.

## Data vozů a napojení feedu

- Vzorová data: `data/vehicles.ts` (18 vozů z aktuální nabídky, nájezdy ojetin jsou ilustrativní).
- Datový model: `lib/types.ts` → typ `Vehicle`.
- Napojení feedu: upravit jen `getAllVehicles()` v `lib/inventory.ts` (fetch feedu + mapování na `Vehicle`, `revalidate` např. 1 h). Kategorie, značky, detaily, sitemap a strukturovaná data se pak generují samy.

## Obsah

- Texty kategorií: `lib/landings.ts` (H1, title, description, úvod, SEO text, FAQ)
- Značky: `lib/brands.ts`
- Články poradny: `lib/guides.ts`
- Kontakty, menu: `lib/site.ts`

## Fotky

Používají se pouze fotky ze stávajícího hykro.cz. Ve výchozím stavu se načítají z `www.hykro.cz` a Vercel je optimalizuje (AVIF/WebP). Pro úplnou nezávislost na starém webu:

```bash
node scripts/stahni-fotky.mjs   # stáhne fotky do public/foto/
# pak NEXT_PUBLIC_LOCAL_IMAGES=1
```

## SEO

- Jedinečný title, meta description a canonical na každé stránce, právě jeden H1.
- `sitemap.xml` a `robots.txt` generované automaticky.
- Strukturovaná data: `AutoDealer` + `AutoRepair` (LocalBusiness), `WebSite`, `BreadcrumbList`, `FAQPage`, `ItemList` u kategorií, `Product`/`Vehicle` s `Offer` u vozů, `Article` u poradny, `Service` u servisu.

## Co zbývá doplnit (TODO)

- Text zásad ochrany osobních údajů a cookie lišta (podle měřicích nástrojů klienta).
- Napojení formulářů (`LEAD_WEBHOOK_URL`) a měření (GA4 / Sklik / Meta).
- Napojení feedu skladových vozů.
- Kompletní mapa 301 přesměrování ze starého webu.

## Design

- Typografie: Plus Jakarta Sans (nadpisy) + Inter (text), bez kurzívy, obě s plnou podporou češtiny.
- Ikony: lucide-react. Výbava se k ikonám a skupinám páruje v lib/features.ts.
- Barvy a animace jsou v `app/globals.css` (`@theme`). Animace respektují `prefers-reduced-motion`.
- Fotky: web teď používá to, co je na hykro.cz a pujcovna.hykro.cz. Lifestyle fotek z cest je tam málo, takže **nejvíc by web posunulo 10–20 kvalitních fotek vozů v přírodě** (hero, sekce Inspirace, kategorie). Stačí je nahrát do `public/foto/` a upravit cesty v `lib/img.ts`.
