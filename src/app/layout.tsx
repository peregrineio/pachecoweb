import type { Metadata } from "next";
import Script from "next/script";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { MetaPixel } from "@/components/analytics/meta-pixel";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Personal Injury Attorneys Houston TX | Pacheco Couceiro Law Firm",
  description:
    "Houston personal injury lawyers fighting for maximum compensation. Car accidents, truck accidents, wrongful death. No win, no fee. Se habla español. Call 24/7.",
  keywords: [
    "personal injury lawyer houston",
    "car accident attorney houston",
    "truck accident lawyer houston tx",
    "wrongful death attorney houston",
    "abogado de accidentes houston",
  ],
  openGraph: {
    title: "Personal Injury Attorneys Houston TX | Pacheco Couceiro Law Firm",
    description:
      "Houston personal injury lawyers fighting for maximum compensation. No win, no fee. Se habla español.",
    url: "https://pcinjury.com",
    siteName: "Pacheco Couceiro Law Firm",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Personal Injury Attorneys Houston TX | Pacheco Couceiro",
    description:
      "Houston personal injury lawyers. No win, no fee. Se habla español.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD Organization Schema
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "LegalService",
  name: "Pacheco Couceiro Law Firm",
  description:
    "Houston personal injury attorneys fighting for maximum compensation. Car accidents, truck accidents, wrongful death. No win, no fee.",
  url: "https://pcinjury.com",
  logo: "https://pcinjury.com/logo.png",
  telephone: "+17135551818",
  email: "houston@pcinjury.com",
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
  sameAs: [
    "https://facebook.com/pachecouceiro",
    "https://instagram.com/pachecouceiro",
    "https://linkedin.com/company/pachecouceiro",
  ],
  areaServed: [
    {
      "@type": "City",
      name: "Houston",
    },
    {
      "@type": "State",
      name: "Texas",
    },
  ],
  knowsLanguage: ["English", "Spanish", "French", "Italian"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        {/* JSON-LD Organization Schema */}
        <Script
          id="organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </head>
      <body className="min-h-full flex flex-col font-body bg-navy text-white">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />

        {/* Analytics Components - Auto-enable when env vars are set */}
        <GoogleAnalytics />
        <MetaPixel />

        {/* Google Tag Manager - Uncomment when ready
        <Script id="gtm" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','GTM-PLACEHOLDER');
          `}
        </Script>
        */}
      </body>
    </html>
  );
}
