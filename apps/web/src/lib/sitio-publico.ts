import type { Metadata } from "next";

/**
 * Las páginas de contenido que se ven sin sesión, en un solo sitio.
 *
 * De aquí salen la puerta (`proxy.ts`), el sitemap y los enlaces del pie. Una
 * página que no esté en esta lista manda al visitante, y a Google, a `/entrar`.
 */
export const SITIO = "https://www.strappy.io";

export interface PaginaPublica {
  readonly ruta: string;
  /** El texto de los enlaces en la cabecera y el pie. */
  readonly enlace: string;
  readonly actualizada: string;
}

export const PAGINAS_CONTENIDO: readonly PaginaPublica[] = [
  { ruta: "/equipo-agentes-ia-pymes", enlace: "El equipo", actualizada: "2026-12-24" },
  { ruta: "/agente-ia-whatsapp-atencion-citas-pedidos", enlace: "WhatsApp con IA", actualizada: "2026-12-24" },
  { ruta: "/gestion-anuncios-ia", enlace: "Anuncios con IA", actualizada: "2026-12-24" },
  { ruta: "/facturacion-cobranza-nomina-alegra-ia", enlace: "Alegra con IA", actualizada: "2026-12-24" },
  { ruta: "/blog", enlace: "Blog", actualizada: "2026-12-24" },
];

export interface Articulo {
  readonly ruta: string;
  readonly titulo: string;
  readonly resumen: string;
  readonly fecha: string;
}

/** Los artículos del blog, del más nuevo al más viejo. */
export const ARTICULOS: readonly Articulo[] = [
  {
    ruta: "/blog/checklist-cierre-de-ano-pymes",
    titulo: "Checklist de cierre de año para pymes: cobros, facturas y WhatsApp listos antes de enero",
    resumen:
      "Qué revisar antes del 31 de diciembre en cobros, facturas, nómina, WhatsApp, web y anuncios, en qué orden y qué puedes delegar.",
    fecha: "2026-12-24",
  },
];

/** La metadata de una página de contenido: dirección canónica, Open Graph e imagen. */
export function metadataContenido(pagina: {
  ruta: string;
  titulo: string;
  tituloSeo: string;
  descripcion: string;
  publicada?: string;
}): Metadata {
  const url = `${SITIO}${pagina.ruta}`;
  const imagen = { url: `${SITIO}/opengraph-image.png`, width: 1200, height: 630, alt: "Strappy, tu equipo de agentes de IA" };
  return {
    title: { absolute: pagina.tituloSeo },
    description: pagina.descripcion,
    alternates: { canonical: url },
    openGraph: {
      title: pagina.titulo,
      description: pagina.descripcion,
      url,
      siteName: "Strappy",
      locale: "es_CO",
      images: [imagen],
      ...(pagina.publicada ? { type: "article", publishedTime: pagina.publicada } : { type: "website" }),
    },
    twitter: { card: "summary_large_image", title: pagina.titulo, description: pagina.descripcion, images: [imagen.url] },
  };
}
