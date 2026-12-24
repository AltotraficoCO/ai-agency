import { FormularioEntrar } from "@/components/formularios-acceso";

export const metadata = {
  title: "Entrar",
  description: "Entra en tu cuenta de Strappy para ver a tus agentes, sus conversaciones y lo que espera tu visto bueno.",
  // La puerta manda aquí con `?siguiente=…`: todas esas direcciones son esta página.
  alternates: { canonical: "/entrar" },
};

export default function Pagina() {
  return <FormularioEntrar />;
}
