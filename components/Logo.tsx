import Image from "next/image";
import { withBasePath } from "@/lib/base-path";

const ASPECT_RATIO = 3204 / 566;

/**
 * Logo real del cliente (public/logo/), sin recrearlo con ninguna fuente.
 * "dark" es la versión original para fondos claros; "light" (crema y dorado)
 * es para fondos oscuros. El tamaño se fija por CSS con `className`: el ancho
 * sale de la proporción real del archivo.
 */
export default function Logo({
  variant = "dark",
  className = "logo",
  sizes = "160px",
  preload = false,
}: {
  variant?: "dark" | "light";
  className?: string;
  sizes?: string;
  preload?: boolean;
}) {
  const src =
    variant === "light"
      ? "/logo/balora-home-logo-light.png"
      : "/logo/balora-home-logo.png";

  return (
    <Image
      src={withBasePath(src)}
      alt="Balora Home"
      width={Math.round(100 * ASPECT_RATIO)}
      height={100}
      sizes={sizes}
      preload={preload}
      className={className}
    />
  );
}
