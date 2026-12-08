import Link from "next/link";
import { company } from "@/lib/site";
import { brands } from "@/lib/brands";

const cols = [
  {
    title: "Nové vozy",
    links: [
      ["Obytné dodávky", "/obytne-dodavky/"],
      ["Alkovny", "/obytne-vozy/alkovny/"],
      ["Polointegrované vozy", "/obytne-vozy/polointegrovane/"],
      ["Integrované vozy", "/obytne-vozy/integrovane/"],
      ["Jednoosé karavany", "/karavany/jednoose/"],
      ["Dvouosé karavany", "/karavany/dvouose/"],
    ],
  },
  {
    title: "Ojeté vozy",
    links: [
      ["Všechny ojeté vozy", "/ojete-vozy/"],
      ["Ojeté obytné dodávky", "/ojete-vozy/obytne-dodavky/"],
      ["Ojeté obytné vozy", "/ojete-vozy/obytne-vozy/"],
      ["Ojeté karavany", "/ojete-vozy/karavany/"],
      ["Výkup a komisní prodej", "/vykup-a-komisni-prodej/"],
    ],
  },
  {
    title: "Služby a rady",
    links: [
      ["Servis karavanů a obytných vozů", "/servis/"],
      ["Financování a pojištění", "/financovani/"],
      ["Poradna", "/poradna/"],
      ["O nás", "/o-nas/"],
      ["Kontakt", "/kontakt/"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white/70">
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-5xl font-light text-white">Hykro</p>
          <p className="mt-2 font-display text-lg italic text-accent-500">{company.slogan}</p>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed">
            Autorizovaný prodejce a servis karavanů a obytných vozů v Praze. Od roku {company.founded} jsme prodali přes 2 500 vozů.
          </p>
          <address className="mt-6 space-y-1 text-[15px] not-italic">
            <p className="font-semibold text-white">{company.name}</p>
            <p>{company.street}, {company.zip} {company.city}</p>
            <p><a href={company.phoneHref} className="font-semibold text-accent-500 hover:underline">{company.phone}</a> (zdarma) · <a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></p>
            <p>Prodej {company.hoursSales} · Servis {company.hoursService}</p>
          </address>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <p className="text-sm font-bold uppercase tracking-wider text-white">{c.title}</p>
            <ul className="mt-4 space-y-2 text-[15px]">
              {c.links.map(([label, href]) => (
                <li key={href}><Link href={href} className="hover:text-white">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-wrap gap-x-5 gap-y-2 py-6 text-sm">
          <span className="font-semibold text-white">Značky:</span>
          {brands.map((b) => (
            <Link key={b.key} href={`/znacky/${b.key}/`} className="hover:text-white">{b.name}</Link>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {company.name} · IČ {company.ico} · Člen skupiny {company.group}</p>
          <div className="flex gap-4">
            <Link href="/ochrana-osobnich-udaju/" className="hover:text-white">Ochrana osobních údajů</Link>
            <a href={company.facebook} rel="noopener" className="hover:text-white">Facebook</a>
            <a href={company.instagram} rel="noopener" className="hover:text-white">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
