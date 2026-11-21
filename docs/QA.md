# Verificación de la carta móvil

## Resultado

Revisión visual aprobada para la carta con imágenes referenciales. La interfaz conserva la identidad crema, roja y azul; muestra dos productos por fila en móvil y cuatro en escritorio. Los 229 productos tienen cobertura visual: 19 conservan su fotografía específica y 210 usan una fotografía profesional de referencia de su categoría, identificada explícitamente como «Foto referencial». No se fabrican ángulos 360°.

## Catálogo y reglas

- 229 productos con identificadores únicos: 52 menús personales, 167 productos de carta y 10 combos familiares.
- Los 52 menús requieren elegir sopa wantán o wantán frito sin recargo. 32 requieren además arroz blanco o porción de chaufa; los 20 platos de arroz, fideos y combinados no agregan un segundo acompañamiento.
- Porciones personales y familiares, preparación crocante y adicionales conservan los precios de la carta. Los cuatro precios desalineados de la foto de chaufas fueron confirmados por el usuario el 6 de noviembre de 2026.
- Los combos 10B, 10C y 10D permiten una sola elección entre sopa, tallarín o wantán. Es la interpretación confirmada por el usuario.
- La condición «Precio con Tarjeta Dcto. Estrella China» acompaña los combos en catálogo, configuración, carrito y mensaje.
- Se muestran únicamente las etiquetas de sabor o picante documentadas, sin «sin picante» generalizado.

## Comprobaciones realizadas

- TypeScript estricto y compilación Vite.
- 21 pruebas unitarias: persistencia, validación del cliente, dinero, opciones obligatorias, variantes, precios canónicos y contenido del mensaje; se conservan cuatro pruebas matemáticas del visor futuro.
- Seis pruebas Playwright con Microsoft Edge: tres flujos en escritorio 1440×1000 y los mismos tres en móvil 390×844.
- La prueba móvil confirma dos columnas tanto a 390px como a 320px, sin desbordes horizontales.
- Búsqueda, estado vacío, recuperación, categorías, ordenamiento y carga progresiva 24/48/52.
- Menú de S/21 con dos configuraciones distintas: entrada y acompañamiento gratuitos, líneas separadas, cantidades independientes y recuperación después de recargar.
- Delivery exige dirección y distrito. Recojo elimina esos campos y excluye cualquier dirección anterior del mensaje.
- Chaufa de pollo familiar a S/39; tallarín a S/30 más S/19 de adicionales; combo 10B a S/320. El total de prueba conserva S/408.
- El mensaje de WhatsApp contiene sección, elecciones, adicionales, condiciones e importes correctos. Las aperturas externas se interceptan; no se envían mensajes.
- La estructura no carga iframe, Sketchfab ni model-viewer. La implementación del visor permanece en el repositorio para una fase posterior.
- Sin errores de JavaScript en los flujos probados. Revisión visual de catálogo, configurador, variantes del carrito, delivery, recojo y combos, en escritorio y móvil.
- Las nueve nuevas fotografías referenciales se exportaron a WebP de 960×960. En móvil no se observaron imágenes rotas ni desborde horizontal; las imágenes fuera de la primera pantalla usan carga diferida.
- Las tarjetas incorporan una entrada sutil con GSAP que solo anima transformación y opacidad y se desactiva cuando el dispositivo solicita movimiento reducido.

## Repetir

`npm test` ejecuta las pruebas unitarias. `npm run test:e2e` ejecuta los seis flujos y levanta un servidor aislado en el puerto 5180 que se cierra al finalizar. En Windows utiliza Edge instalado. Las capturas locales se guardan en `.impeccable/review-catalog/`, fuera del control de versiones.

## Límites

La revisión de móvil utiliza emulación; teclado físico, zonas seguras y comportamiento táctil real deben comprobarse en un teléfono. No hay backend, pagos, inventario ni confirmación automática. El cliente revisa y envía su mensaje en WhatsApp; el restaurante confirma disponibilidad y delivery. Las imágenes nuevas son referencias de categoría, no fotografías del plato real. Las fotografías definitivas y la captura 360° de cada plato siguen pendientes para una fase posterior.
