import { describe, expect, it } from "vitest";
import { conSeo, faqJsonLd, seoDe } from "@/lib/atos-seo";

describe("SEO de AT OS (atos/seo.json)", () => {
  it("sin entrada para la ruta la metadata queda exactamente igual", () => {
    const base = { title: "Strappy" };
    expect(conSeo("/ruta-que-no-existe", base)).toBe(base);
    expect(seoDe("/ruta-que-no-existe")).toEqual({});
  });
  it("sin preguntas no hay schema FAQPage", () => {
    expect(faqJsonLd("/ruta-que-no-existe")).toBeNull();
  });
});
