import type { MetadataRoute } from "next";

/** Lo que usa el teléfono al añadir Strappy a la pantalla de inicio. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Strappy",
    short_name: "Strappy",
    description: "Tu equipo de agentes de IA: WhatsApp, anuncios, web y cuentas.",
    lang: "es",
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#0D0D0D",
    theme_color: "#0D0D0D",
    icons: [
      { src: "/iconos/icono-192.png", sizes: "192x192", type: "image/png" },
      { src: "/iconos/icono-512.png", sizes: "512x512", type: "image/png" },
      { src: "/iconos/icono-adaptable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
