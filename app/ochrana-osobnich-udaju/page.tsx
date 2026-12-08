import { pageMeta } from "@/lib/meta";
import PageHero from "@/components/PageHero";
import { company } from "@/lib/site";

export const metadata = pageMeta({ title: "Ochrana osobních údajů | Hykro", description: "Informace o zpracování osobních údajů společností HYKRO s.r.o.", path: "/ochrana-osobnich-udaju/", noindex: true });

export default function Page() {
  return (
    <>
      <PageHero title="Ochrana osobních údajů" crumbs={[{ name: "Ochrana osobních údajů", href: "/ochrana-osobnich-udaju/" }]} />
      <section className="container-x prose-hykro max-w-3xl py-12">
        <p><strong>Text dodá klient</strong> (převzít ze stávající stránky hykro.cz/zpracovani-osobnich-udaju po právní kontrole).</p>
        <p>Správce: {company.name}, IČ {company.ico}, {company.street}, {company.zip} {company.city}.</p>
      </section>
    </>
  );
}
