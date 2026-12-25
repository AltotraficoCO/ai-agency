import Link from "next/link";
import { Strap } from "@strappy/ui";
import { PAGINAS_CONTENIDO } from "@/lib/sitio-publico";

/**
 * Páginas de contenido públicas (guías y comparativas): sin sesión y con la
 * misma cabecera sencilla que las legales, pero con un camino claro al registro.
 */
export default function LayoutContenido({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full overflow-y-auto bg-page px-4 py-10 text-fg">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-10 flex flex-wrap items-center gap-x-3 gap-y-4">
          <Strap pose="saludando" size={44} />
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Strappy
          </Link>
          <nav aria-label="Principal" className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-fg-muted sm:ml-auto">
            {PAGINAS_CONTENIDO.map((p) => (
              <Link key={p.ruta} href={p.ruta} className="hover:text-fg">
                {p.enlace}
              </Link>
            ))}
            <Link href="/entrar" className="hover:text-fg">
              Entrar
            </Link>
          </nav>
        </header>
        <article className="legal">{children}</article>
        <footer className="mt-16 flex flex-wrap gap-4 border-t border-border pt-6 text-sm text-fg-muted">
          <Link href="/policy">Privacidad</Link>
          <Link href="/terms">Términos</Link>
          <a href="mailto:atencion@altotrafico.co">atencion@altotrafico.co</a>
        </footer>
      </div>
    </div>
  );
}
