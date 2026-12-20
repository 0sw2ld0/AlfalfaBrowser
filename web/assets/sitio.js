// alfalfabrowser.cuycoders.dev: copiar órdenes, pestañas de instalación,
// borde de la cabecera y la salida que se escribe una vez al llegar a su sección.
(() => {
  const cabecera = document.querySelector('.cabecera')
  const borde = () => cabecera.classList.toggle('con-borde', scrollY > 8)
  borde()
  addEventListener('scroll', borde, {passive: true})

  // Copiar: usa data-copiar o el texto del <pre> del mismo panel.
  for (const boton of document.querySelectorAll('.copiar')) {
    boton.addEventListener('click', async () => {
      const contenedor = boton.closest('.panel, .orden-copiable')
      const texto = boton.dataset.copiar ?? contenedor?.querySelector('pre')?.innerText ?? ''
      try {
        await navigator.clipboard.writeText(texto.trim())
        boton.classList.add('copiado')
        const etiqueta = boton.getAttribute('aria-label')
        boton.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Copied' : 'Copiado')
        setTimeout(() => {
          boton.classList.remove('copiado')
          boton.setAttribute('aria-label', etiqueta)
        }, 1600)
      } catch {
        // Sin permiso de portapapeles: se selecciona el texto para copiarlo a mano.
        const rango = document.createRange()
        rango.selectNodeContents(contenedor.querySelector('pre'))
        getSelection().removeAllRanges()
        getSelection().addRange(rango)
      }
    })
  }

  // Pestañas con teclado (flechas, Inicio y Fin).
  const lista = document.querySelector('[role="tablist"]')
  if (lista) {
    const pestanas = [...lista.querySelectorAll('[role="tab"]')]
    const elegir = (p, foco) => {
      for (const otra of pestanas) {
        const activa = otra === p
        otra.setAttribute('aria-selected', activa)
        otra.tabIndex = activa ? 0 : -1
        document.getElementById(otra.getAttribute('aria-controls')).hidden = !activa
      }
      if (foco) p.focus()
    }
    // Abre la pestaña del sistema de quien visita.
    const ua = navigator.userAgent
    if (/Windows/.test(ua)) elegir(document.getElementById('p-win'))
    else if (/Linux/.test(ua) && !/Android/.test(ua)) elegir(document.getElementById('p-linux'))
    for (const p of pestanas) {
      p.addEventListener('click', () => elegir(p))
      p.addEventListener('keydown', e => {
        const i = pestanas.indexOf(p)
        const destino = {ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: pestanas.length - 1}[e.key]
        if (destino === undefined) return
        e.preventDefault()
        elegir(pestanas[(destino + pestanas.length) % pestanas.length], true)
      })
    }
  }

  // Índice de la portada: marca la orden de la sección que se está leyendo.
  const enlaces = new Map([...document.querySelectorAll('.ayuda a')].map(a => [a.hash.slice(1), a]))
  const secciones = [...enlaces.keys()].map(id => document.getElementById(id)).filter(Boolean)
  if ('IntersectionObserver' in window) {
    const marcar = new IntersectionObserver(
      entradas => {
        for (const e of entradas) if (e.isIntersecting) {
          for (const a of enlaces.values()) a.classList.remove('actual')
          enlaces.get(e.target.id)?.classList.add('actual')
        }
      },
      {rootMargin: '-45% 0px -50% 0px'}
    )
    secciones.forEach(s => marcar.observe(s))

    // Cada salida se escribe una vez, línea a línea, al entrar en pantalla.
    // Sin JS, con movimiento reducido o con ?quieto, el texto se ve completo desde el principio.
    const animar = matchMedia('(prefers-reduced-motion: no-preference)').matches && !/quieto/.test(location.search)
    const escribir = new IntersectionObserver(
      entradas => {
        for (const e of entradas) if (e.isIntersecting) {
          const salida = e.target
          salida.classList.add('visto')
          const pre = salida.querySelector('pre.escribir')
          if (pre?.classList.contains('pendiente')) {
            pre.classList.replace('pendiente', 'escribiendo')
          }
          escribir.unobserve(salida)
        }
      },
      {rootMargin: '0px 0px -15% 0px'}
    )
    for (const salida of document.querySelectorAll('.salida')) {
      const pre = salida.querySelector('pre.escribir')
      if (animar && pre && salida.getBoundingClientRect().top > innerHeight) {
        const lineas = pre.textContent.split('\n').length
        pre.style.setProperty('--lineas', lineas)
        pre.style.setProperty('--duracion', Math.min(1100, 260 + lineas * 55) + 'ms')
        pre.classList.add('pendiente')
      }
      escribir.observe(salida)
    }
  } else {
    document.querySelectorAll('.salida').forEach(p => p.classList.add('visto'))
  }
  // Video: cada capítulo salta a su parte y se marca el que está sonando.
  const video = document.querySelector('.salida.video video')
  const capitulos = [...document.querySelectorAll('.capitulos button')]
  if (video && capitulos.length) {
    const marcarCapitulo = () => {
      let actual = capitulos[0]
      for (const b of capitulos) if (video.currentTime + 0.05 >= Number(b.dataset.t)) actual = b
      for (const b of capitulos) b.setAttribute('aria-current', String(b === actual && video.currentTime > 0))
    }
    for (const b of capitulos) {
      b.addEventListener('click', () => {
        const t = Number(b.dataset.t)
        // Con preload="none" el video aún no sabe su duración: se salta en cuanto la sepa.
        if (video.readyState >= 1) video.currentTime = t
        else video.addEventListener('loadedmetadata', () => { video.currentTime = t; marcarCapitulo() }, {once: true})
        video.play().catch(() => {})
        marcarCapitulo()
      })
    }
    video.addEventListener('timeupdate', marcarCapitulo)
  }
})()
