# Estrella China · Carta digital

Frontend con React, TypeScript y Vite. Utiliza el logotipo oficial y una identidad continua en crema, rojo y azul. Combina portada gastronómica, catálogo editorial con tres composiciones, materiales glass estratégicos y pedidos por WhatsApp.

## Ejecutar

Requiere Node.js 24 y npm. Desde la carpeta del proyecto:

```sh
npm install
npm run dev
```

Vite usa normalmente http://127.0.0.1:5173. Si ese puerto está ocupado puede elegir 5174 u otro disponible: abre siempre la dirección que imprime la terminal.

```sh
npm test          # 13 pruebas: comercio y geometría del visor
npm run build    # TypeScript y compilación de producción
npm run preview  # Servir la compilación local
```

La salida está en `dist/`. No requiere backend, base de datos ni variables de entorno. Para Vercel, selecciona Vite, comando `npm run build` y directorio `dist`; consulta [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Funcionalidades

- 13 platos de demostración con búsqueda, categorías, ingredientes, sabores y picante.
- Catálogo con destacados amplios, productos estándar y filas compactas.
- Carrito persistente con cantidades, eliminación, subtotal y total de productos.
- Delivery con dirección y distrito; recojo sin campos de dirección.
- Validación por campo y al confirmar; resumen completo preparado para WhatsApp.
- Apertura y cierre de diálogos con foco nativo y alternativa de movimiento reducido.
- Modelo 3D real de referencia para Arroz al wok; las demás vistas son fotografías ampliables.

El cliente envía el borrador manualmente en WhatsApp. El frontend no confirma, registra ni envía pedidos automáticamente y no procesa pagos. El costo del reparto y el importe final se confirman con el restaurante.

## Editar catálogo y contacto

El catálogo está centralizado en `src/data/menu.ts`: nombres, categorías, precios, imágenes, ingredientes, sabores, picante y fuentes del visor. Los precios y recetas son demostrativos; sustitúyelos por la carta aprobada antes de un uso comercial. Los ingredientes de ejemplo no sustituyen una ficha de alérgenos confirmada.

El número provisional se edita en `WHATSAPP_NUMBER`, dentro de `src/lib/whatsapp.ts`. Formato internacional: `51927038094`.

El sistema visual está consolidado en `src/styles.css`: base crema del logo, acciones rojas, texto azul y fotografía protagonista. Los tokens se documentan en `DESIGN.md` y `.impeccable/design.json`. El logotipo completo se preserva sin reconstruirlo con texto.

## Fotografías y exploración 360°

Los recursos de marca y fotografía están en `public/images/`. Consulta [ASSET_SOURCES.md](docs/ASSET_SOURCES.md) y los [créditos públicos](public/images/credits.html) para conservar autores y licencias. Las fotos son referencias de platos, no fotografías propias de Estrella China. La imagen aislada de Kam lu wantán de la portada es una adaptación asistida por IA; no se utiliza como ángulo del visor 360°.

**Arroz al wok** usa el modelo real [Wok Tossed Fried Rice-poly, de samuelomo](https://sketchfab.com/3d-models/wok-tossed-fried-rice-poly-60be119b250446799174c410875f7e4f), bajo CC BY 4.0. Se presenta como referencia del plato de demostración y se carga mediante el visor oficial Sketchfab al pulsar abrir. Requiere Internet y WebGL; no hay un GLB descargado ni un escaneo del restaurante.

El visor admite tres fuentes alternativas:

- `sketchfabUid`: modelo público alojado, con `viewerAttribution`.
- `modelUrl`: GLB/GLTF autorizado, mediante model-viewer cargado bajo demanda.
- `frames360`: fotografías ordenadas de diferentes ángulos del mismo plato, cubriendo una vuelta real.

No se incluyen secuencias fotográficas 360° del restaurante ni se generan ángulos falsos con una sola foto. Sin fuente tridimensional o secuencia, la vista se identifica como fotografía. Consulta [360.md](docs/360.md) para atribución, controles, límites y contrato.

## Estructura

```text
src/
  components/          Interfaz, catálogo, visor, detalle, pedido y checkout
  data/menu.ts         13 platos y categorías editables
  hooks/useCart.tsx    Estado global y persistencia
  hooks/useDialogMotion.ts  Ciclo de diálogos con entrada y salida
  lib/                 Importes, persistencia, WhatsApp y geometría del visor
  types/               Contratos de catálogo y pedido
  styles.css           Sistema visual, composición y estilos de comercio
public/images/         Fotografías, identidad y créditos
tests/                 Comercio y geometría del visor
docs/                  Fuentes, despliegue y verificación
```

## Persistencia y privacidad

Solo se guarda el carrito en `localStorage`, con la clave `estrella-china-cart-v1`: identificadores y cantidades. Al restaurarlo se utilizan los precios actuales, se descartan productos desconocidos y se limita cada cantidad a 99. Si se bloquea el almacenamiento, el carrito funciona durante la sesión.

Los datos del cliente permanecen en memoria; no se guardan en `localStorage` ni se envían a un backend de esta aplicación. Al confirmar forman parte del enlace que abre WhatsApp. El carrito no se vacía al abrirlo, porque eso no demuestra que el mensaje se haya enviado.

Activar el visor 3D conecta con el proveedor externo Sketchfab; no se carga desde la portada. Más detalles en [COMMERCE.md](docs/COMMERCE.md), [ORDER_REDESIGN.md](docs/ORDER_REDESIGN.md) y [QA.md](docs/QA.md).


Pruebas completas de interfaz: `npm run test:e2e`. En Windows utilizan Microsoft Edge instalado; en otros sistemas ejecutar antes `npx playwright install chromium`. El visor externo requiere conexión a Internet.
