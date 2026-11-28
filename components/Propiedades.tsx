import { getPublishedProperties } from "@/lib/properties";
import { inferPropertyType } from "@/lib/property-type";
import PropiedadesGrid from "@/components/PropiedadesGrid";
import { muestrasPorInmueble } from "@/components/muestras";

export default function Propiedades() {
  const publicadas = getPublishedProperties();
  const properties = publicadas.map((p) => ({
    ...p,
    type: inferPropertyType(p.title, p.tag),
  }));

  return (
    <section id="propiedades" className="seccion seccion--corta">
      <div className="container">
        <div className="encabezado">
          <h2>Casas y terrenos en venta</h2>
          <p className="lead">Una cartera limitada, elegida con criterio.</p>
        </div>

        {properties.length === 0 ? (
          <p className="vacio">Muy pronto publicaremos aquí nuestra selección de propiedades.</p>
        ) : (
          <PropiedadesGrid
            properties={properties}
            muestras={muestrasPorInmueble(publicadas)}
          />
        )}
      </div>
    </section>
  );
}
