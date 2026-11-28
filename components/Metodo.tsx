const pasos = [
  {
    titulo: "Diagnóstico y valoración",
    texto:
      "Revisamos vivienda, documentos, necesidades y riesgos. Recibes un Informe de Valoración de Mercado con recomendación estratégica de precio.",
  },
  {
    titulo: "Estrategia personalizada",
    texto:
      "Nos reunimos para definir la metodología y entender tu patrimonio y expectativas. Diseñamos un plan de marketing exclusivo y formalizamos el contrato.",
  },
  {
    titulo: "Preparación y lanzamiento",
    texto:
      "Auditamos la documentación, anticipamos riesgos jurídicos, preparamos la vivienda y coordinamos fotografía y vídeo de alto nivel.",
  },
  {
    titulo: "Comercialización y seguimiento",
    texto:
      "Máxima visibilidad, gestión activa de visitas y compradores cualificados. Comentarios cada semana e informe de estrategia cada mes.",
  },
  {
    titulo: "Negociación y cierre",
    texto:
      "Defendemos el precio, comprobamos la solvencia, blindamos lo jurídico y gestionamos arras, notaría, registro y financiación, hasta la firma y las llaves.",
  },
];

export default function Metodo() {
  return (
    <section id="metodo" className="seccion seccion--media seccion--cierre">
      <div className="container">
        <div className="encabezado">
          <h2>
            El Método Balora<sup>®</sup>, paso a paso
          </h2>
          <p className="lead">
            Escuchar antes de actuar. Comprender antes de proponer. Planificar antes de
            comercializar.
          </p>
        </div>

        <ol className="pasos">
          {pasos.map((p) => (
            <li key={p.titulo}>
              <h3>{p.titulo}</h3>
              <p>{p.texto}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
