import type { MetadataRoute } from "next";
import { SITIO } from "@/lib/sitio-publico";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/auth/"] },
    sitemap: `${SITIO}/sitemap.xml`,
  };
}
