import JsonLd from "./JsonLd";
import { faqSchema } from "@/lib/schema";

export type FaqItem = { q: string; a: string };

export default function Faq({ items, title = "Časté dotazy" }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="py-20 sm:py-24" aria-labelledby="faq-title">
      <div className="container-x grid max-w-6xl gap-12 lg:grid-cols-[1fr_2fr]">
        <div><p className="eyebrow">FAQ</p><h2 id="faq-title" className="h-section mt-5">{title}</h2></div>
        <div className="divide-y divide-navy-900/10 border-y border-navy-900/10">
          {items.map((f) => (
            <details key={f.q} className="group py-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-start justify-between gap-6 text-lg font-bold text-navy-900">
                <h3 className="font-display text-xl font-normal sm:text-2xl">{f.q}</h3>
                <span className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-navy-900/20 text-lg transition group-open:rotate-45 group-open:bg-accent-500 group-open:border-accent-500" aria-hidden>+</span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
