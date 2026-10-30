# Carta y pedidos

La carta inicial es de demostración; no representa precios, porciones, ingredientes ni disponibilidad confirmados del restaurante. Todos los datos editables están en `src/data/menu.ts`.

## Catálogo

`Dish` incluye nombre, descripción, precio, ruta de fotografía, categoría, ingredientes, sabores y nivel de picante (0 a 3). Los platos tradicionales de esta carta están marcados sin picante; modifica cada nivel si la receta real cambia. `modelUrl` queda disponible para un GLB/GLTF real y autorizado; una foto con perspectiva no es un modelo 3D.

Las listas de ingredientes son descriptivas y no sustituyen una ficha aprobada de alérgenos. Confirma las recetas reales antes de publicar la carta comercial.

## Carrito

`CartProvider` y `useCart()` exponen `items`, `addItem`, `updateQuantity`, `removeItem`, `clearCart`, `count` y `subtotal`.

La clave `estrella-china-cart-v1` de localStorage guarda solamente identificadores y cantidades. Al recuperar se usan los platos y precios actuales del catálogo; se ignoran datos inválidos, productos retirados y cantidades no enteras. Las cantidades duplicadas se agrupan y se limitan a 99. Si el navegador bloquea almacenamiento, el carrito continúa funcionando durante la sesión.

Los subtotales se calculan en céntimos. `formatPrice` presenta soles peruanos con dos decimales.

## Checkout y WhatsApp

`validateCustomer(customer)` devuelve errores por campo. Nombre y celular peruano son obligatorios. La dirección completa y el distrito se validan solamente en delivery; referencia e indicaciones son opcionales. El modo recojo nunca incorpora datos de dirección al mensaje, aunque permanezcan en el estado del formulario tras cambiar de modalidad.

`buildWhatsAppMessage(items, customer)` genera el resumen y `buildWhatsAppUrl(items, customer)` lo codifica en la URL oficial `https://wa.me/51927038094?text=...`. El número provisional se centraliza en `WHATSAPP_NUMBER` dentro de `src/lib/whatsapp.ts`.

La interfaz debe validar el formulario antes de abrir la URL. WhatsApp recibe un borrador; el cliente debe enviarlo manualmente. Este frontend no registra, cobra ni envía pedidos automáticamente. No se vacía el carrito al abrir WhatsApp.

No se inventa una tarifa de reparto: el resumen indica que el costo de delivery y el importe final requieren confirmación del restaurante. El total calculado corresponde a productos.

## Verificación

Con Node 24: `node --experimental-strip-types --test tests/commerce.test.ts`.

Las pruebas cubren persistencia defensiva, recuperación con precios actuales, límites de cantidades, cálculo monetario, validación por modalidad, exclusión de direcciones en recojo y codificación del enlace de WhatsApp.
