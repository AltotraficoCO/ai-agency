import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import { articulosDeArchivos } from "@/lib/blog";

describe("artículos del blog que llegan como archivo", () => {
  it("lee cada JSON de la carpeta y nada más", () => {
    const carpeta = mkdtempSync(join(tmpdir(), "blog-"));
    writeFileSync(join(carpeta, "mi-articulo.json"), JSON.stringify({ title: "Mi artículo", description: "Resumen", date: "2027-01-05", html: "<p>Hola</p>" }));
    writeFileSync(join(carpeta, ".gitkeep"), "");
    expect(articulosDeArchivos(carpeta)).toEqual([
      { slug: "mi-articulo", ruta: "/blog/mi-articulo", titulo: "Mi artículo", resumen: "Resumen", fecha: "2027-01-05", html: "<p>Hola</p>" },
    ]);
    expect(articulosDeArchivos(join(carpeta, "no-existe"))).toEqual([]);
  });
});
