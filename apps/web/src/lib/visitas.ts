import { PAGINAS_CONTENIDO } from "./sitio-publico";

const MEDIBLES = ["/entrar", "/registro", "/policy", "/terms", ...PAGINAS_CONTENIDO.map((p) => p.ruta)];

/**
 * La dirección que se puede registrar como visita, o `null` si no se mide.
 *
 * Solo cuentan las páginas públicas, y de los parámetros solo se conservan los
 * `utm_`: en el resto pueden viajar tokens o rutas internas de una cuenta.
 */
export function visitaMedible(direccion: string): string | null {
  const url = new URL(direccion);
  const { pathname: ruta } = url;
  if (ruta !== "/" && !MEDIBLES.some((p) => ruta === p || ruta.startsWith(`${p}/`))) return null;
  for (const clave of [...url.searchParams.keys()]) {
    if (!clave.startsWith("utm_")) url.searchParams.delete(clave);
  }
  url.hash = "";
  return url.toString();
}
