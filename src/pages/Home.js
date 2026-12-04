import { useCallback, useEffect, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import "@fontsource-variable/archivo/wdth";
import "@fontsource-variable/big-shoulders-display";
import "../styles/billete.css";
import { SERIES } from "../data/catalog";
import { COFFEE_RECIPES } from "../data/coffeeRecipes";
import SerieHero from "../components/billete/SerieHero";
import { readDraft } from "../components/billete/orderMemory";
import { track } from "../analytics";
import { HOME_META, SITE_NAME, SITE_URL, useDocumentMeta, useJsonLd } from "../seo";
import Reverso from "../components/billete/Reverso";
import Finca from "../components/billete/Finca";
import SerieEspecial from "../components/billete/SerieEspecial";
import Viaje from "../components/billete/Viaje";
import Resenas from "../components/billete/Resenas";
import { MobileOrderBar, RecetarioBand, SiteFooter, SiteHeader } from "../components/billete/Chrome";

// Abre con el lote 01 (Honey): el más pedido y el de precio de entrada.
// Si la pestaña se recargó (p. ej. al volver de WhatsApp), vuelve al lote que se estaba eligiendo.
const DEFAULT_SERIE = "honey";
// En /cafe/<lote> manda el enlace; en la portada, el lote que se estaba eligiendo antes de recargar.
const initialSerie = (lote) => {
  if (lote && SERIES.some((s) => s.id === lote)) return lote;
  const d = readDraft();
  return d && SERIES.some((s) => s.id === d.serieId) ? d.serieId : DEFAULT_SERIE;
};

/** Título y descripción de la página de un lote (/cafe/<lote>). */
const lotMeta = (s) => ({
  title: `Café ${s.name}${s.limited ? " · edición limitada" : ""} | ${SITE_NAME}`,
  description: s.limited
    ? `${s.line} ${s.origin} Bolsa de ${s.sizes[0].label}, en grano o molido a pedido. Envíos a toda Colombia.`
    : `${s.line} Café de especialidad ${s.name}, variedad Castillo, de nuestra finca en Mistrató, Risaralda. Perfil: ${s.perfil}. En grano o molido a pedido, envíos a toda Colombia.`,
  path: `/cafe/${s.id}`,
});

// Cada proceso como producto con su rango de precios real (del catálogo), para resultados enriquecidos.
const PRODUCTS_LD = {
  "@context": "https://schema.org",
  "@graph": SERIES.map((s) => ({
    "@type": "Product",
    "@id": `${SITE_URL}/#cafe-${s.id}`,
    name: `Café ${s.name} · ${SITE_NAME}`,
    description: s.limited
      ? `${s.line} ${s.origin}`
      : `${s.line} Café de especialidad variedad Castillo, tostión media, de Mistrató, Risaralda. Perfil: ${s.perfil}. Notas: ${s.notas}.`,
    ...(s.image ? { image: SITE_URL + s.image.src } : {}),
    brand: { "@type": "Brand", name: SITE_NAME },
    category: "Café de especialidad",
    offers: {
      "@type": "AggregateOffer",
      priceCurrency: "COP",
      lowPrice: Math.min(...s.sizes.map((z) => z.price)),
      highPrice: Math.max(...s.sizes.map((z) => z.price)),
      offerCount: s.sizes.length,
      url: `${SITE_URL}/cafe/${s.id}`,
      seller: { "@id": `${SITE_URL}/#organizacion` },
    },
  })),
};

function Home() {
  const { lote } = useParams();
  const validLote = !lote || SERIES.some((s) => s.id === lote);
  // `source` distingue teclado de puntero: con teclado el cambio de lote no se anima.
  const [selection, setSelection] = useState(() => ({ id: initialSerie(lote), source: "pointer" }));
  // El enlace sigue al lote elegido (sin recargar ni mover la página): así se puede compartir tal cual.
  const [linked, setLinked] = useState(Boolean(lote) && validLote);
  const active = selection.id;
  const setActive = useCallback((id, source = "pointer") => {
    setSelection({ id, source });
    setLinked(true);
    track("select_lote", { lote: id, metodo: source === "keyboard" ? "teclado" : "puntero" });
  }, []);
  useEffect(() => {
    if (!linked || !validLote) return;
    const path = `/cafe/${active}`;
    if (window.location.pathname !== path) {
      window.history.replaceState(window.history.state, "", path + window.location.search + window.location.hash);
    }
  }, [active, linked, validLote]);
  const activeSerie = SERIES.find((s) => s.id === active);
  useDocumentMeta(linked ? lotMeta(activeSerie) : HOME_META);
  useJsonLd("ld-productos", PRODUCTS_LD);
  const [order, setOrder] = useState(null);
  const serie = SERIES.find((s) => s.id === active);
  const onOrderChange = useCallback((o) => setOrder(o), []);

  if (!validLote) return <Navigate to="/" replace />;

  return (
    <div className="bt" data-ink={serie.ink}>
      <SiteHeader />
      <main>
        <SerieHero active={active} source={selection.source} onSelect={setActive} onOrderChange={onOrderChange} />
        {/* La prueba va junto a la decisión; el origen se cuenta de corrido: finca y viaje seguidos */}
        <Resenas />
        <Reverso active={active} onSelect={setActive} />
        <Finca />
        <Viaje />
        <SerieEspecial />
        <RecetarioBand count={COFFEE_RECIPES.length} />
      </main>
      <SiteFooter />
      <MobileOrderBar serie={serie} order={order} />
    </div>
  );
}

export default Home;
