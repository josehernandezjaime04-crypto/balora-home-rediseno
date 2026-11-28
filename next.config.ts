import type { NextConfig } from "next";

// SOLO para la rama `vista-previa`: exportación estática para GitHub Pages, una
// foto fija para comparar y opinar. La web real (base de datos, API del panel,
// cabeceras de seguridad) está en `main` y nunca se compila así.
const nextConfig: NextConfig = {
  output: "export",
  basePath: "/balora-home-rediseno",
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
