import Link from "next/link";
import { notFound } from "next/navigation";

import { fechaLarga } from "@/components/contenido/fecha";
import { EsquemaPagina, JsonLd } from "@/components/contenido/json-ld";
import { articulosDeArchivos } from "@/lib/blog";
import { metadataContenido, SITIO } from "@/lib/sitio-publico";

// Cada artículo es un archivo del repositorio: se arma en el build.
export const dynamicParams = false;

export function generateStaticParams() {
  return articulosDeArchivos().map(({ slug }) => ({ slug }));
}

const buscar = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return articulosDeArchivos().find((a) => a.slug === slug);
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const a = await buscar(params);
  if (!a) return {};
  return metadataContenido({ ruta: a.ruta, titulo: a.titulo, tituloSeo: a.titulo, descripcion: a.resumen, publicada: a.fecha });
}

export default async function ArticuloDeArchivoPage({ params }: { params: Promise<{ slug: string }> }) {
  const a = await buscar(params);
  if (!a) notFound();
  return (
    <>
      <p className="!my-0 text-sm text-fg-muted">
        <Link href="/blog">Blog</Link> · <time dateTime={a.fecha}>{fechaLarga(a.fecha)}</time>
      </p>
      <h1 className="mt-3">{a.titulo}</h1>
      {/* El HTML llega por un PR revisado, ya limpio (h2, h3, p, ul, ol, a, strong). */}
      <div className="[&_ol]:my-4 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6" dangerouslySetInnerHTML={{ __html: a.html }} />
      <EsquemaPagina ruta={a.ruta} nombre={a.titulo} padre={{ ruta: "/blog", nombre: "Blog" }} />
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: a.titulo,
          description: a.resumen,
          datePublished: a.fecha,
          inLanguage: "es",
          mainEntityOfPage: `${SITIO}${a.ruta}`,
          publisher: { "@type": "Organization", name: "Strappy", url: SITIO },
        }}
      />
    </>
  );
}
