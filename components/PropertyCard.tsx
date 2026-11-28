import Link from "next/link";
import type { PublicProperty } from "@/lib/properties";
import FotoInmueble from "@/components/FotoInmueble";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import Precio from "@/components/Precio";
import { propertyWhatsAppMessage } from "@/lib/whatsapp";

export default function PropertyCard({
  property: p,
  muestra,
  columnas,
}: {
  property: PublicProperty;
  muestra?: string;
  /** Columnas (de 12) que ocupa en escritorio. */
  columnas: number;
}) {
  const href = `/propiedades/${p.id}`;

  return (
    <article className={`inmueble inmueble--${columnas}`}>
      <Link href={href} className="inmueble__imagen" tabIndex={-1} aria-hidden="true">
        <FotoInmueble
          property={p}
          muestra={muestra}
          sizes={`(min-width: 60rem) ${Math.round((columnas / 12) * 100)}vw, (min-width: 40rem) 50vw, 100vw`}
        />
      </Link>

      <div className="inmueble__cabeza">
        <h3>
          <Link href={href}>{p.title}</Link>
        </h3>
        <Precio precio={p.price} antes={p.priceBefore} />
      </div>

      <p className="inmueble__lugar">
        {p.tag && <span className="etiqueta">{p.tag}</span>}
        <span>{p.location}</span>
      </p>

      {p.details.length > 0 && (
        <ul className="detalles">
          {p.details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>
      )}

      <div className="inmueble__acciones">
        <Link href={href} className="enlace" aria-label={`Ver ficha: ${p.title}`}>
          Ver ficha
        </Link>
        <BotonWhatsApp
          variante="enlace"
          mensaje={propertyWhatsAppMessage(p.title, p.location)}
          etiqueta={`Preguntar por WhatsApp sobre ${p.title}`}
        >
          WhatsApp
        </BotonWhatsApp>
      </div>
    </article>
  );
}
