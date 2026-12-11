# Ruta Mayorista

Código fuente de la versión con rutas a Cajas, Salida y Salida de emergencia.

## Abrir el mapa

Descomprime el ZIP y abre `dist/index.html` en un navegador. Puedes buscar productos o destinos, iniciar el recorrido y activar la voz según las capacidades de tu navegador. El mapa y las distancias son simulados.

## Publicar el mapa en GitHub Pages

Copia `index.html`, `style.css` y `app.js` desde `dist/` a la raíz del repositorio. En **Settings → Pages**, selecciona **Deploy from a branch**, elige **main** y **/ (root)** y guarda.

## Código del servidor

La carpeta `worker/` incluye el panel administrativo, la autenticación y el almacenamiento del catálogo. El mapa local y GitHub Pages ejecutan la parte estática. El panel y la edición requieren el entorno de servidor de ChatGPT Sites, una identidad autenticada por la plataforma y un bucket R2 enlazado como `BUCKET`.

Desde la raíz del proyecto, ejecuta `node worker/build.mjs` para generar `dist/server/index.js`. Configura los valores de entorno `ADMIN_EMAILS`, `ADMIN_LOGIN_ID`, `ADMIN_PASSWORD_HASH` y `ADMIN_SESSION_KEY` en el servidor. El hash usa SHA-256 en hexadecimal y la clave de sesión debe ser aleatoria. Configura el identificador del proyecto de Sites en su propio manifiesto de publicación.
