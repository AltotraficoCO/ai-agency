import Link from "next/link";
import { Strap } from "@strappy/ui";

export const metadata = { title: "Página no encontrada" };

export default function NoEncontrada() {
  return (
    <main className="grid min-h-dvh place-items-center bg-page px-4 text-fg">
      <div className="flex max-w-md flex-col items-center gap-3 text-center">
        <Strap pose="saludando" size={88} />
        <h1 className="text-2xl font-semibold tracking-tight">Esta página no existe</h1>
        <p className="text-fg-secondary">Puede que la dirección haya cambiado o que tenga un error.</p>
        <nav aria-label="Seguir" className="mt-2 flex flex-wrap justify-center gap-4 font-semibold underline underline-offset-4">
          <Link href="/">Ir al inicio</Link>
          <Link href="/blog">Leer el blog</Link>
        </nav>
      </div>
    </main>
  );
}
