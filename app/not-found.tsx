import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import { CONTACTO_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Página no encontrada | Balora Home",
};

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="legal">
        <div className="container">
          <div className="legal__texto">
            <h1>No encontramos esta página</h1>
            <p className="lead">Puede que el inmueble ya no esté disponible.</p>
            <div className="acciones">
              <BotonWhatsApp mensaje={CONTACTO_WHATSAPP_MESSAGE}>
                Preguntar por WhatsApp
              </BotonWhatsApp>
              <Link className="btn btn--secundario" href="/#propiedades">
                Ver propiedades
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
