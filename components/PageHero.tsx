import Image from "next/image";
import Breadcrumbs, { type Crumb } from "./Breadcrumbs";
import { img } from "@/lib/img";

export default function PageHero({ title, lead, crumbs, image, children }: { title: string; lead?: string; crumbs: Crumb[]; image?: string; children?: React.ReactNode }) {
  return (
    <section className="grain relative overflow-hidden bg-navy-900 text-white">
      {image ? (
        <>
          <Image src={img(image)} alt="" fill priority sizes="100vw" className="animate-kenburns object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/70 to-navy-900/10" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 to-transparent" />
        </>
      ) : (
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-sunset-500/20 blur-3xl" />
      )}
      <div className="container-x relative py-16 sm:py-24">
        <Breadcrumbs items={crumbs} light />
        <h1 className="mt-8 max-w-4xl animate-fade-up font-display text-5xl font-light leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">{title}</h1>
        {lead && <p className="mt-6 max-w-2xl animate-fade-up text-lg leading-relaxed text-white/80 [animation-delay:150ms]">{lead}</p>}
        {children && <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:300ms]">{children}</div>}
      </div>
    </section>
  );
}
