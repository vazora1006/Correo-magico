# Correo Mágico de Navidad

Versión simplificada: una sola página pública, un recorrido compartido para todas las personas y un único código QR.

## Qué incluye

- `index.html`: página pública que abre el QR.
- `css/styles.css`: diseño adaptable a celular y computadora.
- `js/app.js`: animaciones, carta interactiva y actualización del recorrido.
- `js/config.js`: fechas y mensajes de las cuatro etapas.
- `assets/logo/logo.svg`: logotipo incluido.
- `herramientas/generar-qr.html`: herramienta para generar el QR general después de publicar el sitio.

## Cómo funciona

No utiliza Firebase, base de datos, cuentas ni panel administrativo. La página calcula la etapa actual usando las fechas configuradas en `js/config.js`. Todas las personas ven exactamente el mismo estado.

## Configurar las fechas

Abre `js/config.js` y escribe la fecha y hora de cada etapa:

```js
fecha: "2026-12-10T09:00:00-06:00"
```

Usa el formato `AAAA-MM-DDTHH:mm:ss-06:00`. La zona `-06:00` corresponde al horario del centro de México.

- La primera etapa se muestra desde el inicio.
- Las siguientes aparecen cuando llega su fecha y hora.
- Si una fecha está vacía, esa etapa todavía no se activa.
- Puedes cambiar también los títulos y mensajes dentro del mismo archivo.

Después de cambiar las fechas, guarda y vuelve a publicar los cambios en GitHub Pages. No se necesita modificar ningún otro archivo.

## Publicar en GitHub Pages

1. Crea un repositorio nuevo.
2. Sube el contenido de esta carpeta (no solamente el ZIP).
3. En GitHub entra a **Settings → Pages**.
4. En **Build and deployment**, selecciona **Deploy from a branch**.
5. Selecciona `main` y la carpeta `/ (root)`.
6. Guarda y espera a que GitHub Pages publique el sitio.

La página principal será la dirección que debes convertir en QR.

## Generar el QR único

1. Publica primero el sitio.
2. Abre `herramientas/generar-qr.html` en tu computadora.
3. Pega la dirección pública de GitHub Pages.
4. Presiona **Generar QR** y después **Descargar QR PNG**.
5. Imprime ese mismo QR para todos.

Si cambias el nombre del repositorio o la dirección pública, genera un QR nuevo.

## Nota

Este proyecto no tiene panel de administración. Para adelantar o cambiar una etapa, se edita `js/config.js` y se publica nuevamente el sitio.
