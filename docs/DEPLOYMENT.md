# Cloudflare Pages

El sitio es estático y está configurado para Cloudflare Pages Free. Usar la raíz del repositorio, Node.js 24, `npm ci`, `npm run build` y `dist` como salida. `npm run preview` sirve la compilación local. Las rutas legales se generan como archivos HTML con metadatos propios y Cloudflare Pages las sirve sin extensión. No se necesitan Pages Functions. [Rutas de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/)

## Datos de publicación

1. Revisar identidad legal, privacidad, ARCO y Libro de Reclamaciones con la matriz de [cumplimiento](CUMPLIMIENTO_PARA_PUBLICAR.md).
2. Confirmar direcciones, horarios, cobertura comercial y destinos en `src/data/branches.ts`. Surco usa el WhatsApp compartido para coordinar recojo hasta confirmar dirección y enlace de ubicación.
3. Configurar `VITE_LIBRO_RECLAMACIONES_CHORRILLOS_URL` y `VITE_LIBRO_RECLAMACIONES_SURCO_URL` con los destinos HTTPS aprobados. Usar `VITE_LIBRO_RECLAMACIONES_URL` para el enlace compartido solo si se confirma su alcance. Las variables `VITE_` son públicas.
4. Confirmar los pedidos de ambas sedes y sus destinos usando un entorno de prueba, sin enviar un pedido real.

## Cabeceras y verificación

`public/_headers` se copia a `dist/_headers`. Incluye protección frente a marcos, restricción de permisos y referencias, HSTS y política de contenido. Fuentes, scripts e imágenes del flujo actual se sirven desde el propio sitio. La apertura de WhatsApp y los enlaces a mapas se conservan como navegación externa. Si se habilita el visor de un proveedor externo en el futuro, revisar el CSP de ese recurso antes de activarlo. [Cabeceras de Cloudflare Pages](https://developers.cloudflare.com/pages/configuration/headers/)

La compilación se probó sirviendo `dist` con sus cabeceras por HTTP local, primero con `Content-Security-Policy-Report-Only` y después con `Content-Security-Policy`. En Edge a 390 × 844, el catálogo, las cinco rutas legales y un pedido de recojo ficticio de Surco funcionaron sin violaciones de CSP, errores de recursos ni solicitudes externas inesperadas. Se interceptó la apertura de WhatsApp. Edge avisó que `upgrade-insecure-requests` se ignora en modo de informe. `npm run preview` no aplica automáticamente `_headers`.

En una Preview autorizada, usar `curl -I` sobre `/` y las rutas legales para comprobar las cabeceras efectivas con HTTPS. Volver a revisar navegación, carga de recursos y enlaces de pedido con CSP aplicada. La prueba local no verifica el certificado ni las cabeceras que Cloudflare entrega en su infraestructura.

## Rastreo y rendimiento

La URL de producción confirmada para metadatos es `https://estrellachina.pages.dev`. Si se cambia de dominio, actualizar `index.html`, `public/robots.txt` y el origen en `scripts/write-legal-pages.mjs`. Revalidar enlaces, sitemap y canonical. GA4 y Search Console quedan para configuración autorizada. [Inventario de privacidad y medición](PRIVACIDAD_TECNICA.md)

El HTML inicial incluye el título, la descripción, la URL canónica y los metadatos sociales de cada ruta. El sitemap enumera la carta y las cinco páginas legales. React renderiza el catálogo antes de elegir una sede. Google necesita ejecutar JavaScript para leer ese contenido. Tras publicar, comprobar con Inspección de URL que el HTML renderizado contiene el catálogo. [Guía de SEO para JavaScript de Google](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)

Las dos pasadas de la compilación final a 390 × 844, sin limitación de CPU o red, registraron LCP de 848 ms en modo informe y 304 ms con CSP aplicada, con CLS de 0 en ambos casos. Estas mediciones locales dependen de la carga del equipo. INP de campo queda por verificar con datos reales, si hay cobertura suficiente en CrUX. [Medición de Web Vitals](https://web.dev/articles/vitals-measurement-getting-started)
