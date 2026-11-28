import Logo from "@/components/Logo";
import { withBasePath } from "@/lib/base-path";
import { EMAIL_CONTACTO } from "@/lib/contacto";

const enlaces = [
  { href: "/#propiedades", label: "Propiedades" },
  { href: "/#manifiesto", label: "Nosotros" },
  { href: "/#metodo", label: "Método" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#contacto", label: "Contacto" },
  { href: "/aviso-legal", label: "Aviso legal y privacidad" },
];

export default function Footer() {
  return (
    <footer className="banda pie">
      <div className="container">
        <Logo
          variant="light"
          className="logo pie__logo"
          sizes="(min-width: 60rem) 720px, 100vw"
        />
        <div className="pie__rejilla">
          <address>
            Inmobiliaria boutique en Sant Cugat del Vallès. Conocimiento, estrategia y
            confianza en cada operación.
            <br />
            Carrer Orient 84, 08172
            <br />
            <a href="tel:+34648495983">648 495 983</a>
            {EMAIL_CONTACTO && (
              <>
                <br />
                <a href={`mailto:${EMAIL_CONTACTO}`}>{EMAIL_CONTACTO}</a>
              </>
            )}
          </address>
          <nav aria-label="Pie de página">
            <ul>
              {enlaces.map((e) => (
                <li key={e.href}>
                  <a href={withBasePath(e.href)}>{e.label}</a>
                </li>
              ))}
              <li>
                <a
                  href="https://www.instagram.com/balorahome"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="pie__legal">© {new Date().getFullYear()} Balora Home</p>
      </div>
    </footer>
  );
}
