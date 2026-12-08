export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.hykro.cz").replace(/\/$/, "");

export const company = {
  name: "HYKRO s.r.o.",
  brand: "Hykro",
  slogan: "Život je cesta",
  founded: 1996,
  vehiclesSold: "2 500+",
  phone: "800 100 714",
  phoneHref: "tel:+420800100714",
  email: "prodej@hykro.cz",
  serviceEmail: "servis@hykro.cz",
  servicePhone: "+420 725 737 444",
  servicePhoneHref: "tel:+420725737444",
  street: "Ořešská 972/59",
  city: "Praha 5 – Řeporyje",
  zip: "155 00",
  locality: "Praha",
  region: "Hlavní město Praha",
  country: "CZ",
  ico: "25764438",
  dic: "CZ25764438",
  geo: { lat: 50.0336, lng: 14.3036 },
  mapUrl: "https://maps.google.com/?q=Hykro+Ořešská+972/59+Praha+Řeporyje",
  hoursSales: "Po–Pá 8:00–17:00",
  hoursService: "Po–Pá 7:00–15:30",
  facebook: "https://www.facebook.com/hykro.cz",
  instagram: "https://www.instagram.com/hykro.cz",
  group: "HAVEX group",
};

export const salesTeam = [
  { name: "Míra Šticha", role: "Prodej vozidel", phone: "+420 774 560 886", email: "sticha@hykro.cz", photo: "mira-sticha-photo-pg-201-136-136-.png" },
  { name: "Jana Kapelová", role: "Prodej vozidel", phone: "+420 607 943 174", email: "kapelova@hykro.cz", photo: "jana-kapelova-photo-pg-6126-136-136-.jpg" },
];

export type NavItem = { label: string; href: string; children?: NavItem[] };

export const mainNav: NavItem[] = [
  {
    label: "Nové vozy",
    href: "/nove-vozy/",
    children: [
      { label: "Obytné dodávky", href: "/obytne-dodavky/" },
      { label: "Obytné vozy", href: "/obytne-vozy/" },
      { label: "Alkovny", href: "/obytne-vozy/alkovny/" },
      { label: "Polointegrované vozy", href: "/obytne-vozy/polointegrovane/" },
      { label: "Integrované vozy", href: "/obytne-vozy/integrovane/" },
      { label: "Karavany", href: "/karavany/" },
      { label: "Jednoosé karavany", href: "/karavany/jednoose/" },
      { label: "Dvouosé karavany", href: "/karavany/dvouose/" },
    ],
  },
  {
    label: "Ojeté vozy",
    href: "/ojete-vozy/",
    children: [
      { label: "Ojeté obytné dodávky", href: "/ojete-vozy/obytne-dodavky/" },
      { label: "Ojeté obytné vozy", href: "/ojete-vozy/obytne-vozy/" },
      { label: "Ojeté karavany", href: "/ojete-vozy/karavany/" },
    ],
  },
  { label: "Značky", href: "/znacky/" },
  {
    label: "Servis",
    href: "/servis/",
  },
  {
    label: "Služby",
    href: "/vykup-a-komisni-prodej/",
    children: [
      { label: "Výkup a komisní prodej", href: "/vykup-a-komisni-prodej/" },
      { label: "Financování a pojištění", href: "/financovani/" },
    ],
  },
  { label: "Poradna", href: "/poradna/" },
  { label: "O nás", href: "/o-nas/" },
  { label: "Kontakt", href: "/kontakt/" },
];
