# Groove Meter — prototipo

## 1. Subir a GitHub
1. Crea un repositorio nuevo en GitHub (público), por ejemplo `groove-meter`.
2. Sube **todos** los archivos de este ZIP a la raíz del repositorio (no dentro de una subcarpeta):
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - `icon-192.png`
   - `icon-512.png`
   - `apple-touch-icon.png`

## 2. Activar GitHub Pages (para tener el link URL)
1. En el repositorio, ve a **Settings → Pages**.
2. En "Source" elige la rama `main` y la carpeta `/ (root)`.
3. Guarda. GitHub te da un link como:
   `https://tu-usuario.github.io/groove-meter/`
4. Espera 1–2 minutos y abre ese link — ahí verás la app funcionando en la computadora.

## 3. Instalarla como app en el teléfono
- **Android (Chrome):** abre el link, toca el menú (⋮) → **"Añadir a pantalla de inicio"** / **"Instalar app"**.
- **iPhone (Safari):** abre el link, toca el botón de compartir (□↑) → **"Añadir a pantalla de inicio"**.
- En ambos casos queda un ícono en la pantalla principal que abre la app en pantalla completa, sin la barra del navegador — así se ve y se siente como una app instalada.

## Notas importantes
- El buscador y el cálculo de rutas necesitan internet (usan OpenStreetMap/OSRM, servicios gratuitos). Sin conexión, la app abre igual pero esas funciones no responderán.
- La ubicación en vivo y las indicaciones por voz sí funcionan de verdad una vez publicada en GitHub Pages (a diferencia de dentro de Claude, que bloquea el GPS del navegador) — GitHub Pages sirve el sitio con HTTPS, que es justo lo que el navegador exige para dar acceso al GPS.
- Es un prototipo de validación (login, reservas y chat son simulados, no hay backend real detrás).

## Si ya la habías instalado antes y se queda en pantalla negra
Esta versión corrige ese error. Como ya tenías la app instalada, tu teléfono puede tener guardada la versión vieja. Para forzar la actualización:
1. Sube estos archivos nuevos al mismo repositorio (reemplazando los anteriores).
2. En el teléfono, borra la app instalada (mantén presionado el ícono → desinstalar / quitar de inicio).
3. Abre el link de GitHub Pages en el navegador (Chrome/Safari), espera a que cargue por completo, y vuelve a instalarla ("Añadir a pantalla de inicio").
