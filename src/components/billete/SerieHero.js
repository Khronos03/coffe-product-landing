// Primera pantalla: un billete de la serie, a gran escala, con su desprendible.

import { useRef } from "react";
import { ORIGIN, SERIES, formatCOP, whatsappUrl } from "../../data/catalog";
import { Microtext, Perforation, Rosette, Star, WaveField } from "./Security";
import OrderStub from "./OrderStub";
import { StarRow } from "./Stars";
import { formatAverage, useReviews } from "./useReviews";
import { ONLINE_PAYMENTS } from "../../cart";
import { useAvailability } from "../../availability";

export default function SerieHero({ active, source = "pointer", onSelect, onOrderChange }) {
  const reviews = useReviews();
  const isOut = useAvailability();
  const tabRefs = useRef([]);
  const serie = SERIES.find((s) => s.id === active);
  const index = SERIES.indexOf(serie);

  const onKeyDown = (e) => {
    const keys = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next = null;
    if (keys[e.key]) next = (index + keys[e.key] + SERIES.length) % SERIES.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = SERIES.length - 1;
    if (next === null) return;
    e.preventDefault();
    onSelect(SERIES[next].id, "keyboard");
    tabRefs.current[next] && tabRefs.current[next].focus();
  };

  // El lote nuevo entra de inmediato (sin esperar la salida del anterior), con una animación CSS
  // keyed por lote (antes framer-motion: 40 KB gz en la home por una sola entrada).
  // Teclado: cambio instantáneo. Movimiento reducido: solo opacidad (en billete.css).
  const entering = source !== "keyboard";

  return (
    <section className="serie-field" id="serie" aria-label="Serie de lotes">
      <span id="section1" className="anchor-alias" aria-hidden="true" />
      <span id="section2" className="anchor-alias" aria-hidden="true" />
      <WaveField className="field-waves" />

      <div className="serie-inner">
        <div className="serie-tabs" role="tablist" aria-label="Elige el proceso" onKeyDown={onKeyDown}>
          {SERIES.map((s, i) => (
            <button
              key={s.id}
              ref={(el) => (tabRefs.current[i] = el)}
              role="tab"
              id={`tab-${s.id}`}
              aria-selected={s.id === active}
              aria-controls="billete-panel"
              tabIndex={s.id === active ? 0 : -1}
              className={`serie-tab ${isOut(s.id) ? "is-out" : ""}`}
              data-ink={s.ink}
              onClick={(e) => onSelect(s.id, e.detail === 0 ? "keyboard" : "pointer")}
            >
              <span className="serie-tab-num">{s.serial}</span>
              <span className="serie-tab-text">
                <span className="serie-tab-name">{s.name}</span>
                <span className="serie-tab-meta">
                  {isOut(s.id) ? "Agotado por ahora" : `${s.perfil} · ${formatCOP(s.sizes[0].price)}`}
                </span>
                {isOut(s.id) && (
                  <span className="serie-tab-out">, agotado</span>
                )}
              </span>
              {s.badge && (
                <>
                  <Star className="serie-tab-star" />
                  <span className="sr-only">, {s.badge.toLowerCase()}</span>
                </>
              )}
            </button>
          ))}
        </div>

        <article className="billete" id="billete-panel" role="tabpanel" aria-labelledby={`tab-${serie.id}`}>
          <div className="billete-body">
            <Microtext className="billete-micro" text={serie.micro || "CUMBRE CAFÉ MISTRATÓ RISARALDA 1950 MSNM CASTILLO"} />
            <div className="billete-issuer">
              <span>Cumbre Café</span>
              <span className="billete-issuer-mid">{serie.issuer || "Café de especialidad de la finca"}</span>
              <span>Serie {serie.serial}</span>
            </div>

            <div className={`billete-main ${entering ? "is-entering" : ""}`} key={serie.id}>
                <div className="billete-copy">
                  <div className="billete-serial-row">
                    <p className="billete-serial" aria-hidden="true">
                      {serie.serial}
                    </p>
                    {serie.limited && (
                      <p className="billete-badge is-limited">Edición limitada</p>
                    )}
                    {serie.badge && (
                      <p className="billete-badge">
                        <Star className="billete-badge-star" />
                        <span className="billete-badge-lead">{serie.badge.split(" ")[0]} </span>
                        {serie.badge.split(" ").slice(1).join(" ")}
                      </p>
                    )}
                  </div>
                  <h1 className="billete-name">
                    <span className="sr-only">Cumbre Café, café de especialidad de Mistrató. Lote </span>
                    {serie.lot}
                  </h1>
                  <p className="billete-line">{serie.line}</p>
                  <p className="billete-origin">
                    {serie.origin ||
                      "De nuestra finca familiar en Mistrató, Risaralda: lo vendemos directo, sin intermediarios."}
                  </p>

                </div>

                <div className={`billete-vignette ${serie.image ? "" : "is-bare"}`}>
                  <Rosette className="billete-rosette" />
                  <span className="stamp stamp-mini" aria-hidden="true">
                    {serie.stamp ? serie.stamp[0] : "Lote de la finca"}
                  </span>
                  {serie.image ? (
                  <img
                    className="billete-pack"
                    src={serie.image.src}
                    srcSet={serie.image.srcSet}
                    sizes="(max-width: 767px) 34vw, 260px"
                    alt={serie.imageAlt}
                    width="440"
                    height="800"
                    fetchpriority="high"
                    decoding="async"
                  />
                  ) : (
                    // Sin foto de la bolsa todavía: el medallón lleva el número de la serie
                    <span className="billete-vignette-mark" aria-hidden="true">
                      <span>{serie.serial}</span>
                      {serie.lot}
                    </span>
                  )}
                </div>
                <div className="billete-specs">
                    <dl className="billete-fields">
                      {(
                        serie.fields || [
                          ["Perfil", serie.perfil],
                          ["Variedad", ORIGIN.variedad],
                          ["Altitud", ORIGIN.altitud],
                          ["Tostión", "Media"],
                        ]
                      ).map(([dt, dd]) => (
                        <div key={dt}>
                          <dt>{dt}</dt>
                          <dd>{dd}</dd>
                        </div>
                      ))}
                      {serie.notas && (
                        <div className="is-wide">
                          <dt>Notas</dt>
                          <dd>{serie.notas}</dd>
                        </div>
                      )}
                    </dl>
                    <p className="billete-links">
                      {reviews && !serie.limited && (
                        <a className="billete-reviews" href="#resenas">
                          <StarRow value={reviews.average} size={15} />
                          <span>
                            {formatAverage(reviews.average)} · {reviews.count} reseñas de la tienda
                          </span>
                        </a>
                      )}
                      <a className="billete-more" href="#proceso">
                        Cómo se hace este café
                      </a>
                      <a
                        className="billete-more"
                        href={whatsappUrl(["¡Hola, Cumbre Café! ¿Me ayudan a elegir mi café?", "Lo preparo en: "])}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-source="ayuda_elegir"
                      >
                        ¿No sabes cuál? Te ayudamos
                      </a>
                    </p>
                </div>
            </div>

            <div className="billete-foot">
              <span>{serie.limited ? "Tostado por Cumbre Café" : ORIGIN.finca}</span>
              <span>{serie.limited ? "Hasta agotar existencias" : "Venta directa del productor"}</span>
            </div>
            <Microtext className="billete-micro" text={`CAFÉ DE ORIGEN COLOMBIANO ${ONLINE_PAYMENTS ? "PAGO EN LÍNEA O POR WHATSAPP" : "PEDIDOS POR WHATSAPP"} ENVÍO A TODA COLOMBIA`} />
          </div>

          <Perforation vertical className="billete-perf" />

          <OrderStub serie={serie} idPrefix="serie" onOrderChange={onOrderChange} />
        </article>
      </div>
    </section>
  );
}
