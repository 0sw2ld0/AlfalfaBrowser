# AlfalfaBrowser 0.8.1

- Cerrar un `<dialog>` con un botón de un formulario `method="dialog"` ya no pide aprobación con `click`, `type --submit` ni `press_key`, porque ese envío no hace ninguna petición. Un botón con `formmethod="post"` o `formmethod="get"` dentro de ese formulario sigue pidiéndola, igual que cualquier otro formulario. [PR #21](https://github.com/0sw2ld0/AlfalfaBrowser/pull/21)
