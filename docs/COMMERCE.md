# Carta y pedidos

La carta se basa en los documentos del restaurante. `src/data/menu.ts` reúne el menú personal, la carta y los combos familiares. La vigencia comercial debe revisarse con el local.

## Catálogo

`Dish` incluye nombre, descripción, precio, categoría y fotografía opcional. Las etiquetas de sabor y picante aparecen según el catálogo. `modelUrl` queda disponible para un recurso GLB/GLTF autorizado.

Las listas de ingredientes son descriptivas y no sustituyen una ficha aprobada de alérgenos. Confirma las recetas reales antes de publicar la carta comercial.

## Carrito

`CartProvider` y `useCart()` exponen `items`, `addItem`, `updateQuantity`, `removeItem`, `clearCart`, `count` y `subtotal`.

La clave `estrella-china-cart-v1` de localStorage guarda identificadores, cantidades y opciones. Al restaurarlo se verifican los productos y opciones contra el catálogo. Las configuraciones iguales se agrupan hasta 99 unidades. Si el navegador bloquea el almacenamiento, el carrito sigue funcionando durante la sesión.

Los subtotales se calculan en céntimos. `formatPrice` presenta soles peruanos con dos decimales.

## Checkout y WhatsApp

`validateCustomer(customer)` devuelve errores por campo. Nombre y celular peruano son obligatorios. La dirección completa y el distrito se validan solamente en delivery; referencia e indicaciones son opcionales. El modo recojo nunca incorpora datos de dirección al mensaje, aunque permanezcan en el estado del formulario tras cambiar de modalidad.

`buildWhatsAppMessage(items, customer)` genera el resumen y `buildWhatsAppUrl(items, customer)` lo codifica en la URL oficial `https://wa.me/51927038094?text=...`. El número provisional se centraliza en `WHATSAPP_NUMBER` dentro de `src/lib/whatsapp.ts`.

La interfaz valida el formulario antes de abrir la URL. El cliente envía el borrador en WhatsApp. Cuando vuelve a la carta y confirma el envío, se retiran del carrito las cantidades de ese pedido y se limpian sus datos personales. Si el cliente cancela, conserva la selección.

`getOrderTotals` suma S/ 4.00 de delivery al subtotal para Chorrillos, Barranco, Santiago de Surco y Miraflores. En recojo el cargo es cero. La interfaz y el mensaje utilizan el mismo cálculo.

## Verificación

Con Node 24: `node --experimental-strip-types --test tests/commerce.test.ts`.

Las pruebas cubren persistencia defensiva, recuperación con precios actuales, límites de cantidades, cálculo monetario, validación por modalidad, exclusión de direcciones en recojo y codificación del enlace de WhatsApp.
