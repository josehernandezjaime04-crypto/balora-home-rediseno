import { getSetting } from "@/lib/settings";
import { esFotoDeEjemplo } from "@/components/muestras";
import { srcSetUnsplash } from "@/components/fotos";

/**
 * Una de las tres imágenes del sitio que se cambian desde el panel
 * (Ajustes). Mientras sea la de ejemplo, lo dice.
 */
export default function FotoSitio({
  clave,
  alt,
  pendiente,
  sizes,
  className = "",
  principal = false,
}: {
  clave: string;
  alt: string;
  /** Qué debería enseñar la foto propia del cliente. */
  pendiente: string;
  sizes: string;
  className?: string;
  principal?: boolean;
}) {
  const url = getSetting(clave);

  return (
    <figure className={`foto ${className}`.trim()} data-slot={clave} data-alt={pendiente}>
      {/* La imagen puede ser externa (ejemplo) o subida desde el panel. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={url}
        srcSet={srcSetUnsplash(url, [640, 960, 1280, 1920, 2560])}
        sizes={sizes}
        alt={alt}
        width={1600}
        height={1067}
        loading={principal ? "eager" : "lazy"}
        fetchPriority={principal ? "high" : "auto"}
      />
      {esFotoDeEjemplo(clave, url) && (
        <span className="muestra" data-keep>
          Foto de muestra
        </span>
      )}
    </figure>
  );
}
