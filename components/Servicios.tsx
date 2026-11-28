import Conmutador from "@/components/Conmutador";

const servicios = [
  {
    nombre: "Compraventa",
    texto: "Asesoramiento, gestión y acompañamiento integral en todas las fases de la venta.",
  },
  {
    nombre: "Búsqueda para compradores",
    texto: "Personal shopper que te representa: viabilidad, negociación, supervisión y adquisición.",
  },
  {
    nombre: "Asesoramiento jurídico",
    texto: "Derecho inmobiliario y mercantil para la máxima seguridad en cada operación.",
  },
  {
    nombre: "Gestión documental",
    texto:
      "Cédulas de habitabilidad, certificados, regularización catastral y registral, obra nueva, división horizontal y segregaciones.",
  },
  {
    nombre: "Consultoría patrimonial",
    texto: "Planificación, estructura y optimización de inversiones inmobiliarias.",
  },
];

const equipo = [
  {
    nombre: "Asesoramiento jurídico",
    texto: "Seguridad legal y resolución de incidencias documentales y urbanísticas.",
  },
  {
    nombre: "Arquitectos y técnicos",
    texto: "Regularizaciones, certificados, cédulas, divisiones, mediciones y proyectos.",
  },
  {
    nombre: "Constructores y reformas",
    texto: "Asesoramiento para subir el valor antes de vender y proyectos tras la compra.",
  },
  {
    nombre: "Brókers financieros",
    texto: "Estudio de financiación personalizado y asesoramiento durante la operación.",
  },
  {
    nombre: "Marketing inmobiliario",
    texto: "Fotografía, vídeo, tour virtual, planos, home staging y difusión.",
  },
];

export default function Servicios() {
  return (
    <section id="servicios" className="seccion seccion--media">
      <div className="container">
        <div className="encabezado">
          <h2>Asesoramiento 360º para tu patrimonio</h2>
          <p className="lead">
            Tú decides; nosotros coordinamos al resto, con un único interlocutor.
          </p>
        </div>
        <Conmutador
          nombre="Ver servicios o equipo"
          paneles={[
            { id: "servicios-lista", titulo: "Servicios", filas: servicios },
            { id: "equipo-lista", titulo: "Equipo", filas: equipo },
          ]}
        />
      </div>
    </section>
  );
}
