# Verificación del rediseño en armonía

## Resultado

Revisión visual independiente: **SHIP**, sin bloqueos materiales. Portada, catálogo abierto, historia y pedido comparten crema, tinta azul, acciones rojas y fotografía protagonista. La revisión del DOM confirma que no hay solapamiento entre columnas ni desborde horizontal en escritorio. Se revisaron también la vista móvil, delivery, recojo y el modelo antes/después de girar.

## Comprobaciones

- Compilación TypeScript estricta y build de producción Vite.
- 13 pruebas unitarias: nueve de comercio y cuatro de matemáticas del visor.
- Playwright con Microsoft Edge aislado: flujo de carta y pedido en escritorio 1440×1000 y móvil 390×844.
- Búsqueda sin resultados y recuperación; categorías; filtro sin picante; agregar, incrementar, disminuir, eliminar y recuperar el carrito vacío.
- Persistencia de dos wantanes después de recargar, con total S/ 28.00.
- Delivery exige dirección y distrito; recojo oculta ambos campos y excluye direcciones antiguas del mensaje.
- WhatsApp apunta a 51927038094, con productos, cantidades e importes correctos. La prueba intercepta el destino externo: no se envían mensajes.
- El modelo externo se carga solo después de activar el visor. La prueba real verifica WebGL, arrastre del cursor, controles que orbitan la cámara, zoom, reinicio y cierre del detalle.
- Las capturas antes/después muestran geometría desde ángulos distintos. No se usa la rotación de una fotografía como sustituto de 3D.
- Sin errores de JavaScript ni desbordes horizontales en los flujos comprobados. Fotografías cargadas antes de las capturas completas.

## Repetir

`npm test` ejecuta las pruebas unitarias. `npm run test:e2e` ejecuta tres pruebas de navegador y omite la repetición del modelo remoto en móvil; usa el puerto aislado 5180. En Windows utiliza Microsoft Edge instalado. En otros sistemas ejecutar antes `npx playwright install chromium`. El modelo de Sketchfab necesita Internet.

## Límites

El arroz al wok es un modelo 3D de referencia de samuelomo, con licencia CC BY 4.0; no es una captura del restaurante. El resto del catálogo usa fotografías de referencia. La arquitectura admite GLB y secuencias auténticas, pero no inventa ángulos de platos sin recursos.

La portada es una adaptación fotográfica asistida por IA y está identificada en sus créditos. No hay backend, pagos, inventario, envío automático de mensajes ni cálculo definitivo de delivery. La prueba en teléfono físico sigue pendiente: la emulación no verifica teclado, zonas seguras ni sensación del gesto en hardware real.
