"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@strappy/ui";
import { alCambiarEleccion, guardarEleccion, leerEleccion, pausar, registrarVista } from "@/lib/analitica";
import { grabable, grabar, pararGrabacion } from "@/lib/clarity";
import { SITIO } from "@/lib/sitio-publico";
import { visitaMedible } from "@/lib/visitas";

/** En el servidor no se sabe qué eligió: el aviso solo sale ya en el navegador. */
const useEleccion = () => useSyncExternalStore(alCambiarEleccion, leerEleccion, () => "pendiente" as const);

/**
 * Google Analytics y Microsoft Clarity en las páginas públicas, solo con
 * permiso. Hasta que el visitante acepta no se carga nada de ninguno de los
 * dos; la aplicación no se mide ni se graba nunca.
 */
export function Analitica() {
  const ruta = usePathname();
  const eleccion = useEleccion();
  const publica = visitaMedible(`${SITIO}${ruta}`) !== null;

  useEffect(() => {
    const pagina = eleccion === "si" ? visitaMedible(location.href) : null;
    if (!pagina) {
      pausar();
      return;
    }
    // El título de la página nueva se escribe después de cambiar la ruta.
    const espera = setTimeout(() => registrarVista(pagina), 300);
    return () => clearTimeout(espera);
  }, [ruta, eleccion]);

  useEffect(() => {
    if (eleccion === "si" && grabable(location.href)) grabar();
    else pararGrabacion();
  }, [ruta, eleccion]);

  if (!publica || eleccion !== null) return null;
  return (
    <section
      aria-label="Aviso de cookies"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-xl rounded-lg border-2 border-border bg-raised p-4 text-sm text-fg shadow-e3"
    >
      <p>
        Con tu permiso usamos cookies de Google Analytics y Microsoft Clarity para saber cuánta gente visita el sitio y
        cómo lo recorre. Sin él, nada cambia para ti.{" "}
        <Link href="/policy" className="underline underline-offset-4">
          Más información
        </Link>
      </p>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" size="sm" className="flex-1" onClick={() => guardarEleccion("no")}>
          Rechazar
        </Button>
        <Button variant="secondary" size="sm" className="flex-1" onClick={() => guardarEleccion("si")}>
          Aceptar
        </Button>
      </div>
    </section>
  );
}

/** Para cambiar de opinión: olvida la elección y vuelve a mostrar el aviso. */
export function CambiarCookies() {
  return (
    <Button variant="secondary" size="sm" onClick={() => guardarEleccion(null)}>
      Cambiar mi elección de cookies
    </Button>
  );
}
