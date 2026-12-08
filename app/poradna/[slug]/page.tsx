import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getGuide, guides } from "@/lib/guides";
import { pageMeta } from "@/lib/meta";
import { img } from "@/lib/img";
import { SITE_URL } from "@/lib/site";
import { orgId } from "@/lib/schema";
import Breadcrumbs from "@/components/Breadcrumbs";
import Faq from "@/components/Faq";
import ContactCta from "@/components/ContactCta";
import JsonLd from "@/components/JsonLd";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const g = getGuide((await params).slug);
  if (!g) return {};
  return pageMeta({ title: `${g.metaTitle} | Hykro`, description: g.description, path: `/poradna/${g.slug}/`, image: g.image });
}

export default async function GuidePage({ params }: Props) {
  const g = getGuide((await params).slug);
  if (!g) notFound();
  const others = guides.filter((x) => x.slug !== g.slug).slice(0, 3);
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: img(g.image),
    datePublished: g.updated,
    dateModified: g.updated,
    inLanguage: "cs-CZ",
    author: { "@id": orgId },
    publisher: { "@id": orgId },
    mainEntityOfPage: `${SITE_URL}/poradna/${g.slug}/`,
  };
  return (
    <>
      <article>
        <header className="container-x max-w-4xl pt-10">
          <Breadcrumbs items={[{ name: "Poradna", href: "/poradna/" }, { name: g.title, href: `/poradna/${g.slug}/` }]} />
          <h1 className="mt-8 font-display text-5xl font-light leading-[1.05] tracking-tight text-navy-900 sm:text-6xl">{g.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-slate-600">{g.lead}</p>
          <p className="mt-4 text-sm text-slate-500">Aktualizováno <time dateTime={g.updated}>{new Date(g.updated).toLocaleDateString("cs-CZ")}</time> · {g.readingMin} min čtení · Tým Hykro</p>
        </header>
        <div className="container-x mt-10 max-w-5xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[36px]"><Image src={img(g.image)} alt={g.title} fill priority sizes="100vw" className="object-cover" /></div>
        </div>
        <div className="container-x prose-hykro max-w-3xl py-10" dangerouslySetInnerHTML={{ __html: g.body }} />
        {g.related && (
          <div className="container-x max-w-3xl">
            <div className="flex flex-wrap gap-3 rounded-3xl bg-sand-50 p-6">
              <span className="w-full font-bold text-navy-900">Mohlo by vás zajímat:</span>
              {g.related.map((r) => <Link key={r.href} href={r.href} className="btn-dark py-2!">{r.label}</Link>)}
            </div>
          </div>
        )}
      </article>
      {g.faq && <Faq items={g.faq} />}
      <section className="bg-sand-50 py-16">
        <div className="container-x">
          <h2 className="h-section">Další články</h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/poradna/${o.slug}/`} className="block h-full rounded-3xl bg-white p-6 font-bold text-navy-900 hover:text-brand-600">{o.title}</Link></li>
            ))}
          </ul>
        </div>
      </section>
      <ContactCta />
      <JsonLd data={article} />
    </>
  );
}
