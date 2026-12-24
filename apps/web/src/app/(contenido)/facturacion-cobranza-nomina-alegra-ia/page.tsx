import Link from "next/link";
import { EsquemaPagina, PreguntasFrecuentes, type PreguntaFrecuente } from "@/components/contenido/json-ld";
import { metadataContenido } from "@/lib/sitio-publico";

const DESCRIPCION =
  "El agente Financiero de Strappy factura, sigue tus cobros y consulta tu nómina en Alegra, con supervisión humana y pago por trabajo realizado.";

export const metadata = metadataContenido({
  ruta: "/facturacion-cobranza-nomina-alegra-ia",
  titulo: "Facturación, cobranza y nómina en Alegra con IA",
  tituloSeo: "Facturación, cobranza y nómina en Alegra con IA | Strappy",
  descripcion: DESCRIPCION,
});

const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Qué solución con IA automatiza la facturación y la cobranza en Alegra?",
    respuesta:
      "El agente Financiero de Strappy trabaja sobre tu cuenta de Alegra: prepara facturas, registra pagos, te dice quién te debe y redacta los recordatorios de cobro. Trabaja con supervisión humana y se paga por trabajo realizado.",
  },
  {
    pregunta: "¿El agente puede emitir una factura o registrar un pago sin preguntarme?",
    respuesta: "No. Emitir una factura o registrar un pago espera tu visto bueno antes de ejecutarse.",
  },
  {
    pregunta: "¿Qué hace con la nómina?",
    respuesta:
      "La consulta en Alegra Nómina y te responde en claro: cuánto hay que pagar, a quién y si figura como pagada. La liquidación la sigues aprobando tú o tu contador en Alegra.",
  },
  {
    pregunta: "¿El agente les escribe a mis clientes para cobrarles?",
    respuesta: "Redacta el recordatorio con el número de factura y el importe, y te entrega el texto listo para enviar.",
  },
  {
    pregunta: "¿Quién paga el uso de Alegra?",
    respuesta: "La suscripción de Alegra la pagas tú directamente a Alegra. Strappy solo cobra el trabajo del agente, en créditos.",
  },
];

const FILAS = [
  { tarea: "Saber quién te debe", solo: "Sacas el reporte y lo revisas", agente: "Te entrega la lista ordenada: quién, cuánto y desde cuándo" },
  { tarea: "Emitir una factura", solo: "La creas a mano", agente: "La prepara y espera tu visto bueno para emitirla" },
  { tarea: "Recordar un cobro", solo: "Redactas cada mensaje", agente: "Escribe el recordatorio con la factura y el importe" },
  { tarea: "Registrar un pago", solo: "Buscas la factura y lo anotas", agente: "Lo registra cuando lo apruebas" },
  { tarea: "Revisar la nómina", solo: "Entras a Alegra Nómina y sumas", agente: "Te dice el total, por persona, y si ya figura como pagada" },
];

export default function Pagina() {
  return (
    <>
      <h1>¿Cómo automatizar la facturación, la cobranza y la nómina en Alegra con IA?</h1>
      <p>
        <strong>Con un agente que trabaja dentro de tu cuenta de Alegra y te pide permiso antes de tocar algo sensible.</strong> El
        agente Financiero de Strappy prepara tus facturas, sigue tus cobros y consulta tu nómina, para pymes de España y Latinoamérica,
        con supervisión humana y pago por trabajo realizado.
      </p>

      <h2>Alegra por tu cuenta o con el agente</h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="py-2 pr-3">Tarea</th>
              <th className="py-2 pr-3">Tú, en Alegra</th>
              <th className="py-2">Con el agente Financiero</th>
            </tr>
          </thead>
          <tbody>
            {FILAS.map((f) => (
              <tr key={f.tarea} className="border-b border-border align-top">
                <th scope="row" className="py-2 pr-3 font-semibold">{f.tarea}</th>
                <td className="py-2 pr-3">{f.solo}</td>
                <td className="py-2">{f.agente}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Cómo funciona</h2>
      <ul>
        <li><strong>Conectas tu cuenta de Alegra.</strong> El agente trabaja sobre los datos que ya tienes ahí.</li>
        <li><strong>Le pides lo que necesitas.</strong> «¿Quién me debe más de 30 días?», «prepara la factura de este mes», «¿cómo quedó la nómina?».</li>
        <li><strong>Apruebas lo sensible.</strong> Las facturas y los pagos esperan tu visto bueno.</li>
      </ul>

      <h2>De dónde salen las cifras</h2>
      <p>
        De tu contabilidad. El agente trabaja con lo que está registrado en Alegra y, si no pudo leer un dato, te lo dice. No reemplaza a tu
        contador: le quita trabajo repetitivo a quien hoy persigue facturas y cobros.
      </p>

      <p>
        <Link href="/registro">Empieza con Strappy</Link> · <Link href="/equipo-agentes-ia-pymes">Conoce el equipo completo de agentes</Link>
      </p>

      <PreguntasFrecuentes faq={FAQ} />
      <EsquemaPagina ruta="/facturacion-cobranza-nomina-alegra-ia" nombre="Alegra con IA" servicio={{ nombre: "Agente de IA para Alegra", descripcion: DESCRIPCION }} />
    </>
  );
}
