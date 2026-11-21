# Estrella China · Carta digital móvil

Frontend con React, TypeScript y Vite. Catálogo pensado para celular con dos platos por fila, identidad crema, rojo y tinta azul, y pedidos configurables por WhatsApp.

## Ejecutar

Requiere Node.js 24 y npm. Desde la carpeta del proyecto:

~~~sh
npm ci
npm run dev
~~~

Vite usa normalmente http://127.0.0.1:5173. Si ese puerto está ocupado, abre la dirección que imprime la terminal.

~~~sh
npm test          # Búsqueda, opciones, pedidos, rutas legales y geometría
npm run build    # TypeScript y compilación de producción
npm run preview  # Servir la compilación local
~~~

La salida está en `dist/`. Producción usa Cloudflare Pages, con `npm run build` y `dist` como directorio de salida. Para configurar los enlaces del Libro de Reclamaciones y revisar la política de seguridad, consulta [DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Catálogo y elecciones

229 productos transcritos de las fotografías del restaurante:

- **Menú personal:** 52 platos. Incluyen sopa wantán o wantán frito sin costo adicional. Los platos que corresponden permiten arroz blanco o porción de chaufa; los tallarines, chaufas, aeropuertos y combinaciones con base propia no añaden otro arroz.
- **A la carta:** 167 productos. Las porciones personal/familiar y otras cantidades tienen su propio precio. Los tallarines de su sección admiten preparación crocante y extras con recargo, solo al elegirlos.
- **Combos familiares:** 10 opciones para 3 a 10 personas. Conservan inclusiones fijas y selectores donde la foto dice «o». La condición de precio con Tarjeta Dcto. Estrella China permanece visible.

Búsqueda local por sección, con tolerancia a errores, alias y acceso a coincidencias en otras secciones. Las categorías se desplazan con flechas y gestos. El catálogo carga tandas de 24 productos y mantiene dos columnas en teléfono, tres en tablet y cuatro en escritorio. Las etiquetas Dulce, Salado y Picante se muestran cuando la fuente las respalda.

Los productos configurables exigen completar las opciones obligatorias. El carrito diferencia, por ejemplo, un mismo pollo con sopa y arroz blanco de otro con wantán y chaufa. Entradas, acompañamientos, porciones y extras quedan en carrito, resumen y mensaje de WhatsApp. Los precios almacenados nunca se aceptan como autoridad: se recalculan desde el catálogo.

## Pedido y contacto

El selector comparte la carta entre ambas sedes y conserva la elección en la pestaña. Chorrillos atiende Chorrillos, Barranco, Santiago de Surco y Miraflores, y recibe pedidos en `51927038094`. Surco atiende Santiago de Surco y recibe pedidos en `51933573121`. Ambas sedes cobran S/ 4.00 por delivery. El recojo no tiene cargo de entrega y en Surco se coordina por WhatsApp.

Edita `src/data/branches.ts` para cambiar contactos, cobertura, tarifa o información de recojo. Cambiar de sede conserva los platos y revalida los datos de entrega. La comanda incluye sede, modalidad y total. El cliente envía en WhatsApp y confirma al volver para retirar los productos de ese pedido. El celular debe tener nueve dígitos y empezar por 9.

## Editar el catálogo

src/data/menu.ts reúne las secciones y los tres archivos de datos:

- src/data/personal.ts: menú personal, sus códigos y elecciones incluidas.
- src/data/alacarte.ts: carta, porciones y extras.
- src/data/family.ts: combos, personas, inclusiones, alternativas y condición de precio.

Cada grupo de elección contiene id, label, required y opciones con priceDelta. Un recargo cero es una elección incluida. Las notas de transcripción están en [PERSONAL.md](docs/catalog/PERSONAL.md), [CARTA.md](docs/catalog/CARTA.md) y [FAMILIARES.md](docs/catalog/FAMILIARES.md).

Los ingredientes vacíos no constituyen fichas de alérgenos: deben completarse con recetas confirmadas. La vigencia y disponibilidad se confirman con el restaurante. El usuario confirmó los cuatro pares desalineados de la página de arroz el 6 de noviembre de 2026.

## Identidad e imágenes

El sistema visual está consolidado en src/styles.css. DESIGN.md y .impeccable/design.json documentan los tokens y componentes actuales. Se conserva el logotipo oficial completo.

Los 229 productos tienen imagen: 226 recreaciones por plato y tres referencias con licencia. El aviso de imágenes referenciales acompaña el catálogo y el detalle. Las preparaciones ambiguas son interpretaciones ilustrativas para la propuesta y se validarán con el restaurante. Consulta [Fotos por plato](docs/FOTOS_POR_PLATO.md) y los [créditos públicos](public/images/credits.html).

Esta entrega se centra en estructura y elecciones. No muestra el antiguo Arroz al wok de demostración ni activa el visor 360°. DishViewer3D.tsx y la documentación técnica [360.md](docs/360.md) se conservan para la futura carga de GLB/GLTF autorizados o secuencias auténticas del mismo plato; no forman parte del flujo actual.

## Estructura

~~~text
src/
  components/             Catálogo, tarjetas, configuración, pedido y checkout
  data/branches.ts        Contactos, cobertura y cargos por sede
  data/menu.ts            Secciones, categorías y catálogo reunido
  data/personal.ts        52 menús personales
  data/alacarte.ts        167 productos a la carta
  data/family.ts          10 combos familiares
  hooks/useCart.tsx       Estado global y persistencia de variantes
  hooks/useDialogMotion.ts  Ciclo de diálogos con entrada y salida
  lib/cart.ts             Validación de opciones, claves de variante e importes
  lib/catalogSearch.ts    Alias y búsqueda local por similitud
  lib/whatsapp.ts         Validación y mensaje completo por sede
  types/                  Contratos de catálogo, elecciones y pedido
  styles.css              Sistema visual y estilos de comercio
public/images/            Identidad, fotografías referenciales y créditos
tests/                    Opciones, comercio y geometría conservada
docs/catalog/             Fuentes y decisiones de transcripción
~~~

## Persistencia y privacidad

El carrito guarda identificadores, cantidades y elecciones en `localStorage` con la clave `estrella-china-cart-v1`. Al restaurarlo se descartan productos u opciones desconocidos y configuraciones obligatorias incompletas. Si se bloquea el almacenamiento, el carrito funciona en memoria.

Los datos de contacto y las observaciones permanecen en memoria hasta compartirlos con WhatsApp. `sessionStorage` conserva el identificador de sede y, después de abrir WhatsApp, una copia temporal del pedido sin datos personales. Las páginas legales abren sin elegir sede. Consulta la [revisión antes de publicar](docs/CUMPLIMIENTO_PARA_PUBLICAR.md).

Las pruebas completas de interfaz se ejecutan con npm run test:e2e. En Windows utilizan Microsoft Edge instalado; en otros sistemas puede requerirse npx playwright install chromium. El estado de verificación de la entrega está en [QA.md](docs/QA.md). La emulación móvil no sustituye una comprobación en teléfono físico.
