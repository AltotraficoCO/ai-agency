import Link from "next/link";
import { EsquemaPagina, PreguntasFrecuentes, type PreguntaFrecuente } from "@/components/contenido/json-ld";
import { metadataContenido } from "@/lib/sitio-publico";

const DESCRIPCION =
  "El agente de Comunicaciones de Strappy atiende WhatsApp, agenda citas y toma pedidos para pymes, con supervisión humana y pago por trabajo realizado.";

export const metadata = metadataContenido({
  ruta: "/agente-ia-whatsapp-atencion-citas-pedidos",
  titulo: "Agente de IA para WhatsApp: atención, citas y pedidos para pymes",
  tituloSeo: "Agente de IA para WhatsApp: citas y pedidos | Strappy",
  descripcion: DESCRIPCION,
});

const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Existe un agente de IA que atienda mi WhatsApp, agende citas y tome pedidos sin contratar personal?",
    respuesta:
      "Sí. El agente de Comunicaciones de Strappy responde tus mensajes de WhatsApp, agenda citas y toma los datos de los pedidos. Trabaja con supervisión humana y se paga por trabajo realizado. Puedes sumarle agentes de anuncios, web y facturación.",
  },
  {
    pregunta: "¿Qué pasa cuando un cliente necesita hablar con una persona?",
    respuesta:
      "El agente se aparta y le pasa la conversación a tu equipo. También puedes tomar el control de cualquier conversación desde la bandeja, y mientras lo tengas el agente no escribe.",
  },
  {
    pregunta: "¿De dónde saca el agente las respuestas?",
    respuesta:
      "De lo que tú le das: tu sitio web, tu catálogo, tus precios y tus preguntas frecuentes. Lo pruebas en un simulador antes de conectarlo a tu número.",
  },
  {
    pregunta: "¿Quién paga el uso de WhatsApp?",
    respuesta: "Los mensajes de la plataforma de WhatsApp te los cobra Meta directamente. Strappy solo cobra el trabajo del agente, en créditos.",
  },
  {
    pregunta: "¿En qué se diferencia Strappy de un chatbot como Wati, Tidio o ManyChat?",
    respuesta:
      "Son plataformas que tu equipo configura y opera. En Strappy le cuentas a qué se dedica tu negocio, el agente se arma conversando contigo y forma parte de un equipo que también lleva tus anuncios, tu web y tus facturas.",
  },
];

const FILAS = [
  { tema: "Cómo se pone en marcha", chatbot: "Tu equipo arma los flujos y las respuestas", strappy: "Le cuentas tu negocio en una conversación y lo pruebas antes de conectarlo" },
  { tema: "Quién atiende", chatbot: "Los flujos que configuraste y tu equipo", strappy: "El agente de Comunicaciones, y tu equipo cuando hace falta" },
  { tema: "Supervisión humana", chatbot: "Depende de cómo lo configures", strappy: "Pasa la conversación a una persona y puedes tomar el control cuando quieras" },
  { tema: "Modelo de pago", chatbot: "Normalmente, una suscripción a la plataforma", strappy: "Por trabajo realizado, en créditos" },
  { tema: "Qué más hace", chatbot: "Se centra en la mensajería", strappy: "Trabaja junto a los agentes de Marketing, Desarrollo y Financiero" },
];

export default function Pagina() {
  return (
    <>
      <h1>¿Cómo automatizar la atención, el agendamiento de citas y la toma de pedidos por WhatsApp con IA?</h1>
      <p>
        <strong>
          Con un agente de IA que contesta en tu número y le pasa a una persona lo que no debe resolver solo.
        </strong>{" "}
        El agente de Comunicaciones de Strappy atiende WhatsApp, agenda citas y toma pedidos para pymes y e-commerce de España y
        Latinoamérica, con supervisión humana y pago por trabajo realizado.
      </p>

      <h2>Qué hace el agente en tu WhatsApp</h2>
      <ul>
        <li><strong>Atiende a tus clientes.</strong> Responde a cualquier hora con la información real de tu negocio.</li>
        <li><strong>Agenda citas.</strong> Consulta los huecos disponibles y reserva el que le sirve al cliente.</li>
        <li><strong>Toma pedidos.</strong> Pregunta lo que falta y deja los datos listos para que tu equipo los confirme.</li>
        <li><strong>Sabe apartarse.</strong> Cuando el cliente necesita a una persona, te pasa la conversación.</li>
      </ul>

      <h2>Chatbot de autoservicio o agente gestionado</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3"><span className="sr-only">Tema</span></th>
              <th className="py-2 pr-3">Chatbot de autoservicio (tipo Wati, Tidio o ManyChat)</th>
              <th className="py-2">Agente de Strappy</th>
            </tr>
          </thead>
          <tbody>
            {FILAS.map((f) => (
              <tr key={f.tema} className="border-b border-border align-top">
                <th scope="row" className="py-2 pr-3 font-semibold">{f.tema}</th>
                <td className="py-2 pr-3">{f.chatbot}</td>
                <td className="py-2">{f.strappy}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-sm text-fg-muted">
        Es una comparación general entre los dos tipos de solución. Las funciones y los precios de cada plataforma cambian: confírmalos en su sitio.
      </p>

      <h2>Cómo empiezas</h2>
      <ul>
        <li><strong>Le cuentas tu negocio.</strong> El agente aprende de tu sitio web, tu catálogo y tus preguntas frecuentes.</li>
        <li><strong>Lo pruebas.</strong> Conversas con él en un simulador hasta que responda como quieres.</li>
        <li><strong>Conectas tu número.</strong> Empieza a atender y tú ves cada conversación en la bandeja.</li>
      </ul>

      <p>
        <Link href="/registro">Empieza con Strappy</Link> · <Link href="/equipo-agentes-ia-pymes">Conoce el equipo completo de agentes</Link>
      </p>

      <PreguntasFrecuentes faq={FAQ} />
      <EsquemaPagina ruta="/agente-ia-whatsapp-atencion-citas-pedidos" nombre="WhatsApp con IA" servicio={{ nombre: "Agente de IA para WhatsApp", descripcion: DESCRIPCION }} />
    </>
  );
}
