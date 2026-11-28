import type { Metadata } from "next";
import { Bricolage_Grotesque, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";

// La web lee propiedades, ajustes y reseñas de la base de datos y la CSP lleva
// un nonce por petición: nada de congelar páginas en el build.
export const dynamic = "force-dynamic";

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
