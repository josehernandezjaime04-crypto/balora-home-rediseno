"use client";

import { useState } from "react";
import Image from "next/image";
import type { Photo } from "@/lib/properties";

export default function PropertyGallery({
  photos,
  title,
}: {
  photos: Photo[];
  title: string;
}) {
  const [elegida, setElegida] = useState(0);
  const total = photos.length;
  // Si la lista cambia desde el panel, el índice no puede quedarse fuera.
  const activa = Math.min(elegida, total - 1);
  const ir = (i: number) => setElegida((i + total) % total);

  if (total === 0) return null;

  return (
    <div
      className="galeria"
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") ir(activa - 1);
        if (e.key === "ArrowRight") ir(activa + 1);
      }}
    >
      <figure className="foto galeria__principal" data-slot="galeria" data-alt={title}>
        <Image
          key={photos[activa].id}
          src={photos[activa].url}
          alt={`${title}, foto ${activa + 1} de ${total}`}
          fill
          sizes="(min-width: 60rem) 66vw, 100vw"
          preload={activa === 0}
        />
      </figure>

      {total > 1 && (
        <>
          <div className="galeria__mandos">
            <button type="button" className="btn btn--secundario" onClick={() => ir(activa - 1)}>
              Anterior
            </button>
            <p role="status">
              Foto {activa + 1} de {total}
            </p>
            <button type="button" className="btn btn--secundario" onClick={() => ir(activa + 1)}>
              Siguiente
            </button>
          </div>

          <ul className="galeria__miniaturas">
            {photos.map((foto, i) => (
              <li key={foto.id}>
                <button
                  type="button"
                  onClick={() => ir(i)}
                  aria-label={`Ver foto ${i + 1}`}
                  aria-current={i === activa ? "true" : undefined}
                >
                  <Image src={foto.url} alt="" fill sizes="120px" />
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
