import Image from "next/image";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import { img } from "@/lib/img";

export default function PageHero({ title, lead, crumbs, image, children }: { title: string; lead?: string; crumbs: Crumb[]; image?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy-900 text-white">
      {image && (
        <>
          <Image src={img(image)} alt="" fill priority sizes="100vw" className="object-cover opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-900/70 to-navy-900/20" />
        </>
      )}
      <div className="container-x relative py-14 sm:py-20">
        <Breadcrumbs items={crumbs} light />
        <h1 className="mt-6 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{title}</h1>
        {lead && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{lead}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
