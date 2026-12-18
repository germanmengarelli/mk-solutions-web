import { Hero, Highlight } from "@/components/sections/hero";
import { VerticalCards } from "@/components/sections/vertical-cards";
import { CTABand } from "@/components/sections/cta-band";
import { TrustStrip } from "@/components/sections/trust-strip";
import { About } from "@/components/sections/about";
import { Brands } from "@/components/sections/brands";

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow="MK Solutions • B2B"
        title={
          <>
            Infraestructura <Highlight>y tecnología</Highlight> para que tu
            operación <Highlight>no se detenga.</Highlight>
          </>
        }
        subtitle="Proveemos equipamiento FTTH y tecnología informática con criterio técnico, respuesta ágil y foco en continuidad. Cotizá rápido, elegí bien, entregá a tiempo."
        primaryCtaLabel="Cotizar ahora"
        primaryCtaHref="/contacto"
        secondaryCtaLabel="Ver verticales"
        secondaryCtaHref="#verticales"
      />
      <TrustStrip />
      <Brands />
      <div id="verticales">
        <VerticalCards />
      </div>
      <About />
      <CTABand />
    </>
  );
}
