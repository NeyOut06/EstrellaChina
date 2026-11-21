# Privacidad técnica y preparación de analítica

## Almacenamiento y terceros

| Mecanismo | Contenido y duración | Finalidad |
| --- | --- | --- |
| `localStorage` | Identificadores, cantidades y opciones válidas del catálogo. Permanece hasta que se retiran los productos o se borran los datos del sitio. | Recuperar el carrito. |
| `sessionStorage` | Identificador de la sede. Permanece durante la sesión de la pestaña. | Evitar repetir la selección al recargar. |
| `sessionStorage` | Identificador de sede y selección de productos de la confirmación pendiente. Se descarta al resolver la confirmación, cambiar de sede o cerrar la sesión. | Evitar retirar productos de otro pedido al volver del chat. |
| Memoria de la página | Datos de contacto, dirección e indicaciones mientras se prepara el pedido. | Validar el formulario y preparar el borrador que decide enviar el usuario. |

El código de la carta no crea cookies ni usa IndexedDB. No se integran scripts de seguimiento. Cloudflare puede tratar metadatos técnicos para servir el sitio. WhatsApp recibe el borrador cuando el cliente pulsa para abrirlo y el restaurante recibe los datos cuando se envía el mensaje. Google Maps solo se abre por acción del usuario. Confirmar las condiciones de alojamiento y del chat, los países, los destinatarios y las garantías antes de publicación comercial. El sitio no controla la gestión de historiales y respaldos de los servicios de terceros.

## Propuesta para Google Analytics 4, sin medición instalada

| Evento | Parámetros admitidos si se autoriza |
| --- | --- |
| `view_item`, `add_to_cart`, `remove_from_cart` | ID público de producto, sección, categoría e intervalo de cantidad. |
| `begin_checkout` | ID de sede, etapa y modalidad seleccionada. |
| `whatsapp_order_click` | ID de sede y modalidad. Es un clic hacia la mensajería. |
| `select_category` | ID de sección y categoría. |
| `select_district` | ID de sede y si el distrito pertenece a la cobertura. |
| `select_branch`, `change_branch` | ID público de sede. |
| `search` | Sección, intervalo de longitud y número de resultados en intervalos. |
| `search_suggestion_selected` | Sección y si la sugerencia correspondió a una coincidencia de catálogo. |

Antes de habilitar medición, determinar la base aplicable, actualizar privacidad y obtener el consentimiento cuando corresponda antes de cargar la etiqueta. Usar una lista cerrada de parámetros. Excluir texto de búsqueda, nombres, teléfonos, direcciones, referencias, notas, URL de WhatsApp, mensaje y datos de sesión o confirmación. Deshabilitar medición automática de eventos salientes, búsqueda del sitio, formularios y captura de URL con datos de pedido. Verificar payloads y solicitudes con datos ficticios. La carta no emite eventos de compra. El restaurante confirma el pedido por chat.
