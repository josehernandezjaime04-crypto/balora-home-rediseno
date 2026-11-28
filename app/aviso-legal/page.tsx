import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { EMAIL_CONTACTO } from "@/lib/contacto";

export const metadata: Metadata = {
  title: "Aviso legal y política de privacidad | Balora Home",
  description:
    "Aviso legal, política de privacidad y uso de cookies de Balora Home, inmobiliaria en Sant Cugat del Vallès.",
};

export default function AvisoLegalPage() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="legal">
        <div className="container">
          <article className="legal__texto">
            <div>
              <h1>Aviso legal y política de privacidad</h1>
            </div>

            <p className="legal__aviso">
              <strong>Plantilla pendiente de completar.</strong> La propiedad del negocio
              tiene que confirmar los datos fiscales (NIF o CIF, forma jurídica y número
              de colegiado, si aplica) antes de publicar.
            </p>

            <section>
              <h2>1. Responsable del tratamiento</h2>
              <dl className="datos">
                <div>
                  <dt>Titular</dt>
                  <dd>
                    <span className="hueco" data-fill="titular">
                      Nombre legal pendiente
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>NIF o CIF</dt>
                  <dd>
                    <span className="hueco" data-fill="nif">
                      Pendiente
                    </span>
                  </dd>
                </div>
                <div>
                  <dt>Domicilio</dt>
                  <dd>Carrer Orient 84, Sant Cugat del Vallès, 08172, Barcelona</dd>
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
                  <dt>Teléfono</dt>
                  <dd>648 495 983</dd>
                </div>
              </dl>
            </section>

            <section>
              <h2>2. Finalidad del tratamiento de datos</h2>
              <p className="justificado">
                Los datos personales facilitados a través de WhatsApp, del teléfono o del
                correo electrónico se utilizan únicamente para responder a la solicitud de
                información, valoración de propiedades o gestión de la relación comercial
                con el usuario. No se utilizan para ninguna otra finalidad ni se ceden a
                terceros salvo obligación legal.
              </p>
            </section>

            <section>
              <h2>3. Legitimación</h2>
              <p className="justificado">
                La base legal para el tratamiento de los datos es el consentimiento expreso
                del usuario al rellenar el formulario o iniciar una conversación, así como
                la ejecución de las medidas precontractuales necesarias para atender su
                solicitud (art. 6.1.a y 6.1.b RGPD).
              </p>
            </section>

            <section>
              <h2>4. Conservación de los datos</h2>
              <p className="justificado">
                Los datos se conservan únicamente durante el tiempo necesario para
                gestionar la solicitud o la relación comercial, y no más allá de lo exigido
                por la normativa aplicable.
              </p>
            </section>

            <section>
              <h2>5. Destinatarios</h2>
              <p className="justificado">
                No se ceden datos a terceros, salvo a los proveedores estrictamente
                necesarios para prestar el servicio (por ejemplo, el proveedor de hosting
                de esta web) y siempre bajo los acuerdos de tratamiento de datos exigidos
                por la normativa.
              </p>
            </section>

            <section>
              <h2>6. Derechos de las personas usuarias</h2>
              <p className="justificado">
                Cualquier persona tiene derecho a acceder, rectificar y suprimir sus
                datos, así como a ejercer los derechos de limitación, oposición y
                portabilidad, escribiendo a{" "}
                {EMAIL_CONTACTO ? (
                  <a href={`mailto:${EMAIL_CONTACTO}`}>{EMAIL_CONTACTO}</a>
                ) : (
                  <>Balora Home por WhatsApp o por teléfono (648 495 983)</>
                )}
                .
              </p>
            </section>

            <section>
              <h2>7. Cookies</h2>
              <p className="justificado">
                Esta web no utiliza cookies propias de seguimiento ni de analítica, por lo
                que no requiere un banner de consentimiento de cookies. El mapa incrustado
                en la sección de contacto se sirve directamente desde Google Maps, cuyo
                propio proveedor puede aplicar su política de cookies conforme a su{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  política de privacidad
                </a>
                .
              </p>
            </section>

            <section>
              <h2>8. Propiedad intelectual</h2>
              <p className="justificado">
                Los contenidos de esta web (textos, imágenes, marca y diseño) son
                propiedad de Balora Home o se utilizan con la debida autorización, y no
                pueden reproducirse sin permiso expreso.
              </p>
            </section>

            <p className="legal__fecha">
              Última actualización: {new Date().toLocaleDateString("es-ES")}.
            </p>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
