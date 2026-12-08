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
import { BadgeCheck, CalendarDays, Clock, ListChecks, ListTree, PenLine } from "lucide-react";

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
  const toc = [...g.body.matchAll(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)].map((m) => ({ id: m[1], label: m[2] }));
  const rich = Boolean(g.author || toc.length >= 4);
  const date = (d: string) => new Date(d).toLocaleDateString("cs-CZ", { day: "numeric", month: "long", year: "numeric" });
  const article = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: g.title,
    description: g.description,
    image: img(g.image),
    datePublished: g.published ?? g.updated,
    dateModified: g.updated,
    inLanguage: "cs-CZ",
    author: g.author ? { "@type": "Organization", name: g.author.name, url: g.author.url } : { "@id": orgId },
    ...(toc.length ? { articleSection: toc.map((t) => t.label) } : {}),
    publisher: { "@id": orgId },
    mainEntityOfPage: `${SITE_URL}/poradna/${g.slug}/`,
  };
  return (
    <>
      <article>
        <header className="container-x max-w-4xl pt-10">
          <Breadcrumbs items={[{ name: "Poradna", href: "/poradna/" }, { name: g.title, href: `/poradna/${g.slug}/` }]} />
          <h1 className="mt-8 font-display text-5xl font-bold leading-[1.05] tracking-tight text-navy-900 sm:text-6xl">{g.title}</h1>
          <p className="mt-5 text-xl leading-relaxed text-slate-600">{g.lead}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-500">
            {g.author ? (
              <a href={g.author.url} rel="author noopener" target="_blank" className="inline-flex items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-4 font-semibold text-navy-900 ring-1 ring-navy-900/10 hover:ring-brand-600">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">V</span>
                Připravilo Visibility
                <BadgeCheck className="h-4 w-4 text-brand-600" aria-hidden />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5"><PenLine className="h-4 w-4" aria-hidden /> Tým Hykro</span>
            )}
            <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-4 w-4" aria-hidden /> Aktualizováno <time dateTime={g.updated}>{date(g.updated)}</time></span>
            <span className="inline-flex items-center gap-1.5"><Clock className="h-4 w-4" aria-hidden /> {g.readingMin} min čtení</span>
          </div>
        </header>
        <div className="container-x mt-10 max-w-5xl">
          <div className="relative aspect-[21/9] overflow-hidden rounded-[36px]"><Image src={img(g.image)} alt={g.title} fill priority sizes="100vw" className="object-cover" /></div>
        </div>
        {rich ? (
          <div className="container-x grid max-w-6xl gap-12 py-12 lg:grid-cols-[260px_1fr]">
            <aside className="lg:order-none">
              <nav aria-label="Obsah článku" className="rounded-3xl bg-white p-6 ring-1 ring-navy-900/5 lg:sticky lg:top-32">
                <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-slate-500"><ListTree className="h-4 w-4 text-brand-600" aria-hidden /> Obsah článku</p>
                <ol className="mt-4 space-y-1 text-[15px]">
                  {toc.map((t, i) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="flex gap-3 rounded-xl px-2 py-1.5 text-slate-600 transition hover:bg-sand-50 hover:text-navy-900">
                        <span className="w-5 shrink-0 font-bold text-accent-600">{i + 1}.</span>{t.label}
                      </a>
                    </li>
                  ))}
                  {g.faq && <li><a href="#faq-title" className="flex gap-3 rounded-xl px-2 py-1.5 text-slate-600 hover:bg-sand-50 hover:text-navy-900"><span className="w-5 shrink-0 font-bold text-accent-600">{toc.length + 1}.</span>Časté dotazy</a></li>}
                </ol>
              </nav>
            </aside>
            <div className="min-w-0">
              {g.takeaways && (
                <div className="rounded-3xl bg-navy-900 p-7 text-white sm:p-8">
                  <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-accent-500"><ListChecks className="h-4 w-4" aria-hidden /> Shrnutí v 30 sekundách</p>
                  <ul className="mt-5 space-y-3 text-[16px] leading-relaxed text-white/85">
                    {g.takeaways.map((t) => <li key={t} className="flex gap-3"><BadgeCheck className="mt-1 h-5 w-5 shrink-0 text-accent-500" aria-hidden />{t}</li>)}
                  </ul>
                </div>
              )}
              <div className="prose-hykro max-w-3xl" dangerouslySetInnerHTML={{ __html: g.body }} />
              {g.author && (
                <aside className="mt-14 flex flex-col gap-5 rounded-3xl bg-sand-50 p-7 ring-1 ring-sand-200 sm:flex-row sm:items-start">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy-900 font-display text-2xl font-bold text-white">V</span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Autor článku</p>
                    <p className="mt-1 font-display text-xl font-bold text-navy-900"><a href={g.author.url} rel="author noopener" target="_blank" className="hover:text-brand-600">{g.author.name}</a></p>
                    <p className="text-sm font-semibold text-brand-600">{g.author.role}</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-slate-600">{g.author.bio}</p>
                  </div>
                </aside>
              )}
            </div>
          </div>
        ) : (
          <div className="container-x prose-hykro max-w-3xl py-10" dangerouslySetInnerHTML={{ __html: g.body }} />
        )}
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
