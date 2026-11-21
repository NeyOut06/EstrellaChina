# Revisión de la carta digital para publicación

Revisión técnica del 21 de noviembre de 2026. El alcance es el sitio estático de la carta que prepara pedidos mediante WhatsApp. Este documento registra los puntos que el restaurante y su asesor deben cerrar antes de publicar.

## Datos del negocio y atención

- Confirmar razón social, RUC, domicilio del responsable y un canal que efectivamente reciba solicitudes de acceso, rectificación, cancelación y oposición. La política visible usa el nombre comercial y la dirección del local suministrada para la carta.
- Entregar el enlace HTTPS al Libro de Reclamaciones del establecimiento. Configurar `VITE_LIBRO_RECLAMACIONES_URL` en el entorno de compilación, reconstruir y comprobar que el enlace aparece en Información al consumidor. Verificar la identidad del proveedor, el registro efectivo de quejas y reclamos, su constancia y la atención en el plazo legal aplicable. Pedir al operador del Libro evidencia del flujo en un ambiente de pruebas antes de activarlo. La carta omite el enlace cuando no hay un destino válido configurado.
- Confirmar cobertura, tarifa, condiciones de la tarjeta de descuento, precios y modalidad de atención del local. La carta muestra el cargo de S/ 4.00 para delivery antes de abrir WhatsApp. El restaurante coordina la aceptación y disponibilidad mediante su chat.

## Manejo de datos

- Antes de publicar, completar el aviso con la identidad legal del responsable, plazo o criterio concreto de conservación, finalidades y destinatarios efectivos. Confirmar si el negocio mantiene un banco de datos, los registros aplicables y la participación de repartidores o de otros proveedores.
- Revisar el tratamiento asociado al uso de WhatsApp, los roles de las partes, las posibles transferencias internacionales y sus garantías. Revisar la base aplicable al pedido y cuándo corresponde consentimiento previo. La carta informa antes de abrir el chat, no solicita marketing y no usa una casilla como autorización para fines adicionales.
- La carta conserva localmente el carrito con identificadores, cantidades y opciones. La confirmación temporal guarda solo la selección de productos en la sesión del navegador. El formulario no persiste nombre, teléfono, dirección, referencia ni observaciones en almacenamiento web. El enlace a WhatsApp se genera al confirmar y contiene el texto que se va a compartir. Tras el envío, la gestión y conservación del chat dependen del restaurante y de la plataforma.
- Publicar exclusivamente por HTTPS. Revisar también la configuración efectiva del alojamiento y del chat comercial, incluidas políticas de acceso por el personal, retención, registro de solicitudes y atención de incidentes.

## Imágenes

- Las imágenes generadas se marcan como referenciales. Contrastar porciones, ingredientes visibles, opciones y presentación con el restaurante antes de una publicación comercial.
- Conservar las atribuciones de las fotografías de terceros y verificar las condiciones de adaptación y reutilización de cada licencia. El registro público de créditos está en `public/images/credits.html`.

## Fuentes consultadas

- [Código de Protección y Defensa del Consumidor, Ley N.º 29571](https://cdn.www.gob.pe/uploads/document/file/1653346/Codigo%20Proteccion%20Consumidor.pdf.pdf)
- [Ley N.º 32495, Libro de Reclamaciones en comercio electrónico](https://busquedas.elperuano.pe/dispositivo/NL/2457203-1)
- [Decreto Legislativo N.º 1729, atención de reclamos y prácticas coercitivas](https://busquedas.elperuano.pe/dispositivo/NL/2486266-3/)
- [Proyecto de modificación del Reglamento del Libro de Reclamaciones, R. M. N.º 244-2026-PCM](https://www.gob.pe/institucion/pcm/normas-legales/8406634-244-2026-pcm)
- [Ley N.º 29733, Protección de Datos Personales](https://www.gob.pe/institucion/anpd/normas-legales/2018427-29733-2011)
- [Decreto Supremo N.º 016-2024-JUS, Reglamento de Protección de Datos Personales](https://www.congreso.gob.pe/Docs/DGP/DIDP/files/ds_016-2024-jus.pdf)
- [Política de mensajería de WhatsApp Business](https://whatsappbusiness.com/policy/)
