import FotoSitio from "@/components/FotoSitio";
import { SETTINGS_KEYS } from "@/lib/settings";

const pilares = [
  {
    titulo: "Dedicación exclusiva",
    texto: "Un número limitado de clientes, para dar a cada operación tiempo, análisis e implicación.",
  },
  {
    titulo: "Excelencia profesional",
    texto: "Estrategia, mercado y asesoramiento jurídico que protegen el valor.",
  },
  {
    titulo: "Atención personalizada",
    texto: "Asesoramiento cercano, con una estrategia propia para cada persona y cada vivienda.",
  },
];

export default function Concepto() {
  return (
    <section id="concepto" className="banda concepto">
      <div className="container concepto__rejilla">
        <FotoSitio
          clave={SETTINGS_KEYS.conceptImage}
          alt="Interior luminoso con cocina abierta"
          pendiente="Un interior de la cartera con luz natural, en vertical"
          sizes="(min-width: 60rem) 42vw, 100vw"
          className="concepto__foto"
        />
        <div className="concepto__texto">
          <h2>Calidad antes que cantidad</h2>
          <p className="lead">
            No buscamos tener más inmuebles, sino representar cada uno con la máxima
            dedicación.
          </p>
          <dl className="pilares">
            {pilares.map((p) => (
              <div key={p.titulo}>
                <dt>{p.titulo}</dt>
                <dd>{p.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
