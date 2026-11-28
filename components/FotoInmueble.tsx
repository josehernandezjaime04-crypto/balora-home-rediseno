import Image from "next/image";
import type { PublicProperty } from "@/lib/properties";
import { esTerreno, srcSetUnsplash, superficie } from "@/components/fotos";

/**
 * La imagen de un inmueble en un listado: su foto de portada; si no tiene,
 * una foto de muestra etiquetada; y si es un terreno sin foto, su superficie.
 */
export default function FotoInmueble({
  property: p,
  muestra,
  sizes,
  principal = false,
}: {
  property: PublicProperty;
  muestra?: string;
  sizes: string;
  /** Es la foto grande de la primera pantalla: se carga ya, con prioridad. */
  principal?: boolean;
}) {
  if (p.coverPhoto) {
    return (
      <figure className="foto marco" data-slot={`inmueble-${p.id}`} data-alt={p.title}>
        <Image src={p.coverPhoto} alt={p.title} fill sizes={sizes} preload={principal} />
      </figure>
    );
  }

  if (muestra) {
    return (
      <figure
        className="foto marco"
        data-slot={`inmueble-${p.id}`}
        data-alt={`Foto real de «${p.title}», ${p.location}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={muestra}
          srcSet={srcSetUnsplash(muestra, [480, 800, 1200, 1600])}
          sizes={sizes}
          alt="Foto de muestra, no corresponde a este inmueble"
          width={1200}
          height={800}
          loading={principal ? "eager" : "lazy"}
          fetchPriority={principal ? "high" : "auto"}
        />
        <span className="muestra" data-keep>
          Foto de muestra
        </span>
      </figure>
    );
  }

  return (
    <div className="marco sin-foto">
      <span className="sin-foto__dato">
        {esTerreno(p) ? (superficie(p) ?? "Terreno") : p.location}
      </span>
      <span className="sin-foto__nota">Foto pendiente</span>
    </div>
  );
}
