"use client";

import { Analytics } from "@vercel/analytics/next";
import { visitaMedible } from "@/lib/visitas";

/** Mide visitas a las páginas públicas, sin cookies. La aplicación no se mide. */
export function Visitas() {
  return (
    <Analytics
      beforeSend={(evento) => {
        const url = visitaMedible(evento.url);
        return url ? { ...evento, url } : null;
      }}
    />
  );
}
