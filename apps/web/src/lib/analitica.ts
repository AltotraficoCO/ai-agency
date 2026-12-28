import { retirarClarity } from "./clarity";
import { visitaMedible } from "./visitas";

/** El flujo web «Strappy web» de Google Analytics. Es público: viaja en la página. */
export const ID_ANALITICA = "G-MTCCNZH6HV";

// Cambia de nombre cuando el aviso pide permiso para algo más: un «sí» anterior
// a Clarity solo valía para Google Analytics.
const CLAVE = "strappy_medicion";
const CAMBIO = "strappy:analitica";

export type Eleccion = "si" | "no";

/** Lo que decidió el visitante, o `null` si aún no ha elegido. */
export function leerEleccion(): Eleccion | null {
  try {
    const valor = localStorage.getItem(CLAVE);
    return valor === "si" || valor === "no" ? valor : null;
  } catch {
    // Sin almacenamiento no se puede recordar el permiso: se trata como un no.
    return "no";
  }
}

/** Guarda la elección; con `null` se olvida y el aviso vuelve a salir. */
export function guardarEleccion(eleccion: Eleccion | null) {
  try {
    if (eleccion) localStorage.setItem(CLAVE, eleccion);
    else localStorage.removeItem(CLAVE);
  } catch {
    // Ver `leerEleccion`.
  }
  if (eleccion !== "si") retirar();
  window.dispatchEvent(new Event(CAMBIO));
}

export function alCambiarEleccion(avisar: () => void) {
  window.addEventListener(CAMBIO, avisar);
  window.addEventListener("storage", avisar);
  return () => {
    window.removeEventListener(CAMBIO, avisar);
    window.removeEventListener("storage", avisar);
  };
}

/**
 * De dónde llegó la visita. Desde fuera se conserva; desde el propio sitio se
 * limpia igual que la página, para que no se cuele una ruta de la aplicación.
 */
export function referenciaMedible(referencia: string, origen: string): string {
  if (!referencia.startsWith(`${origen}/`)) return referencia;
  return visitaMedible(referencia) ?? "";
}

type VentanaConGtag = Window & { dataLayer?: unknown[]; [desactivar: `ga-disable-${string}`]: boolean };

const ventana = () => window as unknown as VentanaConGtag;

// gtag.js solo entiende el objeto `arguments`: un array normal lo ignora.
const gtag: (...orden: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  (ventana().dataLayer ??= []).push(arguments);
};

let cargada = false;
let anterior: string | null = null;

/** Registra la página actual. Solo se llama con el permiso del visitante. */
export function registrarVista(pagina: string) {
  const v = ventana();
  v[`ga-disable-${ID_ANALITICA}`] = false;
  if (!cargada) {
    cargada = true;
    gtag("consent", "default", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    // Va antes de `js` y como `set`: la etiqueta de Google se configura sola al
    // cargar e ignora lo que diga `config`. Sin esto mandaría la dirección
    // completa, con sus parámetros, y contaría dos veces la primera página.
    gtag("set", {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: pagina,
      page_title: document.title,
      page_referrer: referenciaMedible(document.referrer, location.origin),
    });
    gtag("js", new Date());
    gtag("config", ID_ANALITICA);
    const guion = document.createElement("script");
    guion.async = true;
    guion.src = `https://www.googletagmanager.com/gtag/js?id=${ID_ANALITICA}`;
    document.head.append(guion);
  }
  const vista = {
    page_location: pagina,
    page_title: document.title,
    page_referrer: anterior ?? referenciaMedible(document.referrer, location.origin),
  };
  gtag("set", vista);
  gtag("event", "page_view", vista);
  anterior = pagina;
}

/** Deja de enviar datos, por ejemplo al pasar de la portada a la aplicación. */
export function pausar() {
  ventana()[`ga-disable-${ID_ANALITICA}`] = true;
}

/** Para la medición y borra sus cookies del navegador. */
function retirar() {
  pausar();
  const dominio = location.hostname.split(".").slice(-2).join(".");
  for (const galleta of document.cookie.split("; ")) {
    const nombre = galleta.split("=")[0] ?? "";
    if (nombre !== "_ga" && !nombre.startsWith("_ga_")) continue;
    document.cookie = `${nombre}=; Max-Age=0; path=/`;
    document.cookie = `${nombre}=; Max-Age=0; path=/; domain=.${dominio}`;
  }
  retirarClarity(dominio);
}
