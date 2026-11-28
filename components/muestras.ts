import { DEFAULT_SETTINGS, SETTINGS_KEYS } from "@/lib/settings";
import type { PublicProperty } from "@/lib/properties";
import { esTerreno } from "@/components/fotos";

/**
 * Fotos de muestra (solo servidor). Son las tres imágenes de ejemplo (Unsplash)
 * que el proyecto ya trae en lib/settings.ts. Todo lo que salga de aquí se
 * pinta con la etiqueta «Foto de muestra», y desaparece solo en cuanto hay una
 * foto propia subida desde el panel.
 */
const MUESTRAS = [
  DEFAULT_SETTINGS[SETTINGS_KEYS.conceptImage],
  DEFAULT_SETTINGS[SETTINGS_KEYS.manifestoImage],
  DEFAULT_SETTINGS[SETTINGS_KEYS.heroImage],
];

export function esFotoDeEjemplo(clave: string, url: string): boolean {
  return DEFAULT_SETTINGS[clave] === url;
}

/**
 * Reparte las muestras entre las viviendas sin fotos. Un terreno no recibe
 * ninguna: enseñar una casa donde se vende un solar confundiría.
 */
export function muestrasPorInmueble(lista: PublicProperty[]): Record<string, string> {
  const reparto: Record<string, string> = {};
  lista
    .filter((p) => !esTerreno(p))
    .forEach((p, i) => {
      if (!p.coverPhoto) reparto[p.id] = MUESTRAS[i % MUESTRAS.length];
    });
  return reparto;
}
