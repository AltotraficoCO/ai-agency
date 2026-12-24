import type { MetadataRoute } from "next";
import { todosLosArticulos } from "@/lib/blog";
import { PAGINAS_CONTENIDO, SITIO } from "@/lib/sitio-publico";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITIO, priority: 1 },
    ...PAGINAS_CONTENIDO.map((p) => ({ url: `${SITIO}${p.ruta}`, lastModified: p.actualizada, priority: 0.8 })),
    ...todosLosArticulos().map((a) => ({ url: `${SITIO}${a.ruta}`, lastModified: a.fecha, priority: 0.6 })),
    { url: `${SITIO}/policy`, priority: 0.2 },
    { url: `${SITIO}/terms`, priority: 0.2 },
  ];
}
