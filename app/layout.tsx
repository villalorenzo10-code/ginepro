import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";
import { site } from "@/data/site";

const serif = Cormorant_Garamond({
  subsets: ["latin"], weight: ["300", "400", "500", "600"], style: ["normal", "italic"],
  variable: "--font-cormorant", display: "swap",
});
const sans = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title: { default: "Ginepro — Ristorante a Trastevere, Roma", template: "%s | Ginepro" },
  description: site.description,
  openGraph: {
    type: "website", locale: "it_IT", url, siteName: "Ginepro",
    title: "Ginepro — Il gusto autentico di Roma",
    description: site.description,
    images: [{ url: "/images/hero.jpg", width: 1600, height: 900, alt: "Ginepro, Trastevere" }],
  },
  twitter: { card: "summary_large_image", title: "Ginepro — Trastevere, Roma", description: site.description },
};

export const viewport: Viewport = { themeColor: "#10110F" };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: site.name,
  url,
  description: site.description,
  servesCuisine: ["Italiana", "Romana", "Pesce", "Pizza"],
  hasMap: site.mapsUrl,
  image: `${url}/images/hero.jpg`,
  ...(site.phone ? { telephone: site.phone } : {}),
  ...(site.email ? { email: site.email } : {}),
  ...(site.address
    ? { address: { "@type": "PostalAddress", streetAddress: site.address, addressLocality: "Roma", addressCountry: "IT" } }
    : {}),
  sameAs: [site.instagram, site.facebook].filter(Boolean),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="it" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <body className="bg-nero" suppressHydrationWarning>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:bg-oro focus:px-4 focus:py-2 focus:text-nero">
          Vai al contenuto
        </a>
        <Providers>{children}</Providers>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
