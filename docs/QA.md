# Verificación de la carta móvil

## Resultado

La carta mantiene la identidad crema, roja y azul y la cuadrícula de dos columnas en móvil y cuatro en escritorio. El aviso de imágenes referenciales acompaña el catálogo filtrado y la ficha de detalle. La prueba de inventario verifica que las rutas sean únicas, correspondan a las fichas y existan. La cobertura actual está en [Fotos por plato](FOTOS_POR_PLATO.md).

Pasaron 36 pruebas de Node. La suite completa de Playwright pasó 21 de 22 casos en una ejecución con dos procesos. Una comprobación de privacidad agotó el tiempo mientras cargaba la página. Se corrigió la espera de navegación y se repitieron ese recorrido y el selector de sede en escritorio y móvil con cuatro resultados correctos. La compilación final se realizó con Node.js 24.

## Catálogo y reglas

- 229 productos con identificadores únicos: 52 menús personales, 167 productos de carta y 10 combos familiares.
- Los 52 menús requieren elegir sopa wantán o wantán frito sin recargo. 32 requieren además arroz blanco o porción de chaufa; los 20 platos de arroz, fideos y combinados no agregan un segundo acompañamiento.
- Porciones personales y familiares, preparación crocante y adicionales conservan los precios de la carta. Los cuatro precios desalineados de la foto de chaufas fueron confirmados por el usuario el 6 de noviembre de 2026.
- Los combos 10B, 10C y 10D permiten una sola elección entre sopa, tallarín o wantán. Es la interpretación confirmada por el usuario.
- La condición «Precio con Tarjeta Dcto. Estrella China» acompaña los combos en catálogo, configuración, carrito y mensaje.
- Se muestran únicamente las etiquetas de sabor o picante documentadas, sin «sin picante» generalizado.

## Cobertura fotográfica completa

Se añadieron 55 recreaciones para completar las 229 fichas. Las 226 recreaciones del directorio `public/images/platos/` se decodificaron, tienen 1200 × 800 píxeles y contenido de archivo distinto. Se mantienen otras tres referencias con crédito. La prueba de inventario ahora exige imagen en cada producto. Los prompts y fuentes se registran en [Referencias del catálogo completo](REFERENCIAS_CATALOGO_COMPLETO.md). Las recetas ambiguas se interpretaron para la propuesta por solicitud del usuario y requieren validación del restaurante.

Pasaron las 36 pruebas unitarias, la compilación de producción y las dos pruebas Playwright de cobertura completa en escritorio y celular. Cada recorrido carga menú personal, carta y familiares, abre todas las tandas y decodifica los 229 archivos sin repetir rutas. El primer intento de escritorio se interrumpió al escribir sus temporales por falta de espacio. El recorrido final completo pasó con temporales y resultados en E:.

El disco C: se llenó durante la generación. Los once archivos que no se guardaron se regeneraron después de liberar espacio. Las capturas y trazas temporales se archivaron en `E:/Codex-artifacts/estrella-china-2026-11-28/`. Las dependencias instaladas se trasladaron a `E:/Codex-artifacts/estrella-china-deps-2026-11-28/node_modules` y la carpeta original `node_modules` es una unión de Windows a ese directorio. Los comandos npm siguen ejecutándose desde el repositorio. El código y los recursos publicados permanecen en C:.

## Comprobaciones realizadas

- TypeScript estricto y compilación Vite.
- Pruebas de Node para persistencia, validación, dinero, opciones, precios, mensaje, búsqueda, rutas legales, inventario de fotos y geometría del visor.
- Flujos Playwright en Microsoft Edge, en escritorio y móvil emulado. El selector se revisó visualmente en 360×800, 390×844, 768×1024, 1366×768 y 1920×1080. Se comprobaron foco inicial, Escape, selección con teclado, restauración de foco, cambio y recarga.
- La prueba móvil confirma dos columnas tanto a 390px como a 320px, sin desbordes horizontales.
- Búsqueda aproximada, sugerencias, alias, cambio de sección desde resultados, estado vacío, categorías por flechas, teclado y gestos, ordenamiento y carga progresiva 24/48/52.
- Menú de S/21 con dos configuraciones distintas: entrada y acompañamiento gratuitos, líneas separadas, cantidades independientes y recuperación después de recargar.
- Delivery exige dirección y un distrito aprobado por sede. En Chorrillos se comprobaron los cuatro distritos y en Surco el único distrito, Santiago de Surco. El cargo es S/ 4.00. Recojo omite dirección de entrega, distrito, referencia y cargo.
- Chaufa de pollo familiar a S/39; tallarín a S/30 más S/19 de adicionales; combo 10B a S/320. El total de prueba conserva S/408.
- El mensaje de WhatsApp presenta cantidades, elecciones, observaciones, importes y condiciones aplicables. Las aperturas externas se interceptan durante las pruebas.
- Al abrir WhatsApp el carrito conserva sus productos. Se prueban los destinos de ambas sedes, la cancelación, la confirmación tras recarga, la prevención de doble clic, el segundo pedido y la invalidación de confirmación al cambiar de sede. Datos de contacto y observaciones no se escriben en el almacenamiento web.
- Las rutas legales abren y conservan sus títulos al recargar, incluso en una sesión nueva. Los enlaces heredados de privacidad y términos siguen operativos. Se probó CSP en modo informe y aplicado sobre una compilación local, sin abrir pedidos reales.
- La estructura no carga iframe, Sketchfab ni model-viewer. La implementación del visor permanece en el repositorio para una fase posterior.
- Sin errores de JavaScript en los flujos probados. Revisión visual de catálogo, configurador, variantes del carrito, delivery, recojo y combos, en escritorio y móvil.
- Las imágenes nuevas se exportaron a WebP de 1200×800. La revisión comprueba dimensiones, formato, platos representados, ausencia de archivos repetidos y carga diferida.
- Las tarjetas incorporan una entrada sutil con GSAP que solo anima transformación y opacidad y se desactiva cuando el dispositivo solicita movimiento reducido.

## Repetir

`npm test` ejecuta las pruebas unitarias. `npm run test:e2e` ejecuta los flujos en escritorio y móvil y levanta un servidor en el puerto 5180. En Windows utiliza Edge instalado. Las capturas quedan en `.impeccable/review-catalog/` y `.impeccable/review-multisede/`, fuera del control de versiones.

## Límites

La revisión móvil utiliza emulación. El cliente envía su mensaje en WhatsApp y confirma en la carta que lo envió. El restaurante coordina la disponibilidad y el tiempo de entrega por chat. Las imágenes son recreaciones referenciales y las porciones y recetas deben contrastarse con el establecimiento. La captura 360° se conserva para una fase posterior. El Libro de Reclamaciones requiere el destino oficial del negocio antes de activar su enlace.
