/** El precio tal como lo escribe el panel; el anterior, tachado y nombrado. */
export default function Precio({
  precio,
  antes,
  className = "",
}: {
  precio: string;
  antes?: string | null;
  className?: string;
}) {
  return (
    <p className={`precio ${className}`.trim()}>
      <span className="precio__actual">{precio}</span>
      {antes && (
        <span className="precio__antes">
          Antes <del>{antes}</del>
        </span>
      )}
    </p>
  );
}
