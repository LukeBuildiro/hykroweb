import { company, SITE_URL } from "./site";
import { img, photos } from "./img";

export const orgId = `${SITE_URL}/#organization`;

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["AutoDealer", "AutoRepair"],
    "@id": orgId,
    name: "Hykro – prodej a servis karavanů a obytných vozů",
    legalName: company.name,
    url: SITE_URL,
    logo: img(photos.logo),
    image: img(photos.heroAreal),
    telephone: "+420800100714",
    email: company.email,
    foundingDate: String(company.founded),
    vatID: company.dic,
    taxID: company.ico,
    address: {
      "@type": "PostalAddress",
      streetAddress: company.street,
      addressLocality: "Praha 5 – Řeporyje",
      postalCode: "155 00",
      addressRegion: company.region,
      addressCountry: "CZ",
    },
    areaServed: { "@type": "Country", name: "Česká republika" },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "17:00" },
    ],
    department: [
      {
        "@type": "AutoRepair",
        name: "Hykro servis karavanů a obytných vozů",
        telephone: "+420725737444",
        email: company.serviceEmail,
        openingHoursSpecification: [
          { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "07:00", closes: "15:30" },
        ],
      },
    ],
    sameAs: [company.facebook, company.instagram],
    brand: ["Carado", "Knaus", "Weinsberg", "Tabbert", "Fendt", "Kabe", "Bravia", "La Strada"].map((name) => ({ "@type": "Brand", name })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: "Hykro",
    inLanguage: "cs-CZ",
    publisher: { "@id": orgId },
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE_URL}${it.href}`,
    })),
  };
}

export function faqSchema(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
