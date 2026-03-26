import { Metadata } from "next";
import Script from "next/script";
import { HoustonPageContent } from "./houston-content";
import { FIRM } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Personal Injury Lawyer Houston TX | Pacheco Couceiro Law Firm",
  description:
    "Houston personal injury attorneys serving Harris County. Car accidents, truck accidents, wrongful death. No win, no fee. Se habla español. Call 24/7.",
  openGraph: {
    title: "Personal Injury Lawyer Houston TX | Pacheco Couceiro Law Firm",
    description:
      "Houston personal injury attorneys. No win, no fee. Se habla español.",
    url: "https://pcinjury.com/houston",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Pacheco Couceiro Law Firm - Houston",
  description:
    "Personal injury attorneys serving Houston and Harris County. Car accidents, truck accidents, wrongful death, and more.",
  url: "https://pcinjury.com/houston",
  telephone: FIRM.phone,
  email: FIRM.email,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Houston",
    addressRegion: "TX",
    addressCountry: "US",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: "29.7604",
    longitude: "-95.3698",
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
      "Sunday",
    ],
    opens: "00:00",
    closes: "23:59",
  },
  priceRange: "Free Consultation",
  areaServed: [
    {
      "@type": "City",
      name: "Houston",
    },
    {
      "@type": "AdministrativeArea",
      name: "Harris County",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Personal Injury Legal Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Car Accident Representation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Truck Accident Representation",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Wrongful Death Representation",
        },
      },
    ],
  },
};

export default function HoustonPage() {
  return (
    <>
      <Script
        id="json-ld-houston"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HoustonPageContent />
    </>
  );
}
