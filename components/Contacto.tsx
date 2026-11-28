import BotonWhatsApp from "@/components/BotonWhatsApp";
import { CONTACTO_WHATSAPP_MESSAGE } from "@/lib/whatsapp";
import { EMAIL_CONTACTO } from "@/lib/contacto";

export default function Contacto() {
  return (
    <section id="contacto" className="seccion seccion--larga seccion--cierre">
      <div className="container contacto">
        <div className="contacto__texto regla">
          <h2>Hablemos de tu casa</h2>
          <p className="lead">
            Escríbenos para quedar o pedir tu Informe de Valoración de Mercado gratuito.
          </p>
          <BotonWhatsApp mensaje={CONTACTO_WHATSAPP_MESSAGE}>
            Escribir por WhatsApp
          </BotonWhatsApp>

          <dl className="datos">
            <div>
              <dt>Oficina</dt>
              <dd>Carrer Orient 84, 08172 Sant Cugat del Vallès</dd>
            </div>
            <div>
              <dt>Teléfono</dt>
              <dd>
                <a href="tel:+34648495983">648 495 983</a>
              </dd>
            </div>
            {EMAIL_CONTACTO && (
              <div>
                <dt>Correo</dt>
                <dd>
                  <a href={`mailto:${EMAIL_CONTACTO}`}>{EMAIL_CONTACTO}</a>
                </dd>
              </div>
            )}
            <div>
              <dt>Instagram</dt>
              <dd>
                <a
                  href="https://www.instagram.com/balorahome"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  @balorahome
                </a>
              </dd>
            </div>
          </dl>
        </div>

        <div className="mapa">
          <iframe
            title="Mapa: Carrer Orient 84, Sant Cugat del Vallès"
            src="https://maps.google.com/maps?q=Carrer%20Orient%2084%2C%20Sant%20Cugat%20del%20Vall%C3%A8s&z=15&output=embed"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
