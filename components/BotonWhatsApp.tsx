import WhatsAppIcon from "@/components/WhatsAppIcon";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/** La acción principal de la web: abrir WhatsApp con el mensaje ya escrito. */
export default function BotonWhatsApp({
  mensaje,
  children,
  variante = "principal",
  className = "",
  etiqueta,
}: {
  mensaje: string;
  children: React.ReactNode;
  variante?: "principal" | "secundario" | "enlace";
  className?: string;
  /** Texto accesible cuando el visible no basta (p. ej. en una lista de inmuebles). */
  etiqueta?: string;
}) {
  const clase =
    variante === "enlace" ? "enlace enlace--icono" : `btn btn--${variante}`;

  return (
    <a
      href={buildWhatsAppUrl(mensaje)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${clase} ${className}`.trim()}
      aria-label={etiqueta}
    >
      <WhatsAppIcon className="icono" />
      {children}
    </a>
  );
}
