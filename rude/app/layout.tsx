import type { Metadata } from "next";
import { Antonio, Inter, Cormorant } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const antonio = Antonio({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-antonio",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["italic", "normal"],
  variable: "--font-cormorant",
  display: "swap",
});

const siteUrl = "https://www.rude-restaurante.pt";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rude — Restaurante Espanhol em Viseu",
    template: "%s · Rude",
  },
  description:
    "Rude é um restaurante espanhol contemporâneo em Viseu. Cozinha de brasa, produto ibérico e uma sala íntima inspirada em Madrid e Barcelona. Reserve a sua mesa.",
  keywords: [
    "restaurante espanhol Viseu",
    "restaurante Viseu",
    "tapas Viseu",
    "Rude restaurante",
    "reservar mesa Viseu",
    "cozinha ibérica Viseu",
  ],
  authors: [{ name: "Rude" }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "Rude — Restaurante Espanhol em Viseu",
    description:
      "Cozinha espanhola de brasa, produto ibérico e uma sala íntima no coração de Viseu.",
    url: siteUrl,
    siteName: "Rude",
    locale: "pt_PT",
    type: "website",
    images: [
      {
        url: "https://picsum.photos/seed/rude-og/1200/630",
        width: 1200,
        height: 630,
        alt: "Rude — Restaurante Espanhol em Viseu",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rude — Restaurante Espanhol em Viseu",
    description: "Cozinha espanhola de brasa no coração de Viseu.",
    images: ["https://picsum.photos/seed/rude-og/1200/630"],
  },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Rude",
  servesCuisine: ["Spanish", "Mediterranean"],
  priceRange: "€€€",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Direita 24",
    addressLocality: "Viseu",
    postalCode: "3500-141",
    addressCountry: "PT",
  },
  telephone: "+351232419822",
  url: "https://www.rude-restaurante.pt",
  image: "https://picsum.photos/seed/rude-og/1200/630",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "12:30",
      closes: "23:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Sunday"],
      opens: "12:30",
      closes: "15:30",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${antonio.variable} ${inter.variable} ${cormorant.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
