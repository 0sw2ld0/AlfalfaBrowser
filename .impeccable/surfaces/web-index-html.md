---
version: 1
slug: "web-index-html"
primary_target: "web/index.html"
related_targets: ["web/en/index.html"]
---

# Surface: web/index.html (y web/en/index.html)

Modo: Persuade. Público: quien tiene su propio agente o harness (PRODUCT.md). Acción principal: instalar el ejecutable sin administrador (orden `curl` copiable + descarga de la release). Prueba: salidas reales de la CLI 0.8.0 contra cuymercado.cuycoders.dev. Restricciones: no prometer Windows ni Copilot como probados; no inventar cifras de tokens, usuarios ni descargas. Video vertical pendiente (se añadirá cuando exista).

## Direction contract

THESIS: La página es `alfalfabrowser --help`: la lista de órdenes es el índice y cada orden abre su sección con la salida real. Rechaza el hero de titular-subtítulo-botón con fila de tarjetas de beneficios.

OWN-WORLD: Mundo AlfalfaCode heredado: carbón cálido #1c1c1a, superficies #232321/#2d2d2a, verde alfalfa #6fbf73 como tinta activa, ámbar #e5b23e solo para lo que espera aprobación. Bricolage Grotesque en titulares, JetBrains Mono solo para órdenes y salidas reales. Componentes: filas de orden (nombre mono verde + descripción), bloques de salida con prompt `$`, chip de ref `[e20]`.

STORY: Entiende en una línea que su agente gana un navegador; cree que no necesita administrador y que él aprueba lo delicado; ve que el agente lee poco texto; copia la orden de instalación o conecta su harness.

FIRST VIEWPORT: Izquierda, titular «¿Tienes tu propio agente? Dale un navegador.» a ~84px, una frase, la orden `curl` copiable y el botón Descargar 0.8.0. Derecha, el bloque `alfalfabrowser --help` como índice: cada fila salta a su sección.

FORM: estructura 6 de 7 de mi lista (la ayuda del comando), seed:4e9ad00c2367d312. Interacción firma: pasar o enfocar una orden del índice resalta su fila y la sección destino se abre con su salida escribiéndose una vez.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
