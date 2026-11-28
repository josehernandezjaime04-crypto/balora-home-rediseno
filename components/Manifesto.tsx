import FotoSitio from "@/components/FotoSitio";
import { SETTINGS_KEYS } from "@/lib/settings";

export default function Manifesto() {
  return (
    <section id="manifiesto" className="seccion seccion--larga">
      <div className="container manifiesto">
        <div className="manifiesto__texto regla">
          <h2>Otra manera de hacer inmobiliaria</h2>
          <p className="entradilla">
            No creemos en las fórmulas estándar. Escuchamos, comprendemos y diseñamos un
            plan para cada cliente y cada vivienda.
          </p>
          <p className="justificado">
            Durante años hemos visto cómo vender o comprar una vivienda se volvía frío e
            impersonal. Detrás de cada hogar hay decisiones, comienzos y despedidas. Por
            eso trabajamos con equilibrio: objetividad, escucha y ninguna prisa.
          </p>
          <p className="manifiesto__cierre">
            Una vivienda tiene un valor; las personas le dan sentido. Decisiones
            inmobiliarias racionales, con confianza y tranquilidad.
          </p>
        </div>

        <FotoSitio
          clave={SETTINGS_KEYS.manifestoImage}
          alt="Casa abierta a un jardín con piscina"
          pendiente="El equipo trabajando o la entrada de la oficina, en vertical"
          sizes="(min-width: 60rem) 42vw, 100vw"
          className="manifiesto__foto"
        />
      </div>
    </section>
  );
}
