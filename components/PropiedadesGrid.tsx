"use client";

import { useState } from "react";
import type { PublicProperty } from "@/lib/properties";
import PropertyCard from "@/components/PropertyCard";

const TODOS = "";

type Inmueble = PublicProperty & { type: string };

/**
 * Reparto de anchos sobre 12 columnas: filas de 8 y 4, 4 y 8, 6 y 6. Si el
 * último queda solo en su fila, ocupa la fila entera.
 */
function columnas(total: number): number[] {
  const patron = [8, 4, 4, 8, 6, 6];
  const reparto = Array.from({ length: total }, (_, i) => patron[i % patron.length]);
  if (total % 2 === 1) reparto[total - 1] = 12;
  return reparto;
}

export default function PropiedadesGrid({
  properties,
  muestras,
}: {
  properties: Inmueble[];
  muestras: Record<string, string>;
}) {
  const [zona, setZona] = useState(TODOS);
  const [tipo, setTipo] = useState(TODOS);

  const zonas = Array.from(new Set(properties.map((p) => p.location))).sort((a, b) =>
    a.localeCompare(b, "es")
  );
  const tipos = Array.from(new Set(properties.map((p) => p.type))).sort((a, b) =>
    a.localeCompare(b, "es")
  );

  const visibles = properties.filter(
    (p) => (zona === TODOS || p.location === zona) && (tipo === TODOS || p.type === tipo)
  );
  const filtrando = zona !== TODOS || tipo !== TODOS;
  const anchos = columnas(visibles.length);

  const limpiar = () => {
    setZona(TODOS);
    setTipo(TODOS);
  };

  return (
    <>
      <div className="filtros">
        <Filtro
          id="filtro-zona"
          nombre="Zona"
          todos="Todas las zonas"
          valor={zona}
          cambiar={setZona}
          opciones={zonas}
        />
        <Filtro
          id="filtro-tipo"
          nombre="Tipo"
          todos="Todos los tipos"
          valor={tipo}
          cambiar={setTipo}
          opciones={tipos}
        />
        {filtrando && (
          <button type="button" className="btn btn--secundario" onClick={limpiar}>
            Quitar filtros
          </button>
        )}
        <p className="filtros__cuenta" role="status">
          {visibles.length} {visibles.length === 1 ? "inmueble" : "inmuebles"}
        </p>
      </div>

      {visibles.length === 0 ? (
        <p className="vacio">Ningún inmueble coincide con estos filtros.</p>
      ) : (
        <div className="cartera">
          {visibles.map((p, i) => (
            <PropertyCard
              key={p.id}
              property={p}
              muestra={muestras[p.id]}
              columnas={anchos[i]}
            />
          ))}
        </div>
      )}
    </>
  );
}

function Filtro({
  id,
  nombre,
  todos,
  valor,
  cambiar,
  opciones,
}: {
  id: string;
  nombre: string;
  todos: string;
  valor: string;
  cambiar: (v: string) => void;
  opciones: string[];
}) {
  return (
    <div className="filtro">
      <label htmlFor={id}>{nombre}</label>
      <select id={id} name={id} value={valor} onChange={(e) => cambiar(e.target.value)}>
        <option value={TODOS}>{todos}</option>
        {opciones.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </div>
  );
}
