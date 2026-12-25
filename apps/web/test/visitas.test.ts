/** Qué visitas se registran: solo páginas públicas y sin parámetros sensibles. */
import { describe, expect, it } from "vitest";
import { visitaMedible } from "@/lib/visitas";

const S = "https://www.strappy.io";

describe("visitaMedible", () => {
  it("mide la portada y las páginas de contenido, con sus utm", () => {
    expect(visitaMedible(`${S}/`)).toBe(`${S}/`);
    expect(visitaMedible(`${S}/blog/checklist-cierre-de-ano-pymes?utm_source=ig&fbclid=x`)).toBe(
      `${S}/blog/checklist-cierre-de-ano-pymes?utm_source=ig`,
    );
  });
  it("no mide la aplicación ni las rutas con tokens", () => {
    for (const ruta of ["/app", "/admin", "/actualizar-clave?code=abc", "/auth/confirmar?token=x", "/blogs"]) {
      expect(visitaMedible(`${S}${ruta}`)).toBeNull();
    }
  });
  it("quita la ruta de retorno y el fragmento de /entrar", () => {
    expect(visitaMedible(`${S}/entrar?siguiente=/app/chat/1#access_token=x`)).toBe(`${S}/entrar`);
  });
});
