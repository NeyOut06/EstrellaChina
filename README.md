# Estrella China · Carta digital

Frontend de carta y pedidos para un chifa peruano, con React, TypeScript y Vite. La interfaz usa la identidad rojo, crema y dorado de Estrella China, con superficies glass, fotografías gastronómicas, filtros de carta y carrito persistente.

## Ejecutar

Requiere Node.js 24 y npm.

```sh
npm install
npm run dev
```

Abre la dirección local que muestra Vite en la terminal.

```sh
npm test          # Pruebas de lógica comercial
npm run build     # Verificación de TypeScript y compilación de producción
npm run preview   # Revisión local de la compilación
```

La salida de producción está en `dist/`. No requiere backend, base de datos ni variables de entorno. Consulta [las instrucciones de despliegue](docs/DEPLOYMENT.md) para Vercel.

## Funcionalidades

- Carta de demostración con categorías, búsqueda, fotos, ingredientes, sabores y nivel de picante.
- Vista ampliada con perspectiva y soporte preparado para incorporar modelos 3D reales.
- Carrito con cantidades, eliminación de productos, subtotal y total de productos.
- Checkout que cambia los campos obligatorios entre delivery y recojo en local.
- Generación de un mensaje para WhatsApp con el pedido y los datos del cliente.

El enlace abre WhatsApp con un borrador. El cliente debe pulsar enviar en WhatsApp; este frontend no confirma, registra ni envía pedidos automáticamente. Tampoco procesa pagos.

## Actualizar la carta y el contacto

Edita `src/data/menu.ts` para cambiar categorías, nombres, descripciones, precios, imágenes, ingredientes, sabores, nivel de picante y el campo opcional `modelUrl`.

La carta y los precios iniciales son referenciales. Sustitúyelos por los datos aprobados del restaurante antes de usarlos comercialmente. Los ingredientes de demostración no sustituyen una ficha de alérgenos confirmada.

El número provisional está centralizado en `WHATSAPP_NUMBER`, dentro de `src/lib/whatsapp.ts`. Usa el formato internacional sin espacios ni símbolos: `51927038094`.

No se calcula una tarifa de delivery: el pedido informa que el costo del reparto y el importe final deben confirmarse con el restaurante. El total mostrado corresponde a los productos seleccionados.

## Fotografías y modelos 3D

Las imágenes gastronómicas se sirven desde `public/images/`. Consulta las fuentes, autores y condiciones de reutilización en [ASSET_SOURCES.md](docs/ASSET_SOURCES.md); conserva las atribuciones que exija cada licencia. El material inicial ilustra platos de demostración y no acredita que sean fotografías de Estrella China.

No se incluyen modelos 3D. La fotografía ampliada y su perspectiva se presentan como fotografía, no como una visualización 3D o 4D.

Para incorporar un modelo real, coloca un archivo GLB/GLTF autorizado en `public/models/` y asigna su ruta a `modelUrl` en el plato correspondiente. El visor carga [`model-viewer`](https://modelviewer.dev/) bajo demanda, al abrir un plato que tenga modelo; no carga modelos de toda la carta al iniciar. Confirma la licencia del modelo y comprueba su tamaño y rendimiento en móvil. Un GLB autocontenido simplifica la distribución frente a un GLTF con texturas externas.

## Estructura

```text
src/
  components/       Interfaz, carta, detalle, carrito y checkout
  data/menu.ts      Catálogo editable
  hooks/useCart.tsx Estado global del carrito
  lib/              Persistencia, importes y mensaje de WhatsApp
  types/            Contratos de platos y pedidos
public/images/      Fotografías y recursos de marca
tests/              Pruebas de lógica comercial
docs/               Fuentes de imágenes y documentación operativa
```

## Persistencia y privacidad

Solo se guarda el carrito en `localStorage`, bajo la clave `estrella-china-cart-v1`: identificadores de platos y cantidades. Al recuperar la selección se usan los precios actuales del catálogo, se descartan productos desconocidos y se limita cada cantidad a 99. El carrito sigue funcionando durante la sesión si el navegador bloquea el almacenamiento.

Los campos del cliente permanecen en memoria mientras la aplicación está abierta; no se guardan en `localStorage` ni se envían a un backend de esta aplicación. Al confirmar se incorporan al enlace de WhatsApp, servicio que recibe el borrador. El carrito no se vacía al abrir WhatsApp, porque abrir el enlace no demuestra que el pedido haya sido enviado.

Más detalles en [COMMERCE.md](docs/COMMERCE.md).
