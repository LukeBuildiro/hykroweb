import JsonLd from "./JsonLd";
import { faqSchema } from "@/lib/schema";

export type FaqItem = { q: string; a: string };

export default function Faq({ items, title = "Časté dotazy" }: { items: FaqItem[]; title?: string }) {
  if (!items.length) return null;
  return (
    <section className="py-16" aria-labelledby="faq-title">
      <div className="container-x max-w-4xl">
        <h2 id="faq-title" className="h-section">{title}</h2>
        <div className="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-white">
          {items.map((f) => (
            <details key={f.q} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-start justify-between gap-6 text-lg font-bold text-navy-900">
                <h3 className="text-lg font-bold">{f.q}</h3>
                <span className="mt-1 text-brand-600 transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-700">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd data={faqSchema(items)} />
    </section>
  );
}
