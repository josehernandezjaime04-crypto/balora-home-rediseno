"use client";

import { useState } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import { withBasePath } from "@/lib/base-path";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import { CONTACTO_WHATSAPP_MESSAGE } from "@/lib/whatsapp";

const enlaces = [
  { href: "/#propiedades", label: "Propiedades" },
  { href: "/#manifiesto", label: "Nosotros" },
  { href: "/#metodo", label: "Método" },
  { href: "/#servicios", label: "Servicios" },
  { href: "/#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);

  return (
    <header className="cabecera">
      {/* Sin JavaScript no hay botón que abra el menú: los enlaces se ven siempre. */}
      <noscript>
        <style>{".barra__enlaces{display:flex!important}.barra__menu{display:none!important}"}</style>
      </noscript>
      <a className="saltar" href="#contenido">
        Saltar al contenido
      </a>
      <div className="container">
        <nav
          className="barra"
          aria-label="Principal"
          onKeyDown={(e) => {
            if (e.key === "Escape") setAbierto(false);
          }}
        >
          <Link href="/" className="barra__marca" aria-label="Balora Home, ir al inicio">
            <Logo className="logo logo--barra" preload />
          </Link>

          <ul
            id="menu-principal"
            className={abierto ? "barra__enlaces barra__enlaces--abierto" : "barra__enlaces"}
          >
            {enlaces.map((e) => (
              <li key={e.href}>
                <a href={withBasePath(e.href)} onClick={() => setAbierto(false)}>
                  {e.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="barra__acciones">
            <BotonWhatsApp
              mensaje={CONTACTO_WHATSAPP_MESSAGE}
              variante="secundario"
              className="btn--barra"
              etiqueta="Escribir por WhatsApp"
            >
              <span className="barra__texto">WhatsApp</span>
            </BotonWhatsApp>
            <button
              type="button"
              className="btn btn--secundario btn--barra barra__menu"
              aria-expanded={abierto}
              aria-controls="menu-principal"
              onClick={() => setAbierto((v) => !v)}
            >
              {abierto ? "Cerrar" : "Menú"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
