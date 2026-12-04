// Catálogo de Cumbre Café. Fuente única de productos, precios y procesos
// para la home. Los precios vienen del catálogo vigente del productor.

import honey440 from "../assets/packs/honey-440.webp";
import honey880 from "../assets/packs/honey-880.webp";
import lavado440 from "../assets/packs/lavado-440.webp";
import lavado880 from "../assets/packs/lavado-880.webp";
import natural440 from "../assets/packs/natural-440.webp";
import natural880 from "../assets/packs/natural-880.webp";
import pina440 from "../assets/packs/pina-whisky-440.webp";
import pina880 from "../assets/packs/pina-whisky-880.webp";
import cuarteron440 from "../assets/packs/cuarteron-440.webp";
import cuarteron880 from "../assets/packs/cuarteron-880.webp";
import drips440 from "../assets/packs/drips-440.webp";
import drips880 from "../assets/packs/drips-880.webp";

import PRICES from "./prices.json";

export const WHATSAPP_NUMBER = "573216363596";

/** Opciones de un producto con su etiqueta y precio desde prices.json (fuente única). */
const opts = (product, ids) =>
  ids.map((id) => {
    const it = PRICES.items[`${product}:${id}`];
    return { id, label: it.option, price: it.price };
  });

export const ORIGIN = {
  finca: "Mistrató, Risaralda",
  altitud: "1.950 m s.n.m.",
  variedad: "Castillo",
  tostion: "Tostión media",
  anos: "+45 años",
};

// Condiciones de compra confirmadas por el productor. Se muestran junto al botón de pedido.
export const ORDER_TERMS = {
  pago: "Bancolombia, Llave, Nequi o contra entrega",
  entrega: "3 a 5 días hábiles, a toda Colombia",
  tostion: "Tostamos cada semana",
};

export const GRIND_OPTIONS = Object.entries(PRICES.grinds).map(([id, g]) => ({ id, label: g.label }));

const img = (w440, w880) => ({
  src: w440,
  srcSet: `${w440} 440w, ${w880} 880w`,
});

/**
 * Cada proceso es un "billete" de la serie. `ink` define la tinta que
 * pinta su región de la página (ver styles/billete.css).
 */
export const SERIES = [
  {
    id: "honey",
    serial: "01",
    ink: "honey",
    name: "Honey",
    lot: "Honey",
    // Distintivo de la serie: solo un lote lo lleva.
    badge: "El más pedido",
    line: "El grano se seca con su propio mucílago, la miel del fruto.",
    perfil: "Panela y miel",
    notas: "Caña de azúcar, apanelado, dulzor natural",
    image: img(honey440, honey880),
    imageAlt: "Bolsa kraft de Cumbre Café, proceso Honey, con colibrí ilustrado",
    sizes: opts("honey", ["250", "350", "454"]),
    protocol: {
      summary:
        "Despulpamos la cereza y dejamos el mucílago pegado al grano durante el secado. Esa capa de azúcares del fruto es la que lleva a la taza el dulzor de panela.",
      steps: [
        ["Recolección", "Solo cerezas maduras, seleccionadas a mano."],
        ["Despulpado", "Se retira la cáscara y se conserva el mucílago sobre el grano."],
        ["Secado", "El grano se seca al sol con su mucílago, volteándolo a diario."],
        ["Reposo y trilla", "Reposa en pergamino y se trilla antes de tostar."],
      ],
    },
  },
  {
    id: "lavado",
    serial: "02",
    ink: "lavado",
    name: "Lavado",
    lot: "Lavado",
    line: "Limpio, claro y frutal.",
    perfil: "Frutos rojos",
    notas: "Caña de azúcar, caramelo, moras, arándanos",
    image: img(lavado440, lavado880),
    imageAlt: "Bolsa kraft de Cumbre Café, proceso Lavado",
    sizes: opts("lavado", ["250", "350", "454"]),
    protocol: {
      summary:
        "Retiramos toda la pulpa y el mucílago con agua limpia antes de secar. Sin restos del fruto, la taza queda definida: acidez brillante y frutos rojos.",
      steps: [
        ["Recolección", "Cerezas maduras seleccionadas a mano."],
        ["Despulpado", "Se retiran la cáscara y la pulpa."],
        ["Fermentación y lavado", "El mucílago se fermenta y se lava con agua limpia."],
        ["Secado", "Secado solar uniforme hasta la humedad justa."],
      ],
    },
  },
  {
    id: "natural",
    serial: "03",
    ink: "natural",
    name: "Natural",
    lot: "Natural",
    line: "Secado en cereza: dulzor profundo, cuerpo denso.",
    perfil: "Frutos rojos y vino",
    notas: "Frutos rojos, vino, dulzor profundo",
    image: img(natural440, natural880),
    imageAlt: "Bolsa blanca de Cumbre Café, proceso Natural, con flores moradas y colibrí",
    sizes: opts("natural", ["250", "350", "454"]),
    protocol: {
      summary:
        "La cereza se seca entera, con toda su pulpa, durante semanas al sol. El grano absorbe el fruto: por eso aparecen notas a vino y frutos rojos.",
      steps: [
        ["Recolección", "Solo cerezas en su punto justo de dulzura."],
        ["Secado en cereza", "El fruto entero se seca al sol sin retirar la pulpa."],
        ["Volteo constante", "Se voltea varias veces al día para secar parejo."],
        ["Trilla", "Se retira la cáscara seca y queda el grano."],
      ],
    },
  },
  {
    id: "pina-whisky",
    serial: "04",
    ink: "pina",
    name: "Piña-Whisky",
    lot: "Piña-Whisky",
    line: "Fermentado con piña de verdad en nuestra finca.",
    perfil: "Piña y whisky",
    notas: "Piña y whisky; perfil audaz y complejo",
    image: img(pina440, pina880),
    imageAlt: "Bolsa blanca de Cumbre Café Piña Whiskey con piña y barril ilustrados",
    sizes: opts("pina-whisky", ["250", "350", "454"]),
    protocol: {
      summary:
        "Fermentamos el café con piña de verdad, en nuestro propio beneficio: no es una infusión. Es el protocolo que diseñamos en la finca y el lote que solo puede salir de ella.",
      steps: null,
      ownProtocol: true,
    },
  },
  {
    // Edición limitada: no es de la finca. Lote pequeño comprado en pergamino a otro productor;
    // lo trillamos y lo tostamos nosotros. En 250 g y 454 g. Notas de taza: pendientes de catación.
    id: "geisha",
    serial: "05",
    ink: "geisha",
    name: "Geisha",
    lot: "Geisha",
    limited: true,
    line: "La variedad más buscada del café de especialidad, en una edición pequeña.",
    origin: "Lote pequeño de otro productor, que trillamos y tostamos nosotros.",
    issuer: "Edición limitada",
    micro: "CUMBRE CAFÉ EDICIÓN LIMITADA SERIE 05 GEISHA LAVADO 250 G 454 G",
    stamp: ["Edición limitada", "Serie 05 · Geisha lavado"],
    perfil: "Edición limitada",
    fields: [
      ["Variedad", "Geisha"],
      ["Proceso", "Lavado"],
      ["Tostión", "Media"],
      ["Bolsa", "250 / 454 g"],
    ],
    image: null,
    imageAlt: "",
    sizes: opts("geisha", ["250", "454"]),
    protocol: {
      summary:
        "No es de nuestra finca: es un lote pequeño de Geisha lavado que compramos en pergamino a otro productor. Lo trillamos y lo tostamos nosotros, en tandas pequeñas, y se vende hasta que se acabe.",
      steps: [
        ["Lote elegido", "Geisha lavado, comprado en pergamino a otro productor."],
        ["Trilla", "Lo trillamos nosotros justo antes de tostar."],
        ["Tostión", "Tostión media, en tandas pequeñas."],
        ["Molienda", "En grano o molido para tu método."],
      ],
    },
  },
];

export const SPECIAL_SERIES = [
  {
    id: "cuarteron",
    name: "Cuarterón 5 lb",
    line: "Formato familiar, en Honey o Lavado.",
    image: img(cuarteron440, cuarteron880),
    imageAlt: "Bolsa grande de 5 libras de Cumbre Café",
    options: opts("cuarteron", ["honey", "lavado"]),
    grind: true,
  },
  {
    id: "drips",
    name: "Drips",
    line: "Sachets de una porción, sellados herméticamente. Café Lavado.",
    image: img(drips440, drips880),
    imageAlt: "Bolsa con sachets drip de café, con el logo de Cumbre Café",
    options: opts("drips", ["unidad", "caja10"]),
    defaultOption: "caja10",
  },
];

export const GIFTS = [
  {
    id: "kit",
    name: "Kit Honey & Lavado",
    line: "Los dos procesos en caja lista para regalar.",
    pair: ["honey", "lavado"],
    options: opts("kit", ["2x250", "2x454"]),
  },
  {
    id: "caja-drips",
    name: "Caja de drips + taza",
    line: "20 porciones individuales y una taza, para regalar o compartir.",
    pair: ["drips"],
    options: opts("caja-drips", ["x20"]),
  },
];

export const formatCOP = (n) => "$" + n.toLocaleString("es-CO").replace(/,/g, ".");

export const whatsappUrl = (lines) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;

export const imageFor = (id) =>
  (SERIES.find((s) => s.id === id) || SPECIAL_SERIES.find((s) => s.id === id)).image;
