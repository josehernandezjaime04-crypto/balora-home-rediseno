// Solo en la rama `vista-previa`: `next/image` y los <a> normales no añaden el
// basePath por su cuenta (next/link sí).
export const BASE_PATH = "/balora-home-rediseno";

export function withBasePath(path: string): string {
  if (/^[a-z]+:/i.test(path) || path.startsWith("#")) return path;
  return `${BASE_PATH}${path}`;
}
