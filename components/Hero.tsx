import FotoSitio from "@/components/FotoSitio";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import { SETTINGS_KEYS } from "@/lib/settings";
import { VALORACION_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export default function Hero() {
  return (
    <section className="portada" aria-labelledby="portada-titulo">
      <FotoSitio
        clave={SETTINGS_KEYS.heroImage}
        alt="Casa con grandes ventanales y luz cálida"
        pendiente="Una casa de la cartera, o Sant Cugat con luz de tarde, en horizontal"
        sizes="100vw"
        className="portada__foto"
        principal
      />
      <div className="portada__velo" aria-hidden="true" />
      <div className="container portada__texto">
        <h1 id="portada-titulo">Vender o comprar tu casa, con calma.</h1>
        <p className="lead">Inmobiliaria boutique en Sant Cugat: trato de tú a tú.</p>
        <div className="acciones">
          <BotonWhatsApp mensaje={VALORACION_WHATSAPP_MESSAGE}>
            Pedir valoración gratuita
          </BotonWhatsApp>
          <a className="btn btn--secundario" href="#propiedades">
            Ver propiedades
          </a>
        </div>
      </div>
    </section>
  );
}
