import type { Metadata } from "next";
import { Gochi_Hand } from "next/font/google";
import { Landing } from "@/components/landing/landing";
import "@/components/landing/landing.css";
import { conSeo } from "@/lib/atos-seo";
import { JsonLd } from "@/components/contenido/json-ld";
import { SITIO } from "@/lib/sitio-publico";

/**
 * La landing pública: la portada de strappy.io para todos, con sesión o sin
 * ella. La app empieza en `/app`.
 */

// La letra de las anotaciones: rotulador de pizarra, no la caligrafía de boda
// que delata a las landings hechas en serie.
const mano = Gochi_Hand({ weight: "400", subsets: ["latin"], variable: "--font-mano", display: "swap" });

export const metadata: Metadata = conSeo("/", {
  title: { absolute: "Strappy · Agentes de IA para WhatsApp, anuncios, web y cuentas" },
  description:
    "Contrata un equipo de agentes de IA que contesta tu WhatsApp, vigila tus anuncios, cuida tu web y lleva tus cuentas. Ellos hacen; tú das el visto bueno.",
  alternates: { canonical: SITIO },
  twitter: { card: "summary_large_image" },
  openGraph: {
    title: "Strappy · Tu equipo nuevo empieza el lunes",
    description: "Agentes de IA por departamento: Comunicaciones, Marketing, Desarrollo y Financiero.",
    url: "https://www.strappy.io",
    siteName: "Strappy",
    locale: "es_CO",
    type: "website",
  },
});

export default function PaginaConoce() {
  return (
    <>
      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": `${SITIO}/#organizacion`,
              name: "Strappy",
              url: SITIO,
              logo: `${SITIO}/iconos/icono-512.png`,
              email: "atencion@altotrafico.co",
              description:
                "Equipo de agentes de IA para pymes de España y Latinoamérica: Comunicaciones, Marketing, Desarrollo y Financiero, con supervisión humana y pago por trabajo realizado.",
            },
            { "@type": "WebSite", "@id": `${SITIO}/#sitio`, name: "Strappy", url: SITIO, inLanguage: "es", publisher: { "@id": `${SITIO}/#organizacion` } },
          ],
        }}
      />
      <Landing claseFuentes={mano.variable} />
    </>
  );
}
