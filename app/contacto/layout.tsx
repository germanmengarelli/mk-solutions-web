import type { Metadata } from "next";

// La página es un client component, por eso los metadatos van acá.
export const metadata: Metadata = {
  title: "Contacto y cotizaciones",
  description:
    "Pedí tu cotización de equipamiento FTTH, redes e informática para empresas. Contanos qué necesitás y te respondemos con opciones claras.",
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
