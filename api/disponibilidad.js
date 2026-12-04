// GET /api/disponibilidad — qué productos están agotados. Cacheado un minuto en el CDN de Vercel;
// si el panel no responde se contesta 503 (no se cachea) y la tienda vende todo normal.
const { fetchUnavailable } = require("./_lib/availability");

module.exports = async (req, res) => {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }
  const unavailable = await fetchUnavailable();
  if (unavailable === null) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(503).json({ unavailable: [] });
  }
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=600");
  return res.status(200).json({ unavailable });
};
