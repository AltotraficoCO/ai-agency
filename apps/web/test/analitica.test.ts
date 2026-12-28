/** La procedencia que se manda a Google Analytics no revela rutas de la aplicación. */
import { describe, expect, it } from "vitest";
import { referenciaMedible } from "@/lib/analitica";

const S = "https://www.strappy.io";

describe("referenciaMedible", () => {
  it("conserva la procedencia externa", () => {
    expect(referenciaMedible("https://www.google.com/", S)).toBe("https://www.google.com/");
    expect(referenciaMedible("", S)).toBe("");
  });
  it("limpia la que viene del propio sitio", () => {
    expect(referenciaMedible(`${S}/app/chat/1`, S)).toBe("");
    expect(referenciaMedible(`${S}/entrar?siguiente=/app/chat/1`, S)).toBe(`${S}/entrar`);
  });
});
