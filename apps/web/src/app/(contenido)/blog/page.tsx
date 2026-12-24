import Link from "next/link";
import { todosLosArticulos } from "@/lib/blog";
import { metadataContenido } from "@/lib/sitio-publico";
import { EsquemaPagina } from "@/components/contenido/json-ld";
import { fechaLarga } from "@/components/contenido/fecha";

export const metadata = metadataContenido({
  ruta: "/blog",
  titulo: "Blog de Strappy: tu negocio en orden, con ayuda de la IA",
  tituloSeo: "Blog: IA práctica para pymes | Strappy",
  descripcion: "Guías cortas para dueños de pymes: cobros, facturas, WhatsApp, web y anuncios, y qué parte puedes delegar en agentes de IA.",
});

export default function PaginaBlog() {
  return (
    <>
      <h1>Tu negocio en orden, con ayuda de la IA</h1>
      <p>Guías cortas para dueños de pymes: qué revisar, en qué orden y qué puedes delegar.</p>
      {todosLosArticulos().map((a) => (
        <section key={a.ruta} className="border-t border-border py-6">
          <time dateTime={a.fecha} className="text-sm text-fg-muted">{fechaLarga(a.fecha)}</time>
          <h2 className="!mt-2">
            <Link href={a.ruta}>{a.titulo}</Link>
          </h2>
          <p>{a.resumen}</p>
        </section>
      ))}
      <EsquemaPagina ruta="/blog" nombre="Blog" />
    </>
  );
}
