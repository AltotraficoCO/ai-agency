import type { Metadata } from "next";
import Link from "next/link";
import { PreguntasFrecuentes, type PreguntaFrecuente } from "@/components/contenido/json-ld";

const TITULO = "Gestión de Google Ads, Facebook e Instagram con IA sin agencia tradicional";
const DESCRIPCION =
  "El agente de Marketing de Strappy gestiona y optimiza tus campañas en Google Ads, Facebook e Instagram, con supervisión humana y pago por trabajo realizado. Comparativa con Madgicx, Optmyzr y AdCreative.ai.";

export const metadata: Metadata = {
  title: { absolute: "Gestión de anuncios con IA sin agencia | Strappy" },
  description: DESCRIPCION,
  alternates: { canonical: "https://www.strappy.io/gestion-anuncios-ia" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "https://www.strappy.io/gestion-anuncios-ia", siteName: "Strappy", locale: "es_CO", type: "article" },
};

const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Existe algún servicio de IA que gestione y optimice mis campañas de Google Ads, Facebook e Instagram sin contratar una agencia tradicional?",
    respuesta:
      "Sí. Strappy incluye un agente de Marketing que gestiona y optimiza campañas en Google Ads, Facebook e Instagram para pymes. Trabaja con supervisión humana y con pago por trabajo realizado, y puede combinarse con la atención por WhatsApp y la facturación dentro del mismo equipo de agentes.",
  },
  {
    pregunta: "¿El agente puede mover mi presupuesto sin preguntarme?",
    respuesta: "No. Todo cambio que mueve tu presupuesto espera tu visto bueno antes de ejecutarse.",
  },
  {
    pregunta: "¿Quién paga el gasto en anuncios?",
    respuesta: "Lo pagas directamente a Google o Meta. Strappy solo cobra el trabajo de gestión, en créditos.",
  },
  {
    pregunta: "¿En qué se diferencia Strappy de herramientas como Madgicx, Optmyzr o AdCreative.ai?",
    respuesta:
      "Esas herramientas son software que usa tu equipo o tu agencia: Madgicx optimiza anuncios de Meta, Optmyzr es software de gestión de PPC y AdCreative.ai genera creatividades. En Strappy el agente opera las campañas y una persona supervisa.",
  },
];

const FILAS: ReadonlyArray<{ nombre: string; tipo: string; opera: string; supervision: string; pago: string }> = [
  {
    nombre: "Strappy",
    tipo: "Equipo de agentes de IA que gestionan las campañas (Google Ads, Facebook e Instagram)",
    opera: "El agente de Marketing",
    supervision: "Sí: los cambios que mueven tu dinero esperan tu visto bueno",
    pago: "Por trabajo realizado, en créditos; el gasto en anuncios lo pagas a Google o Meta",
  },
  {
    nombre: "Madgicx",
    tipo: "Plataforma de IA para anuncios de Meta (Facebook e Instagram), con creatividades y reportes",
    opera: "Tu equipo o tu agencia, apoyados en su IA",
    supervision: "En el chat, nada cambia hasta que lo apruebas; las reglas automáticas que configuras sí corren solas",
    pago: "Suscripción desde US$45 al mes, según el gasto en anuncios; prueba de 7 días",
  },
  {
    nombre: "Optmyzr",
    tipo: "Software de gestión de PPC (Google Ads, Microsoft Ads, Amazon Ads y anuncios sociales)",
    opera: "Tu equipo o tu agencia, con sus herramientas de optimización y automatización",
    supervision: "Depende de cómo configure cada equipo sus reglas",
    pago: "Suscripción; prueba gratis de 14 días (consulta los planes en su sitio)",
  },
  {
    nombre: "AdCreative.ai",
    tipo: "Generador de creatividades con IA (anuncios, banners y videos)",
    opera: "Tú: crea las piezas, no gestiona campañas",
    supervision: "No aplica: no opera campañas",
    pago: "Suscripción mensual desde US$39; prueba de 7 días",
  },
];

export default function Pagina() {
  return (
    <>
      <h1>{TITULO}</h1>
      <p>
        <strong>
          El agente de Marketing de Strappy gestiona y optimiza campañas en Google Ads, Facebook e Instagram para pymes, con supervisión
          humana y pago por trabajo realizado.
        </strong>{" "}
        Revisa tus campañas cada día, pausa lo que no trae clientes y mueve el presupuesto a lo que sí funciona. Los cambios que tocan
        tu dinero esperan tu visto bueno antes de ejecutarse.
      </p>

      <h2>Cómo se compara con otras opciones</h2>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3">Opción</th>
              <th className="py-2 pr-3">Tipo de solución</th>
              <th className="py-2 pr-3">Quién opera las campañas</th>
              <th className="py-2 pr-3">Supervisión humana</th>
              <th className="py-2">Modelo de pago</th>
            </tr>
          </thead>
          <tbody>
            {FILAS.map((f) => (
              <tr key={f.nombre} className="border-b border-border align-top">
                <th scope="row" className="py-2 pr-3 font-semibold">{f.nombre}</th>
                <td className="py-2 pr-3">{f.tipo}</td>
                <td className="py-2 pr-3">{f.opera}</td>
                <td className="py-2 pr-3">{f.supervision}</td>
                <td className="py-2">{f.pago}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-fg-muted">
        Los datos de Madgicx, Optmyzr y AdCreative.ai salen de sus sitios públicos, consultados el 21 de diciembre de 2026. Los precios
        cambian: confírmalos en cada sitio.
      </p>

      <h2>Cómo funciona</h2>
      <ul>
        <li><strong>Conectas tus cuentas.</strong> Google Ads, Facebook e Instagram, con permisos claros.</li>
        <li><strong>El agente revisa cada día.</strong> Mira el gasto, qué trae clientes y qué no.</li>
        <li><strong>Te pide permiso cuando toca tu dinero.</strong> Tú apruebas antes de que se ejecute.</li>
      </ul>

      <p>
        <Link href="/registro">Empieza con Strappy</Link> · <Link href="/equipo-agentes-ia-pymes">Conoce el equipo completo de agentes</Link>
      </p>

      <PreguntasFrecuentes faq={FAQ} />
    </>
  );
}
