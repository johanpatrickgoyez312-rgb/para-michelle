/* ============================================================================
   PARA MICHELLE · Interacciones
   ----------------------------------------------------------------------------
   Aquí viven: la portada con la canción, el reproductor, el menú, las
   apariciones al hacer scroll, el visor de fotos, los videos y el secreto.
   No necesitas tocar este archivo para cambiar textos o fotos.
   ========================================================================== */
(() => {
  'use strict';

  /* ----------------------------- Utilidades ----------------------------- */
  const $ = (selector, contexto = document) => contexto.querySelector(selector);
  const $$ = (selector, contexto = document) => Array.from(contexto.querySelectorAll(selector));
  const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const body = document.body;
  const header = $('#header');
  const main = $('#contenido');
  const footer = $('.footer');
  const reproductor = $('#reproductor');
  const portada = $('#portada');
  const lightbox = $('#lightbox');
  const botonMenu = $('#botonMenu');
  const nav = $('#menuPrincipal');
  const enlacesNav = $$('.nav__enlace');
  const secciones = ['inicio', 'favoritas', 'galeria', 'videos', 'carta']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const formatearTiempo = (segundos) => {
    if (!Number.isFinite(segundos) || segundos < 0) return '0:00';
    const minutos = Math.floor(segundos / 60);
    const resto = Math.floor(segundos % 60).toString().padStart(2, '0');
    return `${minutos}:${resto}`;
  };

  const enfocarSinSaltar = (elemento) => {
    if (!elemento) return;
    elemento.focus({ preventScroll: true });
  };

  // Mantiene el foco dentro de una ventana modal.
  const atraparFoco = (evento, contenedor) => {
    if (evento.key !== 'Tab' || !contenedor) return;
    const enfocables = $$(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      contenedor
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);

    if (enfocables.length === 0) return;
    const primero = enfocables[0];
    const ultimo = enfocables[enfocables.length - 1];

    if (evento.shiftKey && document.activeElement === primero) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primero.focus();
    }
  };

  // Deja el fondo inerte mientras hay una ventana modal abierta.
  const alternarFondoInerte = (inertar) => {
    [header, main, footer, reproductor].forEach((zona) => {
      if (zona) zona.inert = inertar;
    });
  };

  /* --------------------- Canción y reproductor --------------------------- */
  const cancion = $('#cancion');
  const botonCancion = $('#botonCancion');
  const progresoCancion = $('#progresoCancion');
  const tiempoCancion = $('#tiempoCancion');

  // Un volumen amable: se escucha la canción sin tapar los videos.
  if (cancion) cancion.volume = 0.7;

  const actualizarEstadoCancion = () => {
    if (!cancion || !reproductor || !botonCancion) return;
    const sonando = !cancion.paused && !cancion.ended;
    reproductor.classList.toggle('esta-sonando', sonando);
    botonCancion.setAttribute('aria-pressed', String(sonando));
    botonCancion.setAttribute('aria-label', sonando ? 'Pausar nuestra canción' : 'Reproducir nuestra canción');
  };

  const actualizarProgresoCancion = () => {
    if (!cancion || !progresoCancion) return;
    const duracion = cancion.duration;
    const porcentaje = Number.isFinite(duracion) && duracion > 0
      ? (cancion.currentTime / duracion) * 100
      : 0;

    progresoCancion.value = String(porcentaje);
    progresoCancion.style.setProperty('--avance', `${porcentaje}%`);
    if (tiempoCancion) {
      tiempoCancion.textContent = `${formatearTiempo(cancion.currentTime)} / ${formatearTiempo(duracion)}`;
    }
  };

  const reproducirCancion = async () => {
    if (!cancion) return;
    try {
      await cancion.play();
    } catch (error) {
      // Si el navegador bloquea el audio, el botón del reproductor sigue ahí.
      actualizarEstadoCancion();
    }
  };

  const alternarCancion = () => {
    if (!cancion) return;
    if (cancion.paused) {
      reproducirCancion();
    } else {
      cancion.pause();
    }
  };

  if (cancion) {
    cancion.addEventListener('play', () => {
      pausarVideos();
      actualizarEstadoCancion();
    });
    cancion.addEventListener('pause', actualizarEstadoCancion);
    cancion.addEventListener('timeupdate', actualizarProgresoCancion);
    cancion.addEventListener('loadedmetadata', actualizarProgresoCancion);
    cancion.addEventListener('volumechange', actualizarEstadoCancion);
    actualizarEstadoCancion();
  }

  if (botonCancion) {
    botonCancion.addEventListener('click', alternarCancion);
  }

  if (progresoCancion && cancion) {
    progresoCancion.addEventListener('input', () => {
      if (!Number.isFinite(cancion.duration) || cancion.duration <= 0) return;
      const nuevoTiempo = (Number(progresoCancion.value) / 100) * cancion.duration;
      cancion.currentTime = nuevoTiempo;
      actualizarProgresoCancion();
    });
  }

  /* ------------------- Portada de entrada con canción -------------------- */
  let portadaCerrada = false;

  const cerrarPortada = (conMusica) => {
    if (!portada || portadaCerrada) return;
    portadaCerrada = true;

    if (conMusica) reproducirCancion();

    portada.classList.add('portada--saliendo');
    portada.setAttribute('aria-hidden', 'true');
    body.classList.remove('sin-scroll');
    alternarFondoInerte(false);

    if (reproductor) reproductor.classList.add('reproductor--visible');

    const retraso = prefiereMenosMovimiento ? 0 : 700;
    window.setTimeout(() => {
      portada.hidden = true;
      if (main) {
        main.setAttribute('tabindex', '-1');
        enfocarSinSaltar(main);
      }
    }, retraso);
  };

  if (portada) {
    body.classList.add('sin-scroll');
    alternarFondoInerte(true);

    window.setTimeout(() => enfocarSinSaltar($('#botonEntrar')), 120);

    portada.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape') {
        evento.preventDefault();
        cerrarPortada(false);
        return;
      }
      atraparFoco(evento, portada);
    });
  }

  const botonEntrar = $('#botonEntrar');
  const botonEntrarSinMusica = $('#botonEntrarSinMusica');
  if (botonEntrar) botonEntrar.addEventListener('click', () => cerrarPortada(true));
  if (botonEntrarSinMusica) botonEntrarSinMusica.addEventListener('click', () => cerrarPortada(false));

  /* --------------------------- Menú móvil ------------------------------- */
  let menuAbierto = false;

  const establecerMenu = (abierto, devolverFoco = true) => {
    if (!botonMenu || !nav) return;
    menuAbierto = abierto;
    botonMenu.setAttribute('aria-expanded', String(abierto));
    botonMenu.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    nav.classList.toggle('nav--abierto', abierto);

    if (header) header.classList.toggle('header--menu-abierto', abierto);
    body.classList.toggle('menu-abierto', abierto);

    if (main) main.inert = abierto;
    if (footer) footer.inert = abierto;

    if (abierto) {
      window.setTimeout(() => {
        const primerEnlace = $('.nav__enlace', nav);
        enfocarSinSaltar(primerEnlace);
      }, 160);
    } else if (devolverFoco) {
      enfocarSinSaltar(botonMenu);
    }
  };

  if (botonMenu && nav) {
    botonMenu.addEventListener('click', () => establecerMenu(!menuAbierto));

    enlacesNav.forEach((enlace) => {
      enlace.addEventListener('click', () => {
        if (menuAbierto) establecerMenu(false, false);
      });
    });

    document.addEventListener('keydown', (evento) => {
      if (evento.key === 'Escape' && menuAbierto) {
        evento.preventDefault();
        establecerMenu(false);
      }
    });

    window.matchMedia('(min-width: 901px)').addEventListener('change', (evento) => {
      if (evento.matches && menuAbierto) establecerMenu(false, false);
    });
  }

  /* --------------------- Header y enlace activo ------------------------- */
  let actualizandoScroll = false;

  const actualizarEnlaceActivo = () => {
    const referencia = window.scrollY + window.innerHeight * 0.33;
    let seccionActual = 'inicio';

    secciones.forEach((seccion) => {
      if (seccion.offsetTop <= referencia) seccionActual = seccion.id;
    });

    enlacesNav.forEach((enlace) => {
      const esActivo = enlace.getAttribute('href') === `#${seccionActual}`;
      enlace.classList.toggle('activo', esActivo);
      if (esActivo) {
        enlace.setAttribute('aria-current', 'page');
      } else {
        enlace.removeAttribute('aria-current');
      }
    });
  };

  const alHacerScroll = () => {
    if (actualizandoScroll) return;
    actualizandoScroll = true;

    window.requestAnimationFrame(() => {
      if (header) header.classList.toggle('is-scrolled', window.scrollY > 28);
      actualizarEnlaceActivo();
      actualizandoScroll = false;
    });
  };

  window.addEventListener('scroll', alHacerScroll, { passive: true });
  alHacerScroll();

  /* ------------------- Apariciones al hacer scroll ---------------------- */
  const elementosRevelar = $$('.reveal');

  if (prefiereMenosMovimiento || !('IntersectionObserver' in window)) {
    elementosRevelar.forEach((elemento) => elemento.classList.add('is-visible'));
  } else {
    const observador = new IntersectionObserver(
      (entradas, observer) => {
        entradas.forEach((entrada) => {
          if (!entrada.isIntersecting) return;
          entrada.target.classList.add('is-visible');
          observer.unobserve(entrada.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    elementosRevelar.forEach((elemento) => observador.observe(elemento));
  }

  /* ------------------------------ Videos -------------------------------- */
  const tarjetasVideo = $$('.video-card');
  const reproductoresVideo = tarjetasVideo
    .map((tarjeta) => $('.video-card__player', tarjeta))
    .filter(Boolean);

  // Se declara aquí para poder pausar todos desde la canción o desde otro video.
  let musicaPausadaPorVideo = false;

  function pausarVideos(excepto) {
    reproductoresVideo.forEach((video) => {
      if (video !== excepto && !video.paused) video.pause();
    });
  }

  tarjetasVideo.forEach((tarjeta) => {
    const video = $('.video-card__player', tarjeta);
    const boton = $('.video-card__play', tarjeta);
    const texto = $('.video-card__play-texto', tarjeta);
    if (!video || !boton) return;

    const titulo = video.getAttribute('title') || 'nuestro recuerdo';

    const reproducirVideo = async () => {
      // La canción se aparta un momento para escuchar el video con calma.
      if (cancion && !cancion.paused) {
        musicaPausadaPorVideo = true;
        cancion.pause();
      }

      pausarVideos(video);

      try {
        await video.play();
      } catch (error) {
        // Si el navegador no puede reproducirlo, se queda el póster visible.
      }
    };

    boton.addEventListener('click', reproducirVideo);

    video.addEventListener('play', () => {
      // Los controles nativos aparecen solo cuando el video ya está en marcha,
      // para que el póster se vea limpio y elegante.
      video.controls = true;
      tarjeta.classList.add('is-playing');
      pausarVideos(video);

      if (cancion && !cancion.paused) {
        musicaPausadaPorVideo = true;
        cancion.pause();
      } else if (!musicaPausadaPorVideo) {
        musicaPausadaPorVideo = false;
      }
    });

    video.addEventListener('ended', () => {
      tarjeta.classList.remove('is-playing');
      if (texto) texto.textContent = 'Volver a ver';
      boton.setAttribute('aria-label', `Volver a reproducir el video ${titulo}`);

      if (musicaPausadaPorVideo && cancion) {
        musicaPausadaPorVideo = false;
        cancion.play().catch(() => {});
      }
    });
  });

  /* ------------------------ Visor de fotos ------------------------------ */
  const botonesLightbox = $$('[data-abrir-lightbox]');
  const fondoLightbox = $('#fondoLightbox');
  const cerrarLightboxBoton = $('#cerrarLightbox');
  const fotoAnterior = $('#fotoAnterior');
  const fotoSiguiente = $('#fotoSiguiente');
  const lightboxImagen = $('#lightboxImagen');
  const lightboxTitulo = $('#lightboxTitulo');
  const lightboxFrase = $('#lightboxFrase');
  const lightboxContador = $('#lightboxContador');

  const obtenerFrase = (boton) => {
    if (boton.dataset.frase) return boton.dataset.frase.trim();
    const figura = boton.closest('.foto');
    const fraseVisible = figura ? $('.foto__frase', figura) : null;
    return fraseVisible ? fraseVisible.textContent.trim() : '';
  };

  const fotos = botonesLightbox
    .map((boton) => {
      const imagen = $('img', boton);
      if (!imagen) return null;
      return {
        src: imagen.getAttribute('src'),
        alt: imagen.getAttribute('alt') || '',
        titulo: boton.dataset.titulo || 'Nuestro recuerdo',
        frase: obtenerFrase(boton)
      };
    })
    .filter(Boolean);

  let indiceLightbox = 0;
  let disparadorLightbox = null;
  let lightboxAbierto = false;
  let temporizadorCierre = null;

  const precargarVecinas = () => {
    if (fotos.length < 2) return;
    [indiceLightbox - 1, indiceLightbox + 1].forEach((indice) => {
      const foto = fotos[(indice + fotos.length) % fotos.length];
      if (!foto) return;
      const imagen = new Image();
      imagen.src = foto.src;
    });
  };

  const mostrarFoto = (indice) => {
    if (!lightboxImagen || fotos.length === 0) return;

    indiceLightbox = (indice + fotos.length) % fotos.length;
    const foto = fotos[indiceLightbox];

    lightboxImagen.src = foto.src;
    lightboxImagen.alt = foto.alt;
    if (lightboxTitulo) lightboxTitulo.textContent = foto.titulo;
    if (lightboxFrase) lightboxFrase.textContent = foto.frase;
    if (lightboxContador) {
      const actual = String(indiceLightbox + 1).padStart(2, '0');
      const total = String(fotos.length).padStart(2, '0');
      lightboxContador.textContent = `${actual} / ${total}`;
    }

    precargarVecinas();
  };

  const abrirLightbox = (indice, disparador) => {
    if (!lightbox || fotos.length === 0) return;

    if (temporizadorCierre) {
      window.clearTimeout(temporizadorCierre);
      temporizadorCierre = null;
    }

    lightboxAbierto = true;
    disparadorLightbox = disparador || document.activeElement;
    mostrarFoto(indice);

    lightbox.hidden = false;
    body.classList.add('sin-scroll');
    alternarFondoInerte(true);

    window.requestAnimationFrame(() => {
      lightbox.classList.add('lightbox--abierto');
      enfocarSinSaltar(cerrarLightboxBoton);
    });
  };

  const cerrarLightbox = () => {
    if (!lightbox || !lightboxAbierto) return;

    lightboxAbierto = false;
    lightbox.classList.remove('lightbox--abierto');
    body.classList.remove('sin-scroll');
    alternarFondoInerte(false);

    const retraso = prefiereMenosMovimiento ? 0 : 330;
    temporizadorCierre = window.setTimeout(() => {
      lightbox.hidden = true;
      enfocarSinSaltar(disparadorLightbox);
    }, retraso);
  };

  if (lightbox) {
    botonesLightbox.forEach((boton, indice) => {
      boton.addEventListener('click', () => abrirLightbox(indice, boton));
    });

    if (cerrarLightboxBoton) cerrarLightboxBoton.addEventListener('click', cerrarLightbox);
    if (fondoLightbox) fondoLightbox.addEventListener('click', cerrarLightbox);

    if (fotoAnterior) {
      fotoAnterior.addEventListener('click', () => mostrarFoto(indiceLightbox - 1));
    }
    if (fotoSiguiente) {
      fotoSiguiente.addEventListener('click', () => mostrarFoto(indiceLightbox + 1));
    }

    document.addEventListener('keydown', (evento) => {
      if (!lightboxAbierto) return;

      if (evento.key === 'Escape') {
        evento.preventDefault();
        cerrarLightbox();
      } else if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        mostrarFoto(indiceLightbox - 1);
      } else if (evento.key === 'ArrowRight') {
        evento.preventDefault();
        mostrarFoto(indiceLightbox + 1);
      } else if (evento.key === 'Tab') {
        atraparFoco(evento, lightbox);
      }
    });

    // Deslizar con el dedo en móviles: izquierda/derecha.
    let toqueInicialX = 0;
    let toqueInicialY = 0;

    lightbox.addEventListener('touchstart', (evento) => {
      if (evento.touches.length !== 1) return;
      toqueInicialX = evento.touches[0].clientX;
      toqueInicialY = evento.touches[0].clientY;
    }, { passive: true });

    lightbox.addEventListener('touchend', (evento) => {
      if (!lightboxAbierto || evento.changedTouches.length !== 1) return;
      const deltaX = evento.changedTouches[0].clientX - toqueInicialX;
      const deltaY = evento.changedTouches[0].clientY - toqueInicialY;

      if (Math.abs(deltaX) > 55 && Math.abs(deltaX) > Math.abs(deltaY)) {
        mostrarFoto(indiceLightbox + (deltaX < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  /* --------------------------- El secreto ------------------------------- */
  const botonSecreto = $('#botonSecreto');
  const secretoCarta = $('#secretoCarta');
  const textoSecreto = $('#textoSecreto');

  const lanzarCorazones = (x, y, cantidad = 12) => {
    if (prefiereMenosMovimiento) return;

    const colores = ['#ec4899', '#db2777', '#a78bfa', '#c4b5fd', '#f9a8d4'];

    for (let i = 0; i < cantidad; i += 1) {
      const corazon = document.createElement('span');
      corazon.className = 'corazon-brote';
      corazon.setAttribute('aria-hidden', 'true');
      corazon.textContent = '♥';
      corazon.style.left = `${x}px`;
      corazon.style.top = `${y}px`;
      corazon.style.fontSize = `${12 + Math.random() * 13}px`;
      corazon.style.color = colores[Math.floor(Math.random() * colores.length)];
      corazon.style.setProperty('--destino-x', `${(Math.random() - 0.5) * 190}px`);
      corazon.style.setProperty('--destino-y', `${-70 - Math.random() * 150}px`);
      corazon.style.setProperty('--giro', `${(Math.random() - 0.5) * 70}deg`);
      body.appendChild(corazon);

      window.setTimeout(() => corazon.remove(), 1350);
    }
  };

  if (botonSecreto && secretoCarta) {
    secretoCarta.setAttribute('aria-live', 'polite');

    botonSecreto.addEventListener('click', () => {
      const abierto = botonSecreto.getAttribute('aria-expanded') !== 'true';
      botonSecreto.setAttribute('aria-expanded', String(abierto));
      secretoCarta.hidden = !abierto;

      if (textoSecreto) {
        textoSecreto.textContent = abierto ? 'Lo guardo en mi corazón' : 'Un último secreto';
      }

      if (abierto) {
        const caja = botonSecreto.getBoundingClientRect();
        lanzarCorazones(caja.left + caja.width / 2, caja.top + caja.height / 2);
      }
    });
  }
})();
