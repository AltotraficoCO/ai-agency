import Link from "next/link";
import { EsquemaPagina, JsonLd, PreguntasFrecuentes, type PreguntaFrecuente } from "@/components/contenido/json-ld";
import { fechaLarga } from "@/components/contenido/fecha";
import { ARTICULOS, metadataContenido, SITIO } from "@/lib/sitio-publico";

const ARTICULO = ARTICULOS.find((a) => a.ruta === "/blog/checklist-cierre-de-ano-pymes")!;

export const metadata = metadataContenido({
  ruta: ARTICULO.ruta,
  titulo: ARTICULO.titulo,
  tituloSeo: "Checklist de cierre de año para pymes | Strappy",
  descripcion: ARTICULO.resumen,
  publicada: ARTICULO.fecha,
});

const FAQ: readonly PreguntaFrecuente[] = [
  {
    pregunta: "¿Qué debe revisar una pyme antes de cerrar el año?",
    respuesta:
      "Seis cosas: los cobros pendientes, las facturas sin emitir, la nómina, los mensajes de WhatsApp sin responder, los avisos de la web y las campañas de anuncios que siguen gastando.",
  },
  {
    pregunta: "¿Por dónde empiezo si solo tengo una tarde?",
    respuesta: "Por los cobros y los mensajes sin responder. Son los dos puntos donde hay dinero o clientes esperando por ti.",
  },
  {
    pregunta: "¿Qué parte del cierre puedo delegar en agentes de IA?",
    respuesta:
      "Lo repetitivo: ordenar quién te debe, redactar recordatorios, contestar WhatsApp, actualizar la web y revisar campañas. Las decisiones, los pagos y las facturas siguen esperando tu visto bueno.",
  },
];

export default function Articulo() {
  return (
    <>
      <p className="!my-0 text-sm text-fg-muted">
        <Link href="/blog">Blog</Link> · <time dateTime={ARTICULO.fecha}>{fechaLarga(ARTICULO.fecha)}</time>
      </p>
      <h1 className="mt-3">{ARTICULO.titulo}</h1>
      <p>
        <strong>
          Antes del 31 de diciembre revisa seis cosas: cobros, facturas, nómina, WhatsApp, web y anuncios.
        </strong>{" "}
        Si solo tienes una tarde, empieza por los cobros y los mensajes sin responder, porque ahí hay dinero y clientes esperándote.
      </p>

      <h2>1. Cobros: quién te debe y desde cuándo</h2>
      <ul>
        <li>Saca la lista de facturas vencidas y ordénala por monto y antigüedad.</li>
        <li>Escribe primero a las que más pesan, con el número de factura, el importe y una fecha concreta de pago.</li>
        <li>Anota lo que te prometieron. Un «te pago en enero» sin fecha vuelve a ser un pendiente.</li>
      </ul>
      <p>
        Un recordatorio que funciona es corto: «Hola, Marta. La factura 1042 venció el 30 de noviembre. ¿Te queda bien pagarla antes del
        viernes?».
      </p>

      <h2>2. Facturas: que no quede trabajo sin cobrar</h2>
      <ul>
        <li>Compara lo que entregaste en diciembre con lo que facturaste.</li>
        <li>Registra los pagos que ya entraron al banco y siguen abiertos en tu contabilidad.</li>
        <li>Pregúntale a tu contador qué fecha límite aplica en tu país para emitir y corregir facturas de este año.</li>
      </ul>

      <h2>3. Nómina: confirma, no supongas</h2>
      <ul>
        <li>Revisa que cada liquidación del mes figure como pagada, no solo como calculada.</li>
        <li>Confirma con tu contador los pagos de fin de año que correspondan en tu país.</li>
        <li>Deja escritas las vacaciones de cada persona y quién cubre qué.</li>
      </ul>

      <h2>4. WhatsApp: que nadie empiece enero esperando respuesta</h2>
      <ul>
        <li>Responde los chats abiertos, aunque sea para decir cuándo tendrás la respuesta.</li>
        <li>Publica tu horario de fiestas en el perfil y en el mensaje de ausencia.</li>
        <li>Escribe las cinco preguntas que más se repitieron este año, con su respuesta. Te servirán todo enero.</li>
      </ul>

      <h2>5. Web: horarios, precios y formularios</h2>
      <ul>
        <li>Actualiza el horario de fiestas y los precios que cambian en enero.</li>
        <li>Quita las promociones vencidas.</li>
        <li>Envía una prueba por tu propio formulario de contacto y comprueba que te llega.</li>
        <li>Haz una copia de seguridad antes de irte.</li>
      </ul>

      <h2>6. Anuncios: decide qué sigue encendido</h2>
      <ul>
        <li>Mira qué campañas gastaron en diciembre sin traer clientes.</li>
        <li>Si vas a cerrar unos días, decide si los anuncios paran o quién atenderá los mensajes que traigan.</li>
        <li>Revisa que la tarjeta de pago no venza en enero.</li>
      </ul>

      <h2>Qué puedes delegar y qué no</h2>
      <p>
        Buena parte de esta lista es trabajo repetitivo, y ahí ayuda un{" "}
        <Link href="/equipo-agentes-ia-pymes">equipo de agentes de IA</Link>. En Strappy, el agente{" "}
        <Link href="/facturacion-cobranza-nomina-alegra-ia">Financiero</Link> ordena en Alegra quién te debe y redacta los recordatorios. El de{" "}
        <Link href="/agente-ia-whatsapp-atencion-citas-pedidos">Comunicaciones</Link> contesta tu WhatsApp. El de Desarrollo actualiza tu
        WordPress y el de <Link href="/gestion-anuncios-ia">Marketing</Link> señala las campañas que gastan sin traer clientes.
      </p>
      <p>
        Lo que no se delega es decidir. Emitir una factura, registrar un pago o pausar una campaña espera tu visto bueno.
      </p>
      <p>
        <Link href="/registro">Empieza con Strappy</Link> y llega a enero con la lista tachada.
      </p>

      <PreguntasFrecuentes faq={FAQ} />
      <EsquemaPagina ruta={ARTICULO.ruta} nombre="Checklist de cierre de año" padre={{ ruta: "/blog", nombre: "Blog" }} />

      <JsonLd
        datos={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: ARTICULO.titulo,
          description: ARTICULO.resumen,
          datePublished: ARTICULO.fecha,
          dateModified: ARTICULO.fecha,
          inLanguage: "es",
          image: `${SITIO}/opengraph-image.png`,
          mainEntityOfPage: `${SITIO}${ARTICULO.ruta}`,
          author: { "@type": "Organization", "@id": `${SITIO}/#organizacion`, name: "Strappy", url: SITIO },
          publisher: { "@type": "Organization", "@id": `${SITIO}/#organizacion`, name: "Strappy", url: SITIO, logo: `${SITIO}/iconos/icono-512.png` },
        }}
      />
    </>
  );
}
