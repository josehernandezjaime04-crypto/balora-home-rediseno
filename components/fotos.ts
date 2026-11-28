import { inferPropertyType } from "@/lib/property-type";
import type { PublicProperty } from "@/lib/properties";

/** Ayudas de imagen que también viajan al navegador: aquí no entra la base de datos. */

export function esTerreno(p: PublicProperty): boolean {
  return inferPropertyType(p.title, p.tag) === "Terreno";
}

/** La superficie ("754 m²") tal como la escribió el panel, si está en los detalles. */
export function superficie(p: PublicProperty): string | null {
  return p.details.find((d) => /\d\s*m²/.test(d)) ?? null;
}

/** srcset para las imágenes de Unsplash (cambia solo el ancho pedido). */
export function srcSetUnsplash(url: string, anchos: number[]): string | undefined {
  if (!url.startsWith("https://images.unsplash.com/")) return undefined;
  return anchos
    .map((w) => {
      const u = new URL(url);
      u.searchParams.set("w", String(w));
      return `${u.toString()} ${w}w`;
    })
    .join(", ");
}
