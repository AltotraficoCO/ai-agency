/**
 * Los artículos del blog que llegan como archivo: `src/content/blog/<slug>.json`
 * (título, descripción, fecha y HTML). Así los deja AT OS, con un PR por cada uno.
 *
 * Solo para el servidor: lee el disco. Los escritos como página siguen en
 * `ARTICULOS` (sitio-publico.ts), que también importan el proxy y la portada.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { ARTICULOS, type Articulo } from "@/lib/sitio-publico";

export interface ArticuloDeArchivo extends Articulo {
  readonly slug: string;
  readonly html: string;
}

const CARPETA = join(process.cwd(), "src", "content", "blog");

export function articulosDeArchivos(carpeta: string = CARPETA): ArticuloDeArchivo[] {
  if (!existsSync(/*turbopackIgnore: true*/ carpeta)) return [];
  return readdirSync(/*turbopackIgnore: true*/ carpeta)
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const a = JSON.parse(readFileSync(join(/*turbopackIgnore: true*/ carpeta, f), "utf8")) as {
        title: string;
        description: string;
        date: string;
        html: string;
      };
      const slug = f.replace(/\.json$/, "");
      return { slug, ruta: `/blog/${slug}`, titulo: a.title, resumen: a.description, fecha: a.date, html: a.html };
    });
}

/** Todos, del más nuevo al más viejo; si repiten ruta, gana el escrito como página. */
export function todosLosArticulos(): Articulo[] {
  const deArchivo = articulosDeArchivos().filter((a) => !ARTICULOS.some((e) => e.ruta === a.ruta));
  return [...ARTICULOS, ...deArchivo].sort((a, b) => b.fecha.localeCompare(a.fecha));
}
