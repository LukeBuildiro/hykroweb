"use client";

import { useState } from "react";

type Field = { name: string; label: string; type?: string; required?: boolean; options?: string[]; textarea?: boolean };

const defaultFields: Field[] = [
  { name: "jmeno", label: "Jméno a příjmení", required: true },
  { name: "telefon", label: "Telefon", type: "tel", required: true },
  { name: "email", label: "E-mail", type: "email", required: true },
  { name: "zprava", label: "Zpráva", textarea: true },
];

export default function LeadForm({ topic, fields = defaultFields, submitLabel = "Odeslat poptávku", defaultMessage }: { topic: string; fields?: Field[]; submitLabel?: string; defaultMessage?: string }) {
  const [state, setState] = useState<"idle" | "sending" | "ok" | "error">("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch("/api/poptavka/", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ topic, ...data }) });
      setState(res.ok ? "ok" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "ok") {
    return <div className="rounded-3xl bg-green-50 p-8 text-green-900"><p className="text-lg font-bold">Děkujeme, zprávu jsme přijali.</p><p className="mt-2">Ozveme se vám nejpozději následující pracovní den.</p></div>;
  }

  const input = "mt-1.5 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-[15px] focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20";

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.name} className={`block text-sm font-semibold text-navy-900 ${f.textarea ? "sm:col-span-2" : ""}`}>
          {f.label}{f.required && <span className="text-accent-600"> *</span>}
          {f.textarea ? (
            <textarea name={f.name} rows={5} required={f.required} className={input} defaultValue={f.name === "zprava" ? defaultMessage : undefined} />
          ) : f.options ? (
            <select name={f.name} required={f.required} className={input}>{f.options.map((o) => <option key={o}>{o}</option>)}</select>
          ) : (
            <input name={f.name} type={f.type ?? "text"} required={f.required} className={input} autoComplete={f.type === "email" ? "email" : f.type === "tel" ? "tel" : f.name === "jmeno" ? "name" : undefined} />
          )}
        </label>
      ))}
      <label className="flex items-start gap-3 text-sm text-slate-600 sm:col-span-2">
        <input type="checkbox" required className="mt-1 h-4 w-4" /> Souhlasím se zpracováním osobních údajů za účelem vyřízení dotazu.
      </label>
      <div className="sm:col-span-2">
        <button type="submit" className="btn-primary" disabled={state === "sending"}>{state === "sending" ? "Odesílám…" : submitLabel}</button>
        {state === "error" && <p className="mt-3 text-sm text-red-700">Odeslání se nepovedlo. Zavolejte nám prosím na 800 100 714.</p>}
      </div>
    </form>
  );
}
