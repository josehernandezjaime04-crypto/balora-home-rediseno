import { getPublishedReviews } from "@/lib/reviews";

/** Solo reseñas reales cargadas desde el panel. Sin reseñas, no hay sección. */
export default function Resenas() {
  const reviews = getPublishedReviews();
  if (reviews.length === 0) return null;

  return (
    <section id="resenas" className="seccion seccion--media">
      <div className="container">
        <div className="encabezado">
          <h2>Lo que dicen nuestros clientes</h2>
        </div>
        <div className="resenas">
          {reviews.map((r) => (
            <figure key={r.id} className="resena">
              <blockquote>
                <p>{r.quote}</p>
              </blockquote>
              <figcaption>
                <strong>{r.author}</strong>
                {r.context && <span>{r.context}</span>}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
