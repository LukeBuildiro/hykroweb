import { pageMeta } from "@/lib/meta";
import { company, salesTeam } from "@/lib/site";
import PageHero from "@/components/PageHero";
import LeadForm from "@/components/LeadForm";

export const metadata = pageMeta({
  title: "Kontakt – Hykro, Ořešská 972/59, Praha 5 – Řeporyje",
  description: "Kontakt na prodej a servis karavanů a obytných vozů Hykro. Ořešská 972/59, Praha 5 – Řeporyje. Tel. zdarma 800 100 714, prodej Po–Pá 8–17, servis Po–Pá 7–15:30.",
  path: "/kontakt/",
});

const team = [
  ...salesTeam,
  { name: "Jiří Ambrož", role: "Servis, pojistné události", phone: "+420 725 737 444", email: "ambroz@hykro.cz" },
  { name: "Klára Milušková", role: "Příjem servisu", phone: "+420 725 737 444", email: "miluskova@hykro.cz" },
  { name: "Petr Zlatník", role: "Originální díly", phone: "+420 725 873 360", email: "zlatnik@hykro.cz" },
  { name: "Michaela Bergerr", role: "Reklamace a garance", phone: "+420 607 060 449", email: "bergerr@hykro.cz" },
];

export default function ContactPage() {
  return (
    <>
      <PageHero title="Kontakt" lead="Přijeďte se podívat, zavolejte nebo napište. Rádi vám poradíme." crumbs={[{ name: "Kontakt", href: "/kontakt/" }]} />
      <section className="py-16">
        <div className="container-x grid gap-10 lg:grid-cols-3">
          <div className="rounded-3xl bg-navy-900 p-7 text-white">
            <h2 className="text-xl font-extrabold">Prodej a servis</h2>
            <address className="mt-4 not-italic text-white/85">{company.street}<br />{company.zip} {company.city}</address>
            <a href={company.phoneHref} className="mt-5 block text-2xl font-extrabold text-accent-500">{company.phone}</a>
            <p className="text-sm text-white/70">bezplatná linka</p>
            <a href={`mailto:${company.email}`} className="mt-3 block">{company.email}</a>
            <a href={company.mapUrl} target="_blank" rel="noopener" className="btn-ghost mt-6">Navigovat</a>
          </div>
          <div className="rounded-[28px] bg-white ring-1 ring-navy-900/5 p-7">
            <h2 className="text-xl font-extrabold text-navy-900">Otevírací doba</h2>
            <dl className="mt-4 space-y-3 text-[15px]">
              <div><dt className="font-semibold text-navy-900">Prodej vozidel</dt><dd className="text-slate-600">{company.hoursSales}, So–Ne zavřeno</dd></div>
              <div><dt className="font-semibold text-navy-900">Servis</dt><dd className="text-slate-600">{company.hoursService}, So–Ne zavřeno</dd></div>
              <div><dd className="text-sm text-slate-500">Státní svátky zavřeno. Prohlídku mimo otevírací dobu lze domluvit předem.</dd></div>
            </dl>
          </div>
          <div className="rounded-[28px] bg-white ring-1 ring-navy-900/5 p-7 text-[15px] text-slate-600">
            <h2 className="text-xl font-extrabold text-navy-900">Fakturační údaje</h2>
            <p className="mt-4"><strong className="text-navy-900">{company.name}</strong><br />Ořešská 873, 155 00 Praha 5 – Řeporyje<br />IČ: {company.ico}, DIČ: {company.dic}</p>
            <p className="mt-3 text-sm">Zapsáno v obchodním rejstříku u Městského soudu v Praze, oddíl C, vložka 68135.</p>
          </div>
        </div>
      </section>
      <section className="bg-sand-50 py-16">
        <div className="container-x">
          <h2 className="h-section">Náš tým</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((p) => (
              <li key={p.name} className="rounded-3xl bg-white p-6">
                <p className="text-lg font-bold text-navy-900">{p.name}</p>
                <p className="text-sm text-slate-500">{p.role}</p>
                <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="mt-2 block font-semibold text-brand-600">{p.phone}</a>
                <a href={`mailto:${p.email}`} className="block text-slate-600">{p.email}</a>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section id="formular" className="scroll-mt-28 py-16">
        <div className="container-x max-w-4xl">
          <h2 className="h-section">Napište nám</h2>
          <div className="mt-8"><LeadForm topic="Obecný dotaz" /></div>
        </div>
      </section>
      <section aria-label="Mapa" className="h-[420px] w-full">
        <iframe title="Mapa – Hykro Praha Řeporyje" src="https://maps.google.com/maps?q=Ořešská%20972/59,%20Praha%20Řeporyje&z=15&output=embed" className="h-full w-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </section>
    </>
  );
}
