import type { Metadata, Viewport } from "next";
import { Fredoka, JetBrains_Mono, Nunito } from "next/font/google";
import { ThemeProvider, Toaster, TooltipProvider } from "@strappy/ui";
import "@strappy/ui/styles.css";
import "./globals.css";
import { Analitica } from "@/components/medicion/analitica";
import { Visitas } from "@/components/medicion/visitas";
import { SITIO } from "@/lib/sitio-publico";

// Plastilina: Nunito para leer y trabajar, Fredoka para los títulos. Las dos
// son redondas como los personajes, sin llegar a ser de juguete.
const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  // Solo sale en detalles pequeños: que no compita con el texto al cargar.
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITIO),
  title: {
    default: "Strappy · Agentes de IA para pymes",
    template: "%s · Strappy",
  },
  description:
    "Agentes de IA que contestan tu WhatsApp, vigilan tus anuncios, cuidan tu web y llevan tus cuentas. Tú das el visto bueno.",
  applicationName: "Strappy",
  // La propiedad de Search Console: quitarla pierde la verificación.
  verification: { google: "cEuyMRWdKsZGM4ardMsCJiwfg6vsjAGJjQ1hQGw7iYE" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0D0D0D" },
    { media: "(prefers-color-scheme: light)", color: "#FAFAFA" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // Sin clase `.light`: el tema oscuro de plastilina es la base y next-themes añade el de día.
    <html
      lang="es"
      suppressHydrationWarning
      className={`${nunito.variable} ${fredoka.variable} ${jetbrainsMono.variable} h-full overflow-hidden`}
    >
      {/* El shell gestiona su propio desplazamiento: si el documento también
          desplaza, aparecen dos barras y el contenido se corta al final. */}
      <body className="flex h-full flex-col overflow-hidden">
        <ThemeProvider>
          <TooltipProvider delayDuration={200}>
            {children}
            <Toaster />
            <Analitica />
          </TooltipProvider>
        </ThemeProvider>
        <Visitas />
      </body>
    </html>
  );
}
