# Para Michelle ❤️👑😻

**Sitio en vivo:** https://johanpatrickgoyez312-rgb.github.io/para-michelle/

Un álbum web hecho a mano para Michelle: nuestras fotos favoritas, los recuerdos que nos sacan una sonrisa, dos videos y una canción que lleva su nombre. Todo funciona sin conexión y sin instalar nada.

## Cómo abrirlo

1. Abre la carpeta `Michelle` en VS Code.
2. Haz doble clic en `index.html` **o** abre `index.html` en tu navegador.
3. Pulsa **“Entrar con nuestra canción”** para empezar con la música. Los navegadores no permiten que una canción suene sola sin ese primer toque.

> Consejo: para escucharlo con calma, sube un poquito el volumen y baja el brillo de la pantalla. Está pensado para verse despacio. ❤️

## Qué incluye

- **Portada de bienvenida** con la dedicatoria de la canción: *“Esta canción está dedicada para mi MICHELLE ❤️👑”*.
- **Hero** con todos los apodos de Michelle y una foto principal.
- **Tres fotos favoritas** en columnas (carrusel táctil en el móvil) y un mensaje de amor debajo.
- **Galería de 14 fotos** con su dedicatoria y visor a pantalla completa (flechas, teclado y deslizar con el dedo).
- **Dos videos** enmarcados con sus títulos y dedicatorias.
- **Carta final** con un secreto que se descubre con un botón.
- **Reproductor flotante** con la canción en bucle, pausa, avance y tiempo.
- Diseño adaptable a computadora, tableta y celular; corazones flotantes, animaciones suaves y respeto por la opción “reducir movimiento”.

## Archivos del proyecto

```
Michelle/
├─ index.html                  → toda la página y los textos
├─ css/
│  └─ styles.css               → colores, tipografías, animaciones y responsive
├─ js/
│  └─ main.js                  → canción, menú, visor, videos y secretos
├─ assets/
│  ├─ fotos/                   → las 17 fotos (y el retrato del hero)
│  ├─ videos/                  → 2 videos + sus portadas
│  ├─ audio/                   → la canción de Michelle
│  └─ fuentes/                 → tipografías locales (funciona sin internet)
└─ README.md
```

## Cómo editar los textos

Casi todo el contenido está en `index.html` y está marcado con comentarios en español:

- Busca `EDITAR` para encontrar los apodos, las dedicatorias de las fotos, los videos, la carta y el secreto.
- Para cambiar una foto, reemplaza el archivo dentro de `assets/fotos/` conservando el mismo nombre.
- Para cambiar la canción, reemplaza `assets/audio/michelle-daniel-lema.mp3` por otro archivo con el mismo nombre (o cambia la ruta en `index.html`).
- Para cambiar los colores, todo está al inicio de `css/styles.css` en las variables `:root`.
- Los textos del visor de la galería se leen de la frase visible de cada foto: si editas la dedicatoria en la galería, también cambia en el visor.

## Mapa de fotos

Las fotos originales se organizaron así:

| Original | Archivo en el proyecto | Uso |
| --- | --- | --- |
| 04 | `favorita-01.jpeg` | Foto favorita 1 |
| 06 | `favorita-02.jpeg` | Foto favorita 2 |
| 17 | `favorita-03.jpeg` | Foto favorita 3 |
| 01 | `galeria-01.jpeg` | Galería |
| 02 | `galeria-02.jpeg` | Galería |
| 03 | `galeria-03.jpeg` | Galería |
| 05 | `galeria-04.jpeg` | Galería |
| 07 | `galeria-05.jpeg` | Galería + retrato del hero |
| 08 | `galeria-06.jpeg` | Galería |
| 09 | `galeria-07.jpeg` | Galería |
| 10 | `galeria-08.jpeg` | Galería |
| 11 | `galeria-09.jpeg` | Galería |
| 12 | `galeria-10.jpeg` | Galería |
| 13 | `galeria-11.jpeg` | Galería (la única horizontal) |
| 14 | `galeria-12.jpeg` | Galería |
| 15 | `galeria-13.jpeg` | Galería |
| 16 | `galeria-14.jpeg` | Galería |

`retrato-michelle.jpeg` es la misma foto de la original 07, usada en el hero. La original 07 venía girada; se corrigió su orientación para que se vea de pie.

## La canción

- **Tema:** “Michelle” — Canal RCN, Daniel Lema.
- **Archivo:** `assets/audio/michelle-daniel-lema.mp3`.
- Suena en bucle mientras recorres la página y se pausa automáticamente cuando reproduces uno de los videos.
- La dedicatoria aparece en la portada, en el reproductor y en la carta final.

## Publicarlo en GitHub Pages

1. Sube esta carpeta a un repositorio de GitHub.
2. Entra en **Settings → Pages**.
3. En *Build and deployment*, elige **Deploy from a branch**, rama `main` y carpeta `/ (root)`.
4. Guarda y espera unos minutos: GitHub te dará un enlace `https://tu-usuario.github.io/nombre-del-repositorio/`.

La página es 100 % estática: no necesita servidor, base de datos ni dependencias.

## Notas

- Hecho con HTML, CSS y JavaScript puros.
- Sin Lorem ipsum, sin textos de relleno y sin recursos externos: las tipografías y los medios viven dentro del proyecto.
- Si el navegador bloquea el audio al abrir el archivo, usa el botón de play del reproductor flotante.

Hecho con todo mi amor, para la dueña de mis días. ❤️👑😻
