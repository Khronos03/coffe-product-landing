---
target: critique (web pública completa)
url: "http://localhost:4181/"
title: "Cumbre Café"
total_score: 29
max_score: 40
p0_count: 0
p1_count: 1
p2_count: 9
p3_count: 8
heuristics: [{"n":1,"score":3},{"n":2,"score":3},{"n":3,"score":3},{"n":4,"score":2},{"n":5,"score":3},{"n":6,"score":3},{"n":7,"score":3},{"n":8,"score":3},{"n":9,"score":3},{"n":10,"score":3}]
target_identity: "file:/home/claude/site/src/pages/Home.js"
target_fingerprint: "sha256:eb5f71df5435a36b0c426b2bb766bf2bc25e5042e846b531f7636dac383fc727"
target_path: /home/claude/site/src/pages/Home.js
timestamp: 2026-12-03T14-58-09Z
slug: src-pages-home-js
---
Method: dual-agent (A: design review sub-agent · B: detector + browser + 5-dimension audit sub-agent)

# Crítica 3 · web pública completa (2026-12-03)

Puntaje de diseño: 29/40 (10 heurísticas). Auditoría técnica: 15/20 (A11y 3, Perf 3, Theming 3, Responsive 3, Integridad 3).

## Hallazgos y estado
- F1 P1 móvil: botón de pedido bajo el primer pantallazo → barra fija visible hasta que el precio del desprendible entra en pantalla. Corregido.
- F2 P2 agotado inconsistente → pestaña tachada (también en móvil), "Agotado por ahora" en la tabla del reverso, desprendible sin tamaño/molienda/valor cuando está agotado. Corregido.
- F3 P2 promedio de la tienda dentro de cada lote → "reseñas de la tienda" y oculto en Geisha (edición limitada). Corregido.
- F4 P2 etiquetas color café heredadas de index.css → capa legada retirada; base de elementos dentro de .bt con tinta. Corregido.
- F5 P2 /seguimiento y /resena en blanco con respuesta inesperada → validación de forma + ErrorBoundary global con salida a WhatsApp; reseñas normalizadas. Corregido.
- F6 P3 cuatro caminos al pedido tras agregar → confirmación sin enlace extra. Corregido.
- F7 P3 copy → "¿No tienes WhatsApp en este equipo? Llámanos o escríbenos…", "Volver a este café". Corregido.
- F8 P3 molienda no editable en el carrito. Pendiente.
- F10 P3 correo cafesaboracampo@gmail.com. Pendiente (decisión del dueño).
- F11 P3 foto de receta sin respaldo → medallón del recetario. Corregido.
- B-P2 nombres de pestaña a 10 px → 12 px, parten en el guion; tableta 768 cortaba "Piña-Whisky". Corregido.
- B-P2 texto al 200 %: botón del recetario y filtros del recetario envuelven. Corregido (pager fijo con texto grande: pendiente).
- B-P2 framer-motion en la home → animación CSS; JS principal 134 → 91 KB gz. Corregido.
- B-P2 capa CSS legada (index.css 39 KB + animations.css) → retirada, verificada con diff de píxeles en 10 páginas × 2 anchos. Corregido.
- B-P2 contraste de .serie-tab-meta y sello → opacidad plena. Corregido.
- B-P3 objetivos 40–42 px (índice del recetario, "Copiar") → 44 px. Corregido.
- B-P3 source maps públicos → .env.production con GENERATE_SOURCEMAP=false. Corregido.
- B-P3 escala de tamaños de fuente sin tokens (38 valores). Pendiente.
