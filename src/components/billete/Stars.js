import { useId } from "react";

// Estrellas de la reseña, grabadas como el resto del billete: llenas en tinta, vacías en contorno.

const PATH = "M12 2.6l2.82 6.03 6.6.78-4.88 4.52 1.3 6.53L12 17.2l-5.84 3.26 1.3-6.53L2.58 9.4l6.6-.78z";

/** `fill`: 1 llena, 0.5 media (mitad izquierda en tinta), 0 vacía. */
export function Star({ filled, fill, size = 18 }) {
  const f = fill !== undefined ? fill : filled ? 1 : 0;
  const id = useId().replace(/:/g, "");
  return (
    <svg className={`star ${f >= 1 ? "is-filled" : ""}`} width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {f > 0 && f < 1 && (
        <defs>
          <clipPath id={`half-${id}`}>
            <rect x="0" y="0" width={24 * f} height="24" />
          </clipPath>
        </defs>
      )}
      {f > 0 && f < 1 && <path d={PATH} fill="currentColor" clipPath={`url(#half-${id})`} />}
      <path d={PATH} fill={f >= 1 ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Solo lectura, en medias estrellas: 4,5 se ve cuatro y media. */
export function StarRow({ value, size }) {
  const v = Math.round(value * 2) / 2;
  const label = v.toLocaleString("es-CO", { maximumFractionDigits: 1 });
  return (
    <span className="star-row" role="img" aria-label={`${label} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <Star key={n} fill={v >= n ? 1 : v >= n - 0.5 ? 0.5 : 0} size={size} />
      ))}
    </span>
  );
}
