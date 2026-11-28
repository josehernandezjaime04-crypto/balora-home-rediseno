const YOUTUBE_HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]);
const VIMEO_HOSTS = new Set(["vimeo.com", "player.vimeo.com"]);
const YOUTUBE_ID = /^[A-Za-z0-9_-]{6,20}$/;
const VIMEO_ID = /^\d{5,15}$/;

function getEmbedSrc(url: string): string | null {
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    return null;
  }
  if (u.protocol !== "https:" && u.protocol !== "http:") return null;
  const host = u.hostname.toLowerCase();

  if (YOUTUBE_HOSTS.has(host)) {
    const id = u.searchParams.get("v");
    if (id && YOUTUBE_ID.test(id)) return `https://www.youtube.com/embed/${id}`;
    const m = u.pathname.match(/^\/(?:shorts|embed)\/([^/?]+)/);
    if (m && YOUTUBE_ID.test(m[1])) return `https://www.youtube.com/embed/${m[1]}`;
    return null;
  }
  if (host === "youtu.be") {
    const id = u.pathname.replace("/", "");
    if (YOUTUBE_ID.test(id)) return `https://www.youtube.com/embed/${id}`;
    return null;
  }
  if (VIMEO_HOSTS.has(host)) {
    const id = u.pathname.split("/").filter(Boolean).pop();
    if (id && VIMEO_ID.test(id)) return `https://player.vimeo.com/video/${id}`;
    return null;
  }
  return null;
}

/** Enlace externo admisible: http(s) y nunca a idealista (norma del cliente). */
function isLinkableUrl(url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    return !/(^|\.)idealista\.[a-z.]+$/i.test(u.hostname.replace(/\.$/, ""));
  } catch {
    return false;
  }
}

/** Devuelve null si la dirección no se puede mostrar: así la ficha no pinta el bloque. */
export function hayVideo(url: string | null | undefined): url is string {
  return !!url && (getEmbedSrc(url) !== null || isLinkableUrl(url));
}

export default function VideoEmbed({ url }: { url: string }) {
  const embedSrc = getEmbedSrc(url);

  if (embedSrc) {
    return (
      <div className="video">
        <iframe
          src={embedSrc}
          title="Vídeo de la propiedad"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  // TikTok y otras plataformas sin incrustado simple: se enlaza fuera.
  if (!isLinkableUrl(url)) return null;
  return (
    <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn--secundario">
      Ver el vídeo
    </a>
  );
}
