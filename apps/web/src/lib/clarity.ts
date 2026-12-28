import { PAGINAS_CONTENIDO } from "./sitio-publico";

/** El proyecto «Strappy» de Microsoft Clarity. Es público: viaja en la página. */
export const ID_CLARITY = "1004qpbsc3n";

/** Los identificadores de clic que añaden las plataformas de anuncios y redes. */
const DE_CAMPANA = new Set(["fbclid", "gclid", "gbraid", "wbraid", "msclkid", "ttclid", "li_fat_id"]);

/**
 * Si Clarity puede grabar esta dirección.
 *
 * Es más estricto que `visitaMedible`: Clarity graba la pantalla y manda la
 * dirección completa, sin dejar limpiarla. Por eso quedan fuera los formularios
 * de entrada y registro, y cualquier dirección con un parámetro desconocido.
 */
export function grabable(direccion: string): boolean {
  const { pathname: ruta, searchParams } = new URL(direccion);
  const publica =
    ruta === "/" ||
    ruta === "/policy" ||
    ruta === "/terms" ||
    PAGINAS_CONTENIDO.some((p) => ruta === p.ruta || ruta.startsWith(`${p.ruta}/`));
  return publica && [...searchParams.keys()].every((clave) => clave.startsWith("utm_") || DE_CAMPANA.has(clave));
}

/** Clarity también manda la procedencia completa: la de la aplicación no puede salir. */
export function procedenciaGrabable(referencia: string, origen: string): boolean {
  return !referencia.startsWith(`${origen}/`) || grabable(referencia);
}

interface Clarity {
  (...orden: unknown[]): void;
  q?: unknown[];
  /** La versión; solo existe mientras Clarity está grabando. */
  v?: string;
}

const ventana = () => window as unknown as { clarity?: Clarity };

let estado: "sin cargar" | "grabando" | "parada" | "descartada" = "sin cargar";
let arrancada = false;

/** Empieza a grabar, o sigue si estaba parada. Solo con el permiso del visitante. */
export function grabar() {
  const v = ventana();
  if (estado === "parada") {
    estado = "grabando";
    v.clarity?.("start");
    return;
  }
  if (estado !== "sin cargar" || !procedenciaGrabable(document.referrer, location.origin)) return;
  estado = "grabando";
  vigilarNavegacion();
  // Clarity vacía esta cola al cargar. Espera el objeto `arguments`.
  const cola: Clarity = function () {
    // eslint-disable-next-line prefer-rest-params
    (cola.q ??= []).push(arguments);
  };
  v.clarity = cola;
  v.clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  v.clarity("metadata", () => (arrancada = true), false);
  const guion = document.createElement("script");
  guion.async = true;
  guion.src = `https://www.clarity.ms/tag/${ID_CLARITY}`;
  document.head.append(guion);
}

/** Deja de grabar, por ejemplo al pasar de la portada a la aplicación. */
export function pararGrabacion() {
  if (estado !== "grabando") return;
  const v = ventana();
  if (arrancada) {
    estado = "parada";
    v.clarity?.("stop");
    return;
  }
  // Aún se está descargando y no hay forma de cancelarla. Con una versión ya
  // puesta, Clarity cree que hay otra copia en marcha y no arranca.
  estado = "descartada";
  v.clarity = Object.assign(() => {}, { v: "descartada" });
}

/** Para la grabación y borra lo que Clarity dejó en el navegador. */
export function retirarClarity(dominio: string) {
  pararGrabacion();
  for (const nombre of ["_clck", "_clsk"]) {
    document.cookie = `${nombre}=; Max-Age=0; path=/`;
    document.cookie = `${nombre}=; Max-Age=0; path=/; domain=.${dominio}`;
  }
  try {
    sessionStorage.removeItem("_cltk");
  } catch {
    // Sin almacenamiento no hay nada que borrar.
  }
}

/**
 * Para la grabación ANTES de que cambie la dirección. Si Clarity ve el cambio
 * estando en marcha, se reinicia sola y graba la página nueva, sea cual sea.
 */
function vigilarNavegacion() {
  const revisar = (destino: string) => {
    if (!grabable(destino)) pararGrabacion();
  };
  for (const metodo of ["pushState", "replaceState"] as const) {
    const original = history[metodo];
    history[metodo] = function (this: History, ...datos: Parameters<History["pushState"]>) {
      if (datos[2] != null) revisar(new URL(datos[2], location.href).href);
      return original.apply(this, datos);
    };
  }
  window.addEventListener("popstate", () => revisar(location.href), true);
}
