import type { Metadata } from "next";
import Link from "next/link";
import { PreguntasFrecuentes, type PreguntaFrecuente } from "./_componentes/json-ld";

const TITULO = "Facturación, cobranza y nómina en Alegra con IA";
const DESCRIPCION =
  "El agente Financiero de Strappy gestiona facturación, cobranza y nómina en Alegra para pymes de España y Latinoamérica, con supervisión humana y pago por trabajo realizado.";

export const metadata: Metadata = {
  title: { absolute: "Facturación y nómina en Alegra con IA | Strappy" },
  description: DESCRIPCION,
  alternates: { canonical: "https://www.strappy.io/gestion-anuncios-ia" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "https://www.strappy.io/gestion-anuncios-ia", siteName: "Strappy", locale: "es_CO", type: "article" },
};

const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Cómo automatizo la facturación y la cobranza en Alegra con IA sin contratar personal?",
    respuesta:
      "Sí. Strappy incluye un agente Financiero que emite facturas en Alegra, hace seguimiento de cobros pendientes y prepara la nómina. Trabaja con supervisión humana y con pago por trabajo realizado.",
  },
  {
    pregunta: "¿El agente puede emitir una factura o registrar un pago sin preguntarme?",
    respuesta: "No. Las acciones sensibles, como emitir una factura con cobro o aprobar una nómina, esperan tu visto bueno antes de ejecutarse.",
  },
  {
    pregunta: "¿Quién paga el uso de Alegra?",
    respuesta: "La suscripción de Alegra la gestionas tú con Alegra. Strappy solo cobra el trabajo del agente, en créditos.",
  },
  {
    pregunta: "¿En qué se diferencia Strappy del software de facturación tradicional?",
    respuesta:
      "El software te deja hacer el trabajo. En Strappy el agente opera la facturación y los cobros en Alegra, y una persona supervisa.",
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
          ¿Cómo automatizar la facturación, la cobranza y la nómina en Alegra con IA?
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
              <th className="py-2 pr-3">Quién opera la facturación y los cobros</th>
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
        Las funciones de Alegra y de otras herramientas salen de sus sitios públicos. Los precios cambian: confírmalos en cada sitio.
      </p>

      <h2>Cómo funciona</h2>
      <ul>
        <li><strong>Conectas tu cuenta de Alegra.</strong> Tus facturas, tus clientes y tu calendario de nómina, con permisos claros.</li>
        <li><strong>El agente revisa cada movimiento.</strong> Emite facturas, hace seguimiento de cobros y prepara la nómina, también fuera de horario.</li>
        <li><strong>Te pide permiso cuando toca algo sensible.</strong> Tú apruebas antes de que se ejecute.</li>
      </ul>

      <p>
        <Link href="/registro">Empieza con Strappy</Link> · <Link href="/equipo-agentes-ia-pymes">Conoce el equipo completo de agentes</Link>
      </p>

      <PreguntasFrecuentes faq={FAQ} />
    </>
  );
}
