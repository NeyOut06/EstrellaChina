# Pedido y movimiento de diálogos

El pedido conserva su carrito, cantidades, subtotal, datos por modalidad y enlace de WhatsApp. Los campos se validan al perder el foco y al confirmar. La dirección y el distrito siguen siendo exclusivos de delivery; el mensaje no se envía automáticamente.

`useDialogMotion(ref, open, onClose, { variant })` mantiene el diálogo nativo y su contención de foco hasta terminar la salida. Devuelve `requestClose` y `phase`. Los botones de cerrar, `cancel` con `preventDefault()` y el clic en el fondo deben llamar `requestClose`; el callback del padre se ejecuta al terminar la salida, conservando el contenido durante la animación.

- Variante `drawer`: desplazamiento horizontal; variante `modal`: desplazamiento corto y escala de 0.97.
- Web Animations API; solo `transform` y `opacity`.
- Entrada de 240 ms; salida de 180 ms. Movimiento reducido: fundido de 120 ms.
- Se lee la presentación actual antes de cancelar una animación. Una generación identifica cada transición y evita que una salida antigua cierre una apertura nueva.
- Promesa de finalización con límite de tiempo; limpieza al desmontar y bloqueo de scroll mantenido hasta cerrar.

El CSS puede usar `data-phase` (`closed`, `entering`, `open`, `closing`) y `data-dialog-motion` (`drawer`, `modal`) para el fondo. Debe desactivar los keyframes anteriores de apertura para estos diálogos. El indicador de modalidad se ubica tras los botones mediante `.mode-indicator` y `.order-modes[data-mode]`, moviendo únicamente su `transform`.

Verificación: compilador TypeScript y nueve pruebas existentes de comercio aprobados. El comportamiento del teclado virtual, las zonas seguras y el tacto requieren comprobación en un teléfono físico; una captura de tamaño móvil no los certifica.
