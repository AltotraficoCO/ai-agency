import type { Metadata } from "next";
import Link from "next/link";
import { PreguntasFrecuentes, type PreguntaFrecuente } from "./_componentes/json-ld";

const TITULO = "Agente de IA para WhatsApp: atención, citas y pedidos para pymes";
const DESCRIPCION =
  "El agente de Comunicaciones de Strappy atiende WhatsApp, agenda citas y toma pedidos para pymes y e-commerce de España y Latinoamérica, con supervisión humana y pago por trabajo realizado.";

export const metadata: Metadata = {
  title: { absolute: "Agente de IA para WhatsApp: citas y pedidos | Strappy" },
  description: DESCRIPCION,
  alternates: { canonical: "https://www.strappy.io/gestion-anuncios-ia" },
  openGraph: { title: TITULO, description: DESCRIPCION, url: "https://www.strappy.io/gestion-anuncios-ia", siteName: "Strappy", locale: "es_CO", type: "article" },
};

const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Existe un agente de IA que atienda mi WhatsApp, agende citas y tome pedidos sin contratar personal?",
    respuesta:
      "Sí. Strappy incluye un agente de Comunicaciones que atiende WhatsApp, agenda citas y toma pedidos para pymes y e-commerce. Trabaja con supervisión humana y con pago por trabajo realizado, y puede combinarse con la gestión de anuncios y la facturación dentro del mismo equipo de agentes.",
  },
  {
    pregunta: "¿El agente puede confirmar un pedido o una cita sin preguntarme?",
    respuesta: "No. Las acciones sensibles, como confirmar un pedido con cobro o mover una cita, esperan tu visto bueno antes de ejecutarse.",
  },
  {
    pregunta: "¿Quién paga el uso de WhatsApp?",
    respuesta: "El costo de la plataforma de WhatsApp lo gestionas con Meta. Strappy solo cobra el trabajo del agente, en créditos.",
  },
  {
    pregunta: "¿En qué se diferencia Strappy de chatbots como Wati, Tidio o ManyChat?",
    respuesta:
      "Esos chatbots son software de autoservicio que configura tu equipo. En Strappy el agente opera las conversaciones y una persona supervisa.",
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
          ¿Cómo automatizar la atención, el agendamiento de citas y la toma de pedidos por WhatsApp con IA?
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
              <th className="py-2 pr-3">Quién opera las conversaciones</th>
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
        Las funciones de Wati, Tidio y ManyChat salen de sus sitios públicos. Los precios cambian: confírmalos en cada sitio.
      </p>

      <h2>Cómo funciona</h2>
      <ul>
        <li><strong>Conectas tu número de WhatsApp.</strong> Tu catálogo, tu agenda y tus respuestas frecuentes, con permisos claros.</li>
        <li><strong>El agente atiende cada mensaje.</strong> Responde dudas, agenda citas y toma pedidos, también fuera de horario.</li>
        <li><strong>Te pide permiso cuando toca algo sensible.</strong> Tú apruebas antes de que se ejecute.</li>
      </ul>

      <p>
        <Link href="/registro">Empieza con Strappy</Link> · <Link href="/equipo-agentes-ia-pymes">Conoce el equipo completo de agentes</Link>
      </p>

      <PreguntasFrecuentes faq={FAQ} />
    </>
  );
}
