# Verificación de la carta móvil

## Resultado

Revisión del catálogo y del pedido en navegador. La carta mantiene la identidad crema, roja y azul y la cuadrícula de dos columnas en móviles y cuatro en escritorio. Cada imagen de producto se usa en una sola ficha y lleva la etiqueta «Foto referencial». Las fichas restantes utilizan la identidad visual de su categoría.

Se verificaron las 229 fichas a 390px. Las 80 imágenes corresponden a 17 menús personales, 61 platos de carta y dos combos familiares. Se comprobaron sus dimensiones, carga, etiquetas y contenido único. El detalle mantiene el encuadre 3:2 a 320, 390, 768 y 1440px.

## Catálogo y reglas

- 229 productos con identificadores únicos: 52 menús personales, 167 productos de carta y 10 combos familiares.
- Los 52 menús requieren elegir sopa wantán o wantán frito sin recargo. 32 requieren además arroz blanco o porción de chaufa; los 20 platos de arroz, fideos y combinados no agregan un segundo acompañamiento.
- Porciones personales y familiares, preparación crocante y adicionales conservan los precios de la carta. Los cuatro precios desalineados de la foto de chaufas fueron confirmados por el usuario el 6 de noviembre de 2026.
- Los combos 10B, 10C y 10D permiten una sola elección entre sopa, tallarín o wantán. Es la interpretación confirmada por el usuario.
- La condición «Precio con Tarjeta Dcto. Estrella China» acompaña los combos en catálogo, configuración, carrito y mensaje.
- Se muestran únicamente las etiquetas de sabor o picante documentadas, sin «sin picante» generalizado.

## Comprobaciones realizadas

- TypeScript estricto y compilación Vite.
- 24 pruebas unitarias de persistencia, validación, dinero, opciones, precios y mensaje. Incluyen las verificaciones matemáticas del visor.
- Diez pruebas Playwright en Microsoft Edge con la compilación de producción. Cinco flujos en escritorio 1440×1000 y los mismos cinco en móvil emulado de 390×844.
- La prueba móvil confirma dos columnas tanto a 390px como a 320px, sin desbordes horizontales.
- Búsqueda, estado vacío, recuperación, categorías, ordenamiento y carga progresiva 24/48/52.
- Menú de S/21 con dos configuraciones distintas: entrada y acompañamiento gratuitos, líneas separadas, cantidades independientes y recuperación después de recargar.
- Delivery exige dirección y uno de los cuatro distritos habilitados, incluso ante valores añadidos al selector por manipulación del navegador. Se prueban los cuatro y el cargo fijo de S/ 4.00. Recojo omite dirección, distrito, referencia y delivery.
- Chaufa de pollo familiar a S/39; tallarín a S/30 más S/19 de adicionales; combo 10B a S/320. El total de prueba conserva S/408.
- El mensaje de WhatsApp presenta cantidades, elecciones, observaciones, importes y condiciones aplicables. Las aperturas externas se interceptan durante las pruebas.
- Al abrir WhatsApp el carrito conserva sus productos. Se comprueban la cancelación, la confirmación tras recarga, la prevención de doble clic, el vaciado y el segundo pedido. Los datos de contacto y observaciones no se escriben en el almacenamiento web.
- La estructura no carga iframe, Sketchfab ni model-viewer. La implementación del visor permanece en el repositorio para una fase posterior.
- Sin errores de JavaScript en los flujos probados. Revisión visual de catálogo, configurador, variantes del carrito, delivery, recojo y combos, en escritorio y móvil.
- Las imágenes nuevas se exportaron a WebP de 1200×800. La revisión a 390px recorre el catálogo completo y comprueba que todas las imágenes visibles se decodifiquen, con relación 3:2 y sin repetir archivo ni contenido entre fichas.
- Las tarjetas incorporan una entrada sutil con GSAP que solo anima transformación y opacidad y se desactiva cuando el dispositivo solicita movimiento reducido.

## Repetir

`npm test` ejecuta las pruebas unitarias. `npm run test:e2e` ejecuta los seis flujos y levanta un servidor aislado en el puerto 5180 que se cierra al finalizar. En Windows utiliza Edge instalado. Las capturas locales se guardan en `.impeccable/review-catalog/`, fuera del control de versiones.

## Límites

La revisión móvil utiliza emulación. El cliente envía su mensaje en WhatsApp y confirma en la carta que lo envió. El restaurante coordina la disponibilidad y el tiempo de entrega por chat. Las imágenes son recreaciones referenciales y las porciones y recetas deben contrastarse con el establecimiento. La captura 360° se conserva para una fase posterior. El Libro de Reclamaciones requiere el destino oficial del negocio antes de activar su enlace.
