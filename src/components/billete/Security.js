// Primitivas de impresión de seguridad: medallón y campos de trazos geométricos (los de la
// etiqueta impresa) y bordes de microtexto. Todo es SVG generado una sola vez
// (sin imágenes), así el billete se ve completo aunque la red sea lenta.

import { memo, useId } from "react";

const round = (n) => Math.round(n * 100) / 100;

// ── Trazos geométricos ───────────────────────────────────────────────────
// Los mismos de la etiqueta impresa: greca escalonada, chevrones, cajas con punto, espirales
// cuadradas, barras y arcos, apilados como las terrazas de una pirámide. Solo trazo y en la tinta
// del lote; sin figuras ni símbolos, y sin atribuirlos a ningún pueblo.

/** Greca escalonada continua de ancho w con base en y: n escalones, paso st. Período (n+1)·2·st. */
function stepFret(w, y, st, n) {
  let d = `M0 ${y}`;
  let x = 0;
  while (x < w) {
    for (let i = 0; i < n && x < w; i++) {
      d += `h${st}v${-st}`;
      x += st;
    }
    d += `h${st}`;
    x += st;
    for (let i = 0; i < n && x < w; i++) {
      d += `v${st}h${st}`;
      x += st;
    }
    d += `h${st}`;
    x += st;
  }
  return d;
}

// Franjas de un tile de 96 de ancho: cada período divide 96, así el patrón se repite sin cortes.
const BANDS = {
  // doble zigzag
  chev: (y, h) => {
    let d = "";
    [0, h * 0.42].forEach((o) => {
      d += `M0 ${round(y + h * 0.58 + o * 0)}`;
      for (let x = 0, k = 0; x < 96; x += 6, k++) d += `L${x + 6} ${round(y + o * 0.6 + (k % 2 ? 0 : h * 0.58))}`;
    });
    return d;
  },
  // cajas con cuadro y con punto, alternadas, entre dos filetes (el punto se dibuja como cuadro chico)
  box: (y, h) => {
    const b = h * 0.66;
    const m = (h - b) / 2;
    let d = `M0 ${y}H96M0 ${y + h}H96`;
    for (let x = 2, k = 0; x < 96; x += 16, k++) {
      d += `M${round(x + 3)} ${round(y + m)}h${round(b)}v${round(b)}h${round(-b)}Z`;
      const c = b * 0.34;
      const cx = x + 3 + b / 2;
      const cy = y + h / 2;
      if (k % 2) d += `M${round(cx - c / 2)} ${round(cy - c / 2)}h${round(c)}v${round(c)}h${round(-c)}Z`;
      else d += `M${round(cx - 0.6)} ${round(cy)}h1.2`;
    }
    return d;
  },
  // espirales cuadradas separadas por barras
  spiral: (y, h) => {
    const u = h / 5;
    let d = "";
    for (let x = 0; x < 96; x += 16) {
      const ox = x + 2;
      d += `M${round(ox + 2 * u)} ${round(y + 2.5 * u)}h${round(u)}v${round(-u)}h${round(-2 * u)}v${round(3 * u)}h${round(3 * u)}v${round(-4.5 * u)}h${round(-4 * u)}v${round(5 * u)}`;
      d += `M${x + 15} ${y}v${h}`;
    }
    return d;
  },
  // greca de llave
  key: (y, h) => stepFret(96, y + h, h / 3, 2),
  // grupos de barras verticales y horizontales alternados
  bars: (y, h) => {
    let d = "";
    for (let x = 0, k = 0; x < 96; x += 12, k++) {
      const fs = k % 2 ? [0.2, 0.5, 0.8] : [0.2, 0.4, 0.6, 0.8];
      for (const f of fs) d += k % 2 ? `M${x + 1} ${round(y + h * f)}h10` : `M${round(x + 1 + 10 * f)} ${y}v${h}`;
    }
    return d;
  },
  // arcos
  arch: (y, h) => {
    const wd = 10;
    const r = wd / 2;
    let d = "";
    for (let x = 3; x < 96; x += 16) d += `M${x} ${y + h}V${y + r}A${r} ${r} 0 0 1 ${x + wd} ${y + r}V${y + h}`;
    return d;
  },
};

const BAND_H = 12;
const BAND_GAP = 7;
const ORDER = ["spiral", "chev", "box", "key", "bars", "arch"];
// Tile de terrazas: seis franjas con un filete entre cada una.
const TILE_H = ORDER.length * (BAND_H + BAND_GAP);
const TERRACE_PATH = ORDER.map((k, i) => {
  const y = i * (BAND_H + BAND_GAP) + BAND_GAP / 2;
  return BANDS[k](y, BAND_H) + `M0 ${round(y + BAND_H + BAND_GAP / 2)}H96`;
}).join("");

/**
 * Campo de trazos: franjas de motivos apiladas que llenan su contenedor sin deformarse.
 * Hereda el color (currentColor); la opacidad la pone el CSS de cada superficie.
 * `scale` agranda el dibujo sin cambiar el grosor del trazo.
 */
export const Terraces = memo(function Terraces({ className = "", scale = 1 }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width="100%" height="100%" aria-hidden="true" focusable="false">
      <defs>
        <pattern
          id={`tr-${id}`}
          width={96 * scale}
          height={TILE_H * scale}
          patternUnits="userSpaceOnUse"
          viewBox={`0 0 96 ${TILE_H}`}
        >
          <path
            d={TERRACE_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth={1 / scale}
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#tr-${id})`} />
    </svg>
  );
});

/** Una sola franja de motivos a lo ancho (greca, cajas o chevrones), como borde de sección. */
export const FretBand = memo(function FretBand({ kind = "key", className = "", weight = 1.4 }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width="100%" height={BAND_H + 2} aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`fb-${id}`} width="96" height={BAND_H + 2} patternUnits="userSpaceOnUse">
          <path d={BANDS[kind](1, BAND_H)} fill="none" stroke="currentColor" strokeWidth={weight} strokeLinejoin="miter" />
        </pattern>
      </defs>
      <rect width="100%" height={BAND_H + 2} fill={`url(#fb-${id})`} />
    </svg>
  );
});

// Medallón (reemplaza la roseta de guilloche, igual que en la etiqueta): anillos concéntricos de
// greca escalonada polar, cajas con punto en la segunda tinta, doble chevrón y rombos escalonados.
const TAU = Math.PI * 2;
const C = 120;
const P = (r, a) => `${round(C + r * Math.sin(a))} ${round(C - r * Math.cos(a))}`;

function polarFret(ro, ri, N) {
  const rm = (ro + ri) / 2;
  let d = "";
  for (let k = 0; k < N; k++) {
    const a0 = (k * TAU) / N;
    const a1 = ((k + 0.33) * TAU) / N;
    const a2 = ((k + 0.66) * TAU) / N;
    const a3 = ((k + 1) * TAU) / N;
    d += (k ? "L" : "M") + P(ro, a0) + "L" + P(ro, a1) + "L" + P(rm, a1) + "L" + P(rm, a2) + "L" + P(ri, a2) + "L" + P(ri, a3) + "L" + P(ro, a3);
  }
  return d + "Z";
}
function chevRing(ra, rb, N) {
  let d = "";
  for (let k = 0; k <= N; k++) d += (k ? "L" : "M") + P(k % 2 ? rb : ra, (k * TAU) / N);
  return d;
}
function steppedRhombus(r) {
  const n = 4;
  const st = round(r / n);
  let p = `M${C} ${round(C - r)}`;
  for (let i = 0; i < n; i++) p += `h${st}v${st}`;
  for (let i = 0; i < n; i++) p += `v${st}h${-st}`;
  for (let i = 0; i < n; i++) p += `h${-st}v${-st}`;
  for (let i = 0; i < n; i++) p += `v${-st}h${st}`;
  return p + "Z";
}
const BOXES = Array.from({ length: 28 }, (_, k) => {
  const a = ((k + 0.5) * TAU) / 28;
  return { x: round(C + 84 * Math.sin(a)), y: round(C - 84 * Math.cos(a)), deg: round((a * 180) / Math.PI) };
});
const MEDAL = {
  fretOuter: polarFret(110, 98, 40),
  fretInner: polarFret(57, 49, 28),
  chevA: chevRing(74, 66, 48),
  chevB: chevRing(68, 60, 48),
  rhombi: [40, 28, 16].map(steppedRhombus).join(""),
};

export const Rosette = memo(function Rosette({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeLinejoin="miter">
        <circle cx={C} cy={C} r="116" strokeWidth="0.9" />
        <circle cx={C} cy={C} r="113" strokeWidth="0.45" />
        <path d={MEDAL.fretOuter} strokeWidth="0.7" />
        <circle cx={C} cy={C} r="94" strokeWidth="0.45" opacity="0.7" />
        <g stroke="var(--ink2, currentColor)" opacity="0.8">
          {BOXES.map((b, i) => (
            <g key={i} transform={`rotate(${b.deg} ${b.x} ${b.y})`}>
              <rect x={b.x - 4} y={b.y - 4} width="8" height="8" strokeWidth="0.6" />
              <circle cx={b.x} cy={b.y} r="1.1" fill="var(--ink2, currentColor)" stroke="none" />
            </g>
          ))}
        </g>
        <circle cx={C} cy={C} r="77" strokeWidth="0.45" opacity="0.7" />
        <path d={MEDAL.chevA} strokeWidth="0.6" />
        <path d={MEDAL.chevB} strokeWidth="0.45" opacity="0.7" />
        <path d={MEDAL.fretInner} strokeWidth="0.6" />
        <path d={MEDAL.rhombi} strokeWidth="0.6" />
      </g>
    </svg>
  );
});

/** Aro de greca escalonada fina, para el borde interior de los medallones del viaje. */
const RING = polarFret(116, 104, 30);
export const FretRing = memo(function FretRing({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 240 240" aria-hidden="true" focusable="false">
      <path d={RING} fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="miter" />
    </svg>
  );
});

/**
 * Campo del fondo de color (antes ondas de guilloche): ahora las terrazas de trazos geométricos.
 * Se conserva el nombre para que todas las páginas lo hereden sin cambios.
 */
export const WaveField = memo(function WaveField({ className = "" }) {
  return <Terraces className={className} scale={1.5} />;
});

/**
 * Línea de microtexto: el texto repetido en letra diminuta que bordea los
 * impresos de seguridad. Decorativo para lectores de pantalla.
 */
export function Microtext({ text, className = "" }) {
  const id = useId().replace(/:/g, "");
  const unit = `${text} · `;
  const w = Math.round(unit.length * 4.1);
  return (
    <svg className={className} height="8" width="100%" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={`mt-${id}`} width={w} height="8" patternUnits="userSpaceOnUse">
          <text
            x="0"
            y="6"
            fontSize="5.6"
            textLength={w}
            lengthAdjust="spacingAndGlyphs"
            fill="currentColor"
            className="microtext-glyphs"
          >
            {unit}
          </text>
        </pattern>
      </defs>
      <rect width="100%" height="8" fill={`url(#mt-${id})`} />
    </svg>
  );
}

/** Perforación: línea de troquel con agujeros, la frontera del desprendible. */
export function Perforation({ vertical = false, className = "" }) {
  return <div className={`perforation ${vertical ? "is-vertical" : ""} ${className}`} aria-hidden="true" />;
}

/** Estrella de cinco puntas para el distintivo del lote preferido. Decorativa. */
export function Star({ className = "" }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 2.5l2.94 6.1 6.7.8-4.95 4.6 1.3 6.62L12 17.33l-5.99 3.29 1.3-6.62L2.36 9.4l6.7-.8z"
      />
    </svg>
  );
}
