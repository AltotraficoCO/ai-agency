import { faqJsonLd, seoDe } from "@/lib/atos-seo";

/**
 * Las preguntas frecuentes que dejó AT OS para la ruta: la sección visible y su
 * schema FAQPage juntos, porque Google exige que el schema coincida con lo que
 * se ve. Sin entradas para la ruta no pinta nada.
 */
export function AtosFaq({ ruta }: { ruta: string }) {
  const json = faqJsonLd(ruta);
  if (!json) return null;
  const faq = (seoDe(ruta).faq ?? []).filter((f) => f.pregunta?.trim() && f.respuesta?.trim());
  return (
    <section className="lp-faq-atos" aria-labelledby="lp-faq-atos-titulo">
      <h2 id="lp-faq-atos-titulo">Preguntas frecuentes</h2>
      {faq.map((f) => (
        <details key={f.pregunta}>
          <summary>{f.pregunta}</summary>
          <p>{f.respuesta}</p>
        </details>
      ))}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
    </section>
  );
}
