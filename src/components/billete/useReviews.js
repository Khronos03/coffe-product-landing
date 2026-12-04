// Reseñas aprobadas: una sola consulta por visita, compartida por el billete y la sección.
import { useEffect, useState } from "react";

export const MIN_TO_SHOW = 3;
let request = null;

// Una respuesta con otra forma (proxy, versión distinta del API) no debe tumbar la página:
// solo pasan reseñas con calificación y comentario, y el promedio tiene que ser un número.
function normalize(d) {
  if (!d || typeof d !== "object" || !Array.isArray(d.reviews)) return null;
  const reviews = d.reviews.filter(
    (r) => r && Number.isFinite(Number(r.rating)) && typeof r.comment === "string" && r.comment.trim()
  );
  const average = Number(d.average);
  const count = Number(d.count);
  if (!Number.isFinite(average) || !Number.isFinite(count)) return null;
  return { ...d, reviews, average, count };
}

function load() {
  if (!request) {
    request = fetch("/api/resenas")
      .then((r) => (r.ok ? r.json() : null))
      .then(normalize)
      .catch(() => null);
  }
  return request;
}

/** null mientras carga o si no hay suficientes reseñas para mostrar. */
export function useReviews() {
  const [data, setData] = useState(null);
  useEffect(() => {
    let alive = true;
    load().then((d) => alive && setData(d && d.count >= MIN_TO_SHOW ? d : null));
    return () => {
      alive = false;
    };
  }, []);
  return data;
}

export const formatAverage = (n) => n.toLocaleString("es-CO", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
