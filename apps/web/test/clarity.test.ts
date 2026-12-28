/** Clarity graba la pantalla: solo puede hacerlo en las páginas públicas sin formularios. */
import { describe, expect, it } from "vitest";
import { grabable, procedenciaGrabable } from "@/lib/clarity";

const S = "https://www.strappy.io";

describe("grabable", () => {
  it("graba la portada, el contenido y las campañas", () => {
    for (const ruta of ["/", "/blog", "/blog/un-articulo", "/policy", "/?utm_source=ig&fbclid=abc"]) {
      expect(grabable(S + ruta), ruta).toBe(true);
    }
  });
  it("no graba la aplicación, los formularios ni parámetros desconocidos", () => {
    for (const ruta of ["/app/chat/1", "/entrar", "/registro", "/blogger", "/?token=abc"]) {
      expect(grabable(S + ruta), ruta).toBe(false);
    }
  });
});

describe("procedenciaGrabable", () => {
  it("rechaza solo la que revela una ruta de la aplicación", () => {
    expect(procedenciaGrabable("", S)).toBe(true);
    expect(procedenciaGrabable("https://www.google.com/", S)).toBe(true);
    expect(procedenciaGrabable(`${S}/blog`, S)).toBe(true);
    expect(procedenciaGrabable(`${S}/app/chat/1`, S)).toBe(false);
  });
});
