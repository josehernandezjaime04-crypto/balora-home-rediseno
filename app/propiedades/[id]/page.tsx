import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyGallery from "@/components/PropertyGallery";
import FotoInmueble from "@/components/FotoInmueble";
import VideoEmbed, { hayVideo } from "@/components/VideoEmbed";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import Precio from "@/components/Precio";
import { muestrasPorInmueble } from "@/components/muestras";
import { getPublicProperty, getPublishedProperties } from "@/lib/properties";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { propertyWhatsAppMessage } from "@/lib/whatsapp";

// Vista previa estática: las fichas se generan al compilar.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProperties().map((p) => ({ id: p.id }));
}

async function loadProperty(id: string) {
  return getPublicProperty(id);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const property = await loadProperty(id);
  if (!property) return { title: "Propiedad no encontrada | Balora Home" };

  const title = `${property.title}, ${property.location} | Balora Home`;
  const description = `${property.title} en ${property.location}. ${property.price}. ${property.details.join(", ")}.`;

  return {
    title,
    description,
    // Vista previa al compartir (WhatsApp, etc.): foto de portada de la ficha.
    // Las URL de imagen necesitan dominio absoluto, así que solo hay imagen con SITE_URL.
    openGraph: {
      type: "website",
      locale: "es_ES",
      siteName: SITE_NAME,
      title,
      description,
      ...(SITE_URL ? { url: `${SITE_URL}/propiedades/${property.id}` } : {}),
      ...(SITE_URL && property.coverPhoto
        ? { images: [{ url: `${SITE_URL}${property.coverPhoto}`, alt: property.title }] }
        : {}),
    },
    twitter: {
      card: SITE_URL && property.coverPhoto ? "summary_large_image" : "summary",
      title,
      description,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const property = await loadProperty(id);
  if (!property) notFound();

  const publicadas = getPublishedProperties();
  const muestra = muestrasPorInmueble(publicadas)[property.id];
  const otros = publicadas.filter((p) => p.id !== property.id).slice(0, 3);
  const mensaje = propertyWhatsAppMessage(property.title, property.location);

  return (
    <>
      <Navbar />
      <main id="contenido" className="ficha">
        <div className="container">
          <Link href="/#propiedades" className="enlace">
            Todas las propiedades
          </Link>

          <section className="ficha__principal" aria-labelledby="titulo-ficha">
            <div className="ficha__cabeza">
              <h1 id="titulo-ficha">{property.title}</h1>
              <p className="inmueble__lugar">
                {property.tag && <span className="etiqueta">{property.tag}</span>}
                <span>{property.location}</span>
              </p>
            </div>

            <div className="ficha__cuerpo">
              <aside className="ficha__datos" aria-label="Precio, características y contacto">
                <Precio
                  precio={property.price}
                  antes={property.priceBefore}
                  className="precio--grande"
                />

                <div className="ficha__acciones">
                  <BotonWhatsApp mensaje={mensaje}>Preguntar por WhatsApp</BotonWhatsApp>
                  <a className="btn btn--secundario" href="tel:+34648495983">
                    Llamar al 648 495 983
                  </a>
                </div>

                {property.details.length > 0 && (
                  <ul className="ficha__detalles">
                    {property.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                )}

                <dl className="datos">
                  <div>
                    <dt>Ubicación</dt>
                    <dd>{property.location}</dd>
                  </div>
                  <div>
                    <dt>Referencia</dt>
                    <dd>{property.id.slice(0, 8).toUpperCase()}</dd>
                  </div>
                </dl>

                <p className="ficha__nota">
                  Si quieres verla en persona o tienes dudas, escríbenos: te respondemos
                  personalmente, sin formularios ni esperas.
                </p>
              </aside>

              <div className="ficha__medios">
                {property.photos.length > 0 ? (
                  <PropertyGallery photos={property.photos} title={property.title} />
                ) : (
                  <>
                    <div className="ficha__sin-fotos">
                      <FotoInmueble
                        property={property}
                        muestra={muestra}
                        sizes="(min-width: 60rem) 66vw, 100vw"
                          principal
                      />
                    </div>
                    <p className="ficha__pie-foto">
                      Aún no hay fotos de este inmueble en la web. Pídenoslas por WhatsApp.
                    </p>
                  </>
                )}
              </div>

              {hayVideo(property.videoUrl) && (
                <section className="ficha__video" aria-labelledby="titulo-video">
                  <h2 id="titulo-video">Vídeo</h2>
                  <VideoEmbed url={property.videoUrl} />
                </section>
              )}
            </div>
          </section>

          {otros.length > 0 && (
            <section className="otros" aria-labelledby="titulo-otros">
              <h2 id="titulo-otros" className="regla">
                Otros inmuebles
              </h2>
              <ul>
                {otros.map((o) => (
                  <li key={o.id}>
                    <Link href={`/propiedades/${o.id}`}>
                      <span className="otros__titulo">{o.title}</span>
                      <span className="otros__lugar">{o.location}</span>
                      <span className="otros__precio">{o.price}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="barra-movil">
          <span className="barra-movil__precio">{property.price}</span>
          <BotonWhatsApp mensaje={mensaje} etiqueta="Preguntar por este inmueble por WhatsApp">
            WhatsApp
          </BotonWhatsApp>
        </div>
      </main>
      <Footer />
    </>
  );
}
