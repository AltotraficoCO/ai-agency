import { SITIO } from "@/lib/sitio-publico";

/** Un bloque JSON-LD para la página. Sin `<` crudo para que el contenido no cierre el <script>. */
export function JsonLd({ datos }: { datos: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

/** Schema FAQPage con exactamente las preguntas que la página muestra. */
export function faqPage(faq: readonly PreguntaFrecuente[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };
}

/** Las preguntas frecuentes visibles; el schema sale de la misma lista. */
export function PreguntasFrecuentes({ faq }: { faq: readonly PreguntaFrecuente[] }) {
  return (
    <section>
      <h2>Preguntas frecuentes</h2>
      {faq.map((f) => (
        <details key={f.pregunta} className="border-t border-border py-3">
          <summary className="cursor-pointer font-semibold">{f.pregunta}</summary>
          <p>{f.respuesta}</p>
        </details>
      ))}
      <JsonLd datos={faqPage(faq)} />
    </section>
  );
}

/** Las migas de pan de la página y, si vende algo, el servicio que describe. */
export function EsquemaPagina({
  ruta,
  nombre,
  padre,
  servicio,
}: {
  ruta: string;
  nombre: string;
  padre?: { ruta: string; nombre: string };
  servicio?: { nombre: string; descripcion: string };
}) {
  const migas = [{ ruta: "", nombre: "Strappy" }, ...(padre ? [padre] : []), { ruta, nombre }];
  return (
    <JsonLd
      datos={{
        "@context": "https://schema.org",
        "@graph": [
          {
            "@type": "BreadcrumbList",
            itemListElement: migas.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: m.nombre, item: `${SITIO}${m.ruta}` })),
          },
          ...(servicio
            ? [
                {
                  "@type": "Service",
                  name: servicio.nombre,
                  description: servicio.descripcion,
                  url: `${SITIO}${ruta}`,
                  provider: { "@type": "Organization", "@id": `${SITIO}/#organizacion`, name: "Strappy", url: SITIO },
                },
              ]
            : []),
        ],
      }}
    />
  );
}
