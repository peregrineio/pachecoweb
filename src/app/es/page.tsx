import { Metadata } from "next";
import { SpanishHomepageContent } from "./spanish-homepage-content";

export const metadata: Metadata = {
  title: "Abogados de Lesiones Personales Houston TX | Consulta Gratis | Pacheco Couceiro",
  description:
    "Abogados de lesiones personales en Houston, Texas. Accidentes de auto, accidentes de camión, muerte por negligencia. Sin ganar, no cobramos. Llame 24/7.",
  openGraph: {
    title: "Abogados de Lesiones Personales Houston TX | Consulta Gratis",
    description:
      "Abogados de lesiones personales en Houston. Sin ganar, no cobramos. Hablamos español.",
    url: "https://pcinjury.com/es",
    locale: "es_US",
  },
  alternates: {
    languages: {
      en: "https://pcinjury.com",
      es: "https://pcinjury.com/es",
    },
  },
};

export default function SpanishHomepage() {
  return <SpanishHomepageContent />;
}
