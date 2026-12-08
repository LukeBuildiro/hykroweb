import Image from "next/image";
import Link from "next/link";
import { company, salesTeam } from "@/lib/site";
import { img } from "@/lib/img";

export default function ContactCta({ title = "Pomůžeme vám vybrat ten pravý vůz", text = "Zavolejte nebo napište našim prodejcům. Rádi s vámi projdou dispozice, rozpočet i financování a domluví prohlídku vozu v Řeporyjích." }: { title?: string; text?: string }) {
  return (
    <section className="bg-sand-50 py-16">
      <div className="container-x grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="h-section">{title}</h2>
          <p className="mt-4 max-w-xl text-lg text-slate-700">{text}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={company.phoneHref} className="btn-dark">Zavolat zdarma {company.phone}</a>
            <Link href="/kontakt/#formular" className="btn-outline">Napsat dotaz</Link>
          </div>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {salesTeam.map((p) => (
            <li key={p.name} className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-sm">
              <Image src={img(p.photo)} alt={p.name} width={72} height={72} className="h-16 w-16 rounded-full object-cover" />
              <div className="text-sm">
                <p className="text-base font-bold text-navy-900">{p.name}</p>
                <p className="text-slate-500">{p.role}</p>
                <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="mt-1 block font-semibold text-brand-600">{p.phone}</a>
                <a href={`mailto:${p.email}`} className="block text-slate-600">{p.email}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
