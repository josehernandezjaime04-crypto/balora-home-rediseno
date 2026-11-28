"use client";

import { useRef, useState, useSyncExternalStore } from "react";

type Panel = {
  id: string;
  titulo: string;
  filas: { nombre: string; texto: string }[];
};

const sinSuscripcion = () => () => {};

/**
 * Dos listas en el mismo sitio, con pestañas. Sin JavaScript se ven las dos,
 * una detrás de otra, cada una con su título.
 */
export default function Conmutador({ nombre, paneles }: { nombre: string; paneles: Panel[] }) {
  // false en el servidor y al hidratar; true en cuanto manda el navegador.
  const activoJs = useSyncExternalStore(
    sinSuscripcion,
    () => true,
    () => false
  );
  const [activo, setActivo] = useState(0);
  const pestañas = useRef<(HTMLButtonElement | null)[]>([]);

  const mover = (a: number) => {
    const siguiente = (a + paneles.length) % paneles.length;
    setActivo(siguiente);
    pestañas.current[siguiente]?.focus();
  };

  return (
    <div className="conmutador">
      {activoJs && (
        <div className="pestanas" role="tablist" aria-label={nombre}>
          {paneles.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                pestañas.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${p.id}-pestana`}
              aria-controls={p.id}
              aria-selected={i === activo}
              tabIndex={i === activo ? 0 : -1}
              className="btn btn--secundario"
              onClick={() => setActivo(i)}
              onKeyDown={(e) => {
                if (e.key === "ArrowRight") mover(i + 1);
                if (e.key === "ArrowLeft") mover(i - 1);
              }}
            >
              {p.titulo}
            </button>
          ))}
        </div>
      )}

      {paneles.map((p, i) => (
        <div
          key={p.id}
          id={p.id}
          role={activoJs ? "tabpanel" : undefined}
          aria-labelledby={activoJs ? `${p.id}-pestana` : undefined}
          hidden={activoJs && i !== activo}
        >
          {!activoJs && <h3 className="conmutador__titulo">{p.titulo}</h3>}
          <dl className="filas">
            {p.filas.map((f) => (
              <div key={f.nombre}>
                <dt>{f.nombre}</dt>
                <dd>{f.texto}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}
