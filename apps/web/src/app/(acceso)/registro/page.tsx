import { FormularioRegistro } from "@/components/formularios-acceso";

export const metadata = {
  title: "Crear cuenta",
  description: "Crea tu cuenta de Strappy y contrata a tu primer agente de IA para WhatsApp, anuncios, web o contabilidad.",
  alternates: { canonical: "/registro" },
};

export default function Pagina() {
  return <FormularioRegistro />;
}
