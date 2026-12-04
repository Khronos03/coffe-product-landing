// Productos agotados (los pausa el dueño en el panel). Una sola consulta por visita.
// Si no hay respuesta, nada aparece agotado: la tienda nunca deja de vender por esto.

import { useEffect, useState } from "react";

let request = null;
const load = () => {
  if (!request) {
    request = fetch("/api/disponibilidad")
      .then((r) => (r.ok ? r.json() : { unavailable: [] }))
      .then((d) => new Set(Array.isArray(d.unavailable) ? d.unavailable : []))
      .catch(() => new Set());
  }
  return request;
};

const EMPTY = new Set();

/** Grupo de la tienda de un producto o sku: "natural:454" → "natural". */
export const groupOf = (key) => String(key || "").split(":")[0];

/** Devuelve `isOut(clave o sku)`. */
export function useAvailability() {
  const [out, setOut] = useState(EMPTY);
  useEffect(() => {
    let alive = true;
    load().then((s) => alive && setOut(s));
    return () => {
      alive = false;
    };
  }, []);
  return (key) => out.has(groupOf(key));
}
