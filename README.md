# Portafolio Ratimo Design

Portada de doble capa (diseño y código), proyectos como escenas con transiciones al hacer scroll,
galería interactiva, proceso con IA y modo día / noche. Sin voz ni micrófono.

## Verlo en tu computador

Necesitas Node.js 20 o superior.

```bash
npm install
npm run dev
```

## Cambios frecuentes

Casi todo se edita en **`src/data/site.js`**.

| Quiero | Cómo |
| --- | --- |
| Poner mi foto real | Copiar la foto a `public/img/` y cambiar `PHOTO`. Sin fondo se ve recortada; con fondo se enmarca en arco. El retrato de código se genera solo. |
| Actualizar la hoja de vida | Reemplazar `public/Hoja-de-vida-Omar-Angel-Loaiza.pdf` y la vista previa `public/img/cv.webp`; actualizar los textos en `src/data/site.js` y `cv.html`. |
| Cambiar el contacto para clientes (Nebu) | `NEBU` en `src/data/site.js` y los textos de la sección de contacto en `index.html`. El contacto personal es `CONTACT`. |
| Cambiar los logos del slider | Guardar el icono en `public/img/tools/` y editar `toolRows` en `src/data/site.js`. |
| Imagen de NEBUFIT30 | Guardarla en `public/img/sites/` y escribir la ruta en `image`. |
| Proceso con IA real | En `aiProcess`: agregar `sketch`, cambiar `final`, `prompt` y poner `provisional: false`. Los datos de "Objetivo, Público, Acción" están en `index.html`. |
| Agregar una pieza gráfica | Guardar `N.webp` (grande) y `N-s.webp` (miniatura) en `public/img/work/` y añadirla a `works`. |

## Publicar en GitHub Pages

El flujo `.github/workflows/deploy-pages.yml` publica automáticamente al subir cambios a `main`.

Antes de reemplazar el repositorio anterior:

1. Crea una rama de respaldo de la versión actual.
2. Elimina del repositorio `node_modules/`, `worker/`, `images/` y los archivos antiguos de `src/`.
3. `node_modules/` ya está en `.gitignore`, no volverá a subirse.
4. Si ya no usarás el asistente de voz, borra también el Worker en tu panel de Cloudflare.

Guarda tus PSD y EPS originales fuera del repositorio.

## Sección "Cada capa importa" (portátil con scroll)

- Código: `src/sequence.js`, estilos al final de `src/styles.css`, HTML en `index.html` (`#capas`).
- Los cuadros están en `public/seq/d` (escritorio, 1280×720) y `public/seq/m` (celular, 640×360): 66 WebP en total, unos 1,3 MB y 0,6 MB.
- Para cambiar el video: reemplaza los cuadros con `ffmpeg -i video.mp4 -vf "select='not(mod(n,2))',scale=1280:720" -vsync 0 -c:v libwebp -quality 66 public/seq/d/%03d.webp` (y lo mismo a 640×360 en `public/seq/m`). Si cambia el número de cuadros, ajusta `N` en `src/sequence.js`.
- Con "reducir movimiento" o sin JavaScript se muestra una imagen fija y los cuatro textos, uno tras otro.
- Los textos viven en HTML (no dentro del video) para que Google los lea.
