// Productos agotados de la tienda, según el panel (Disponibilidad en la tienda).
// La tienda nunca se rompe por esto: si el panel no responde, todo se vende normal.

const TIMEOUT_MS = 6000;
const KEY = /^[a-z][a-z-]{1,30}$/;

/** Grupo de la tienda al que pertenece un sku: "natural:454" → "natural". */
const groupOf = (sku) => String(sku || "").split(":")[0];

async function fetchUnavailable(env = process.env, fetchImpl = fetch) {
  if (!env.ADMIN_API_URL) return null;
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), TIMEOUT_MS);
  try {
    const res = await fetchImpl(`${env.ADMIN_API_URL.replace(/\/$/, "")}/api/store/availability`, {
      headers: { Accept: "application/json" },
      signal: ctrl.signal,
    });
    if (!res.ok) return null;
    const data = await res.json();
    return (Array.isArray(data.unavailable) ? data.unavailable : []).map(String).filter((k) => KEY.test(k));
  } catch (err) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

module.exports = { fetchUnavailable, groupOf };
