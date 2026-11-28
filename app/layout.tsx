import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// next/font descarga las fuentes al compilar y las sirve desde la propia web
// (la CSP solo admite fuentes propias).
const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["opsz", "wdth"],
});

const serif = Source_Serif_4({
  variable: "--font-serif4",
  subsets: ["latin"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  // Vista previa: que los buscadores no la indexen.
  robots: { index: false, follow: false },
  ...(SITE_URL ? { metadataBase: new URL(SITE_URL) } : {}),
  title: "Balora Home | Inmobiliaria Boutique en Sant Cugat del Vallès",
  description:
    "Balora Home es una inmobiliaria boutique en Sant Cugat del Vallès. Acompañamiento integral, jurídico y estratégico en la compraventa de tu vivienda.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${bricolage.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
