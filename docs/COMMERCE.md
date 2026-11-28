# Carta y pedidos

La carta se basa en los documentos del restaurante. `src/data/menu.ts` reúne el menú personal, la carta y los combos familiares. La vigencia comercial debe revisarse con el local.

## Catálogo

`Dish` incluye nombre, descripción, precio, categoría y fotografía opcional. Las etiquetas de sabor y picante aparecen según el catálogo. `modelUrl` queda disponible para un recurso GLB/GLTF autorizado.

Las listas de ingredientes son descriptivas y no sustituyen una ficha aprobada de alérgenos. Confirma las recetas reales antes de publicar la carta comercial.

## Carrito

`CartProvider` y `useCart()` exponen `items`, `addItem`, `updateQuantity`, `removeItem`, `clearCart`, `count` y `subtotal`.

La clave `estrella-china-cart-v1` de localStorage guarda identificadores, cantidades y opciones. Al restaurarlo se verifican los productos y opciones contra el catálogo. Las configuraciones iguales se agrupan hasta 99 unidades. Si el navegador bloquea el almacenamiento, el carrito sigue funcionando durante la sesión.

Los subtotales se calculan en céntimos. `formatPrice` presenta soles peruanos con dos decimales.

## Sedes, checkout y WhatsApp

`src/data/branches.ts` es la fuente de teléfonos, direcciones, enlaces, cobertura, tarifas, modalidades y recojo. Para actualizar una sede, cambia sus datos confirmados en `BRANCHES`. Para añadir otra, actualiza también la unión `BranchId`, usa un número internacional sin `+` para `whatsappNumber` y conserva un número legible en `whatsappDisplay`. El catálogo y el carrito son compartidos.

| Sede | WhatsApp | Delivery | Recojo |
| --- | --- | --- | --- |
| Chorrillos | +51 927 038 094 | Chorrillos, Barranco, Santiago de Surco y Miraflores | Defensores del Morro 375, Chorrillos, Lima |
| Surco | +51 927 038 094 | Santiago de Surco | Se coordina por WhatsApp. La dirección y el enlace de ubicación deben ser confirmados por el restaurante. |

El delivery cuesta S/ 4.00 por pedido en ambas sedes. El recojo no tiene ese cargo. La interfaz y el mensaje usan `getOrderTotals` para calcular importes en céntimos. Al cambiar de sede se conservan los platos. Si el distrito anterior queda fuera de cobertura, se descartan los datos de esa dirección. Surco preselecciona su único distrito.

`validateCustomer` exige una sede válida, nombre y celular peruano de nueve dígitos que comience en 9. En delivery también exige la dirección completa y un distrito permitido por la sede. El campo móvil normaliza espacios al pegar un número peruano válido. Los prefijos internacionales y los separadores distintos de espacios no se aceptan. Los datos de entrega no se incluyen en los pedidos de recojo. El aviso de privacidad está antes de los campos de contacto.

`buildWhatsAppMessage` vuelve a validar al cliente y resuelve cada selección con el catálogo actual. `buildWhatsAppUrl` usa el destino autorizado de la sede y codifica los datos al preparar el borrador. La sede y la modalidad aparecen en el mensaje. El código limita la longitud total del enlace y pide dividir pedidos que superen ese límite. El mensaje se puede editar en WhatsApp. El restaurante debe verificar allí la disponibilidad, los importes y la aceptación del pedido.

Abrir WhatsApp no confirma un envío. Si el cliente indica que sí envió el borrador, se retiran solamente las cantidades correspondientes y se limpian los datos del formulario. Si cancela, mantiene su selección. La confirmación se invalida al cambiar de sede o si el carrito ya no contiene las variantes y cantidades originales. En la sesión se guarda solo el identificador de sede y, mientras se confirma un envío, una copia de los IDs, opciones y cantidades. El enlace y los datos personales permanecen únicamente en memoria hasta continuar hacia WhatsApp.

## Verificación

Con Node 24: `node --experimental-strip-types --test tests/commerce.test.ts`.

Las pruebas cubren la restauración del carrito, precios del catálogo, cantidades, importes, teléfonos, sedes inválidas, cobertura y destino de WhatsApp, exclusión de direcciones de entrega en recojo y codificación del mensaje.
