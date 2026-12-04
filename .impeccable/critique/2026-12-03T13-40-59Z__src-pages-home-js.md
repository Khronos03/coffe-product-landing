---
target: critique (portada con trazos)
p3_count: 17
url: "http://localhost:4181/"
pr: 
title: "Cumbre Café"
total_score: 25
max_score: 36
na_heuristics: 7
p0_count: 0
p1_count: 2
p2_count: 11
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":8,"score":2},{"n":9,"score":3},{"n":10,"score":3}]
target_identity: "file:/home/claude/site/src/pages/Home.js"
target_fingerprint: "sha256:e1607b508cd702a2408cc64ee7f1f9e1ce78a9e156a2b1ebaca1cdf217f579dc"
target_path: /home/claude/site/src/pages/Home.js
timestamp: 2026-12-03T13-40-59Z
slug: src-pages-home-js
---
Method: dual-agent (A: design review sub-agent · B: detector + browser sub-agent)

Target: portada (src/pages/Home.js), tras reemplazar guilloche y ondas por los trazos geométricos de la etiqueta. Modo Persuade. Build sin pago en línea (WhatsApp como camino principal).

| # | Heurística | Puntaje | Problema clave |
|---|---|---|---|
| 1 | Estado del sistema | 3 | Header dice "Pedido 1" pero la barra y el desprendible envían solo el producto actual (F1) |
| 2 | Lenguaje del usuario | 3 | Primera pantalla sin quién lo hace; "mucílago" sin explicar (F3, F17) |
| 3 | Control y libertad | 3 | Banner de cookies tapa el botón en celular (F7) |
| 4 | Consistencia | 2 | Dos modelos de pedido; bolsa Piña dice "infusionado"; franjas de greca leen como filete suelto (F1, F2, F15) |
| 5 | Prevención de errores | 3 | Se pueden perder productos del pedido (F1) |
| 6 | Reconocimiento | 3 | Perfil y precio de cada lote solo en la tabla, abajo (F9) |
| 7 | Flexibilidad | n/a | Página de venta |
| 8 | Estética y minimalismo | 2 | Trazos sobre el papel compiten con los campos; 7 capas de textura en el hero (F4, F5, F8, F12, F16) |
| 9 | Recuperación de errores | 3 | "8 productos distintos" sin salida (F27) |
| 10 | Ayuda | 3 | Ayuda para elegir solo al final (F28) |
| Total | | 25/36 (69 %) | Aceptable, al borde de Bueno |

Especificidad: muy propia. Trazos: suman como identidad (medallón, campo, sección oscura), restan como papel tapiz (sobre el papel del billete, franjas de sección tenues, franja doble en el viaje, medallón en celular). Detector: código de Home y componentes limpio (0). Página viva: 7 en escritorio / 5 en celular: 4-6 líneas con palabra suelta (reales, menores), nested-cards y rayado del talón (falsos positivos del sistema). Contraste: único caso bajo 4,5:1 son los nombres de las pestañas Lavado/Natural/Piña-Whisky cuando un trazo del campo pasa justo debajo (3,9-4,2:1).

Prioridades
1. [F1 P1] Dos modelos de pedido: "Pedir" (barra móvil) y "Pedir por WhatsApp" envían solo el producto actual aunque haya otros en el pedido -> harden
2. [F2 P1] Bolsa Piña-Whisky dice "INFUSIONADO" y "Whiskey" junto a "no es una infusión" -> clarify (imagen)
3. [F5/F4 P2] Trazos sobre el papel del billete compiten con los campos; hero con 7 texturas -> quieter
4. [F3 P2] Primera pantalla sin propuesta de valor del productor -> clarify
5. [F7/F8 P2] Celular: banner de cookies tapa el botón; medallón con sello encima de la bolsa -> adapt

Personas: Jordan (jerga, no sabe si "Pedir por WhatsApp" envía el pedido), Riley (pide Lavado y pierde el Honey del pedido; 4,5 se ve 5 estrellas), Casey (banner tapa el botón, 9.000 px), aficionado (Lavado vs Natural casi iguales, bolsas Honey y Lavado idénticas), quien regala (tarjetas desalineadas).

Since last run (2026-10-09): sello "PEDIDO ENVIADO" falso -> fixed ("Listo en WhatsApp"); molienda por defecto silenciosa -> fixed; viñetas provisionales en Finca -> fixed (foto real); "infusionado" en la bolsa -> still open (F2); precios Kit/Combo contradictorios -> unchecked; pestaña inicial Piña-Whisky -> fixed (abre en Honey).

All findings
| ID | P | H | Dónde | Qué | Arreglo |
|---|---|---|---|---|---|
| F1 | P1 | 4/5/1 | barra móvil, desprendible | Envían solo el producto actual con otros en el pedido | Con pedido abierto, enviar el pedido completo |
| F2 | P1 | 4 | bolsa Piña-Whisky | "Infusionado", "Whiskey" | Retocar render |
| F3 | P2 | 2 | primera pantalla | Sin quién lo produce | Línea de productor |
| F4 | P2 | 8 | hero | 7 capas de textura | Quitar trazos del papel, un solo sello |
| F5 | P2 | 8/4 | .paper-terraces | Filetes cada 19 px compiten con campos | Quitar del cuerpo del billete |
| F6 | P2 | 8 | billete escritorio | 130 px de papel vacío abajo | Pie anclado abajo |
| F7 | P2 | 1/3 | cookies 390 px | Tapa precio y botón | Banner compacto |
| F8 | P2 | 8 | medallón móvil | Sello tapa la bolsa, aro ruido | Sello al desprendible, sin aro |
| F9 | P2 | 6 | pestañas | Sin perfil ni precio | Perfil y desde $ en pestaña |
| F10 | P2 | 4 | Formatos y regalos | Tarjetas desalineadas | Alinear arriba |
| F11 | P2 | 1 | .stub-added | Ícono salta de línea | inline-flex nowrap |
| F12 | P3 | 8 | .viaje-track | Doble conector | Uno solo |
| F13 | P3 | 8 | .viaje-ring | Medallón apretado | Más aire o sin aro |
| F14 | P3 | 4 | viajeIcons | Íconos a color fuera de la regla de tinta | Re-entintar o excepción documentada |
| F15 | P3 | 4 | .section-fret | Parece filete suelto | Banda real arriba, más presente |
| F16 | P2 | 8 | proceso/finca/viaje | Origen contado 3 veces, 9.000 px móvil | Compactar viaje |
| F17 | P3 | 2 | línea del lote | "mucílago" | Explicar |
| F18 | P3 | 4 | error molienda | Usa segunda tinta | Tinta principal |
| F19 | P3 | 4 | chips mini billetes | Anatomía distinta | Unificar |
| F20 | P3 | 4 | tabla de la serie | "Seleccionado" enfocable sin acción | aria-current |
| F21 | P3 | 6 | nav | 7 ítems, Serie≈Pedir | Fusionar |
| F22 | P3 | 4 | renders | Honey = Lavado | Distinguir |
| F23 | P3 | 8 | reseñas | Puntaje lejos, etiquetas ruidosas | Ajustar |
| F24 | P3 | 2 | StarRow | 4,5 = 5 estrellas | Medias estrellas |
| F25 | P3 | — | billete.css | gap duplicado | Quitar |
| F26 | P3 | 4 | recetario | 54/40/18 no suman | Nota |
| F27 | P3 | 9 | carrito lleno | Sin salida | Enlace al pedido |
| F28 | P3 | 10 | ayuda | Solo al final | Enlace cerca de pestañas |
| F29 | P3 | 4 | pestañas sobre campo | 3,9-4,2:1 cuando pasa un trazo | Bajar trazos tras pestañas |
| F30 | P3 | 8 | líneas de texto | Palabras sueltas al final (4-6) | text-wrap: pretty |
