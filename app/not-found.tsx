import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x py-32 text-center">
      <p className="eyebrow">Chyba 404</p>
      <h1 className="mt-3 text-4xl font-extrabold text-navy-900">Tuhle stránku jsme nenašli</h1>
      <p className="mt-4 text-lg text-slate-600">Vůz mohl být mezitím prodán. Podívejte se na aktuální nabídku.</p>
      <div className="mt-8 flex justify-center gap-3">
        <Link href="/nove-vozy/" className="btn-primary">Nové vozy</Link>
        <Link href="/ojete-vozy/" className="btn-outline">Ojeté vozy</Link>
      </div>
    </section>
  );
}
