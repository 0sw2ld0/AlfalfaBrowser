# AlfalfaBrowser 0.8.1

- En macOS, la aprobación y el relevo se muestran en una alerta nativa con la hoja de AlfalfaBrowser, el titular en negrita y la acción en un recuadro. Rechazar (o Cancelar) sigue siendo el botón por defecto, y si se agota el tiempo se rechaza. Si la alerta no se puede mostrar, aparece el diálogo de antes. [PR #22](https://github.com/0sw2ld0/AlfalfaBrowser/pull/22)
- Mientras el agente trabaja, un borde verde difuminado y el aviso «AlfalfaBrowser en uso», centrado arriba, marcan la pestaña. No aparecen en las capturas de la herramienta.
- Cerrar un `<dialog>` con un botón de un formulario `method="dialog"` ya no pide aprobación con `click`, `type --submit` ni `press_key`, porque ese envío no hace ninguna petición. Un botón con `formmethod="post"` o `formmethod="get"` dentro de ese formulario sigue pidiéndola, igual que cualquier otro formulario. [PR #21](https://github.com/0sw2ld0/AlfalfaBrowser/pull/21)
