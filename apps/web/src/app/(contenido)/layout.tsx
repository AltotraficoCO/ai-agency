import Link from "next/link";
import { Strap } from "@strappy/ui";

/**
 * Páginas de contenido públicas (guías y comparativas): sin sesión y con la
 * misma cabecera sencilla que las legales, pero con un camino claro al registro.
 */
export default function LayoutContenido({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-full overflow-y-auto bg-page px-4 py-10 text-fg">
      <div className="mx-auto w-full max-w-3xl">
        <header className="mb-10 flex items-center gap-3">
          <Strap pose="saludando" size={44} />
          <Link href="/" className="text-lg font-semibold tracking-tight">
            Strappy
          </Link>
          <nav className="ml-auto flex gap-4 text-sm text-fg-muted">
            <Link href="/equipo-agentes-ia-pymes" className="hover:text-fg">
              El equipo
            </Link>
            <Link href="/gestion-anuncios-ia" className="hover:text-fg">
              Anuncios con IA
            </Link>
            <Link href="/entrar" className="hover:text-fg">
              Entrar
            </Link>
          </nav>
        </header>
        <article className="legal">{children}</article>
        <footer className="mt-16 flex gap-4 border-t border-border pt-6 text-sm text-fg-muted">
          <Link href="/policy">Privacidad</Link>
          <Link href="/terms">Términos</Link>
        </footer>
      </div>
    </div>
  );
}
