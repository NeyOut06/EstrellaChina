# Despliegue en Vercel

Esta aplicación compila a archivos estáticos con Vite. No usa backend, base de datos ni claves privadas.

## Comprobar la compilación

Con Node.js 24:

```sh
npm install
npm test
npm run build
npm run preview
```

Una compilación correcta genera `dist/index.html` y sus recursos. `npm run preview` permite revisar esa salida localmente; no sustituye el alojamiento de producción.

## Configuración del proyecto

Importa el repositorio en Vercel. Si el repositorio contiene otros proyectos, selecciona `estrella-china` como directorio raíz; si el repositorio contiene solamente esta aplicación, usa su raíz.

| Opción | Valor |
| --- | --- |
| Framework Preset | Vite |
| Install Command | `npm install` — o `npm ci` cuando el lockfile esté confirmado |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Node.js Version | 24.x |
| Environment Variables | Ninguna requerida |

Referencias oficiales: [Vite en Vercel](https://vercel.com/docs/frameworks/frontend/vite) y [versiones de Node.js disponibles](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions).

Las secciones de la carta usan navegación en la propia página; no necesitan un servidor de rutas. Usa HTTPS en producción. Publicar una actualización del catálogo reemplaza los archivos estáticos; el carrito guardado recupera identificadores y los cruza con el catálogo nuevo.

## Datos que debes confirmar para uso comercial

Reemplaza los datos de demostración de `src/data/menu.ts` por la carta aprobada, incluidos precios, ingredientes y fotografías. Confirma el número `WHATSAPP_NUMBER` de `src/lib/whatsapp.ts` y la información de locales mostrada por la interfaz.

Conserva las atribuciones requeridas en `docs/ASSET_SOURCES.md`. Las imágenes de referencia no deben presentarse como fotografías del restaurante. Si añades modelos GLB/GLTF, verifica también sus permisos y sirve el modelo y sus texturas con rutas estables.

La tarifa de delivery no está definida ni calculada por el frontend; el restaurante debe confirmar el reparto y el importe final mediante WhatsApp. No añadas una cifra al total sin disponer de una política real.

## Revisión después del despliegue

Comprueba en computadora y móvil que carguen las fotos y la carta, que funcionen búsqueda y filtros, que el carrito sobreviva a una recarga y que permita actualizar y eliminar productos. Revisa que delivery exija dirección y distrito, y que recojo no solicite ni incluya dirección.

Abre WhatsApp desde el resumen y revisa destinatario, cantidades, importes, caracteres acentuados y modalidad. Abrir el enlace prepara un mensaje; el envío definitivo lo realiza el cliente dentro de WhatsApp. Esta comprobación puede hacerse sin enviar ningún pedido.

El alojamiento estático sirve la aplicación y sus imágenes; no recibe un registro de pedidos. El carrito se guarda solo en el navegador y los datos personales del formulario no se persisten por esta aplicación.
