import Image from "next/image";
import Link from "next/link";
import { company, salesTeam } from "@/lib/site";
import { img, photos } from "@/lib/img";

export default function ContactCta({ title = "Pomůžeme vám vybrat ten pravý vůz", text = "Zavolejte nebo napište našim prodejcům. Rádi s vámi projdou dispozice, rozpočet i financování a domluví prohlídku vozu v Řeporyjích." }: { title?: string; text?: string }) {
  return (
    <section className="px-3 pb-3 sm:px-5 sm:pb-5">
      <div className="grain relative overflow-hidden rounded-[36px] bg-navy-900 text-white">
        <Image src={img(photos.lot)} alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-900/90 to-navy-900/50" />
        <div className="container-x relative grid items-center gap-12 py-20 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p className="eyebrow text-accent-500!">Jsme tu pro vás</p>
            <h2 className="mt-5 font-display text-4xl font-light leading-tight sm:text-5xl">{title}</h2>
            <p className="mt-5 max-w-xl text-lg text-white/75">{text}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href={company.phoneHref} className="btn-primary">Zavolat zdarma {company.phone}</a>
              <Link href="/kontakt/#formular" className="btn-ghost">Napsat dotaz</Link>
            </div>
          </div>
          <ul className="grid gap-4">
            {salesTeam.map((p) => (
              <li key={p.name} className="glass flex items-center gap-5 rounded-3xl p-5">
                <Image src={img(p.photo)} alt={p.name} width={80} height={80} className="h-16 w-16 rounded-full object-cover ring-2 ring-white/30" />
                <div className="text-sm">
                  <p className="font-display text-xl">{p.name}</p>
                  <p className="text-white/60">{p.role}</p>
                  <a href={`tel:${p.phone.replace(/\s/g, "")}`} className="mt-1 inline-block font-semibold text-accent-500">{p.phone}</a>
                  <span className="text-white/40"> · </span>
                  <a href={`mailto:${p.email}`} className="text-white/80 hover:text-white">{p.email}</a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
