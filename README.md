# Estrella China · Carta digital móvil

Frontend con React, TypeScript y Vite. Catálogo pensado para celular con dos platos por fila, identidad crema, rojo y tinta azul, y pedidos configurables por WhatsApp.

## Ejecutar

Requiere Node.js 24 y npm. Desde la carpeta del proyecto:

~~~sh
npm install
npm run dev
~~~

Vite usa normalmente http://127.0.0.1:5173. Si ese puerto está ocupado, abre la dirección que imprime la terminal.

~~~sh
npm test          # 24 pruebas unitarias: opciones, pedidos y geometría
npm run build    # TypeScript y compilación de producción
npm run preview  # Servir la compilación local
~~~

La salida está en dist/. Para Vercel, usa el preset Vite, el comando npm run build y la salida dist. El enlace al Libro de Reclamaciones se configura antes de publicar. Consulta [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Catálogo y elecciones

229 productos transcritos de las fotografías del restaurante:

- **Menú personal:** 52 platos. Incluyen sopa wantán o wantán frito sin costo adicional. Los platos que corresponden permiten arroz blanco o porción de chaufa; los tallarines, chaufas, aeropuertos y combinaciones con base propia no añaden otro arroz.
- **A la carta:** 167 productos. Las porciones personal/familiar y otras cantidades tienen su propio precio. Los tallarines de su sección admiten preparación crocante y extras con recargo, solo al elegirlos.
- **Combos familiares:** 10 opciones para 3 a 10 personas. Conservan inclusiones fijas y selectores donde la foto dice «o». La condición de precio con Tarjeta Dcto. Estrella China permanece visible.

Búsqueda por sección, categorías, cuatro órdenes y tandas de 24 productos. Cuadrícula de dos columnas en teléfono, tres en tablet y cuatro en escritorio; navegación inferior móvil. Solo se muestran etiquetas Dulce o Picante cuando corresponden a la fuente.

Los productos configurables exigen completar las opciones obligatorias. El carrito diferencia, por ejemplo, un mismo pollo con sopa y arroz blanco de otro con wantán y chaufa. Entradas, acompañamientos, porciones y extras quedan en carrito, resumen y mensaje de WhatsApp. Los precios almacenados nunca se aceptan como autoridad: se recalculan desde el catálogo.

## Pedido y contacto

El delivery cuesta S/ 4.00 en Chorrillos, Barranco, Santiago de Surco y Miraflores. El recojo en local tiene costo de entrega cero. El resumen y la comanda de WhatsApp muestran la modalidad y el total. El cliente envía el mensaje en WhatsApp y confirma el envío al volver a la carta para vaciar su pedido.

El número provisional se edita en WHATSAPP_NUMBER, dentro de src/lib/whatsapp.ts. Formato internacional: 51927038094.

## Editar el catálogo

src/data/menu.ts reúne las secciones y los tres archivos de datos:

- src/data/personal.ts: menú personal, sus códigos y elecciones incluidas.
- src/data/alacarte.ts: carta, porciones y extras.
- src/data/family.ts: combos, personas, inclusiones, alternativas y condición de precio.

Cada grupo de elección contiene id, label, required y opciones con priceDelta. Un recargo cero es una elección incluida. Las notas de transcripción están en [PERSONAL.md](docs/catalog/PERSONAL.md), [CARTA.md](docs/catalog/CARTA.md) y [FAMILIARES.md](docs/catalog/FAMILIARES.md).

Los ingredientes vacíos no constituyen fichas de alérgenos: deben completarse con recetas confirmadas. La vigencia y disponibilidad se confirman con el restaurante. El usuario confirmó los cuatro pares desalineados de la página de arroz el 6 de noviembre de 2026.

## Identidad e imágenes

El sistema visual está consolidado en src/styles.css. DESIGN.md y .impeccable/design.json documentan los tokens y componentes actuales. Se conserva el logotipo oficial completo.

El catálogo integra 77 imágenes generadas por plato y tres referencias con licencia. Las 80 imágenes se identifican como referenciales y se muestran en 3:2. Las demás fichas conservan una identidad neutral de categoría. Consulta [Fotos por plato](docs/FOTOS_POR_PLATO.md) y los [créditos públicos](public/images/credits.html).

Esta entrega se centra en estructura y elecciones. No muestra el antiguo Arroz al wok de demostración ni activa el visor 360°. DishViewer3D.tsx y la documentación técnica [360.md](docs/360.md) se conservan para la futura carga de GLB/GLTF autorizados o secuencias auténticas del mismo plato; no forman parte del flujo actual.

## Estructura

~~~text
src/
  components/             Catálogo, tarjetas, configuración, pedido y checkout
  data/menu.ts            Secciones, categorías y catálogo reunido
  data/personal.ts        52 menús personales
  data/alacarte.ts        167 productos a la carta
  data/family.ts          10 combos familiares
  hooks/useCart.tsx       Estado global y persistencia de variantes
  hooks/useDialogMotion.ts  Ciclo de diálogos con entrada y salida
  lib/cart.ts             Validación de opciones, claves de variante e importes
  lib/whatsapp.ts         Validación y mensaje completo
  types/                  Contratos de catálogo, elecciones y pedido
  styles.css              Sistema visual y estilos de comercio
public/images/            Identidad, fotografías referenciales y créditos
tests/                    Opciones, comercio y geometría conservada
docs/catalog/             Fuentes y decisiones de transcripción
~~~

## Persistencia y privacidad

Solo se guarda el carrito en localStorage, con la clave estrella-china-cart-v1: identificadores, cantidades y elecciones. Al restaurarlo se descartan productos u opciones desconocidos y configuraciones obligatorias incompletas; las cantidades se limitan a 99. Si se bloquea el almacenamiento, el carrito funciona durante la sesión.

Los datos de contacto y las observaciones permanecen en memoria hasta compartirlos con WhatsApp. Una copia de la selección de productos en sessionStorage permite confirmar el envío tras recargar. Al confirmar se retiran los productos del pedido enviado. Consulta la [revisión antes de publicar](docs/CUMPLIMIENTO_PARA_PUBLICAR.md).

Las pruebas completas de interfaz se ejecutan con npm run test:e2e. En Windows utilizan Microsoft Edge instalado; en otros sistemas puede requerirse npx playwright install chromium. El estado de verificación de la entrega está en [QA.md](docs/QA.md). La emulación móvil no sustituye una comprobación en teléfono físico.
