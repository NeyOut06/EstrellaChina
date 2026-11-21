---
name: Estrella China
description: Carta móvil cálida, con dos columnas, selector de sede y elecciones claras.
colors:
  cream: "#fff7ec"
  surface: "#fffcf6"
  ink: "#252b4b"
  red: "#a50915"
  red-deep: "#830911"
  gold: "#c7a45b"
  muted: "#6b645c"
  line: "#e4daca"
  glass: "rgba(255,250,242,.94)"
  media: "#f1e7d9"
  category-selected: "#ede0ce"
  choice-selected: "#fcf0e6"
typography:
  display:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "42px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "24px"
    fontWeight: 600
    letterSpacing: "-0.025em"
  dish-title:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: "-0.015em"
  body:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "13px"
    fontWeight: 500
rounded:
  button: "10px"
  card: "14px"
  section: "24px"
  category: "8px"
  badge: "6px"
  choice: "10px"
  configurator: "18px"
  order-panel: "24px"
  circle: "50%"
spacing:
  compact: "8px"
  control: "14px"
  desktop-column: "20px"
  desktop-row: "24px"
  mobile-column: "12px"
  mobile-row: "16px"
  desktop-gutter: "28px"
  mobile-gutter: "18px"
  small-mobile-gutter: "14px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "12px 18px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
  button-secondary:
    backgroundColor: "#eee3d3"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "12px 18px"
    height: "48px"
  button-add:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.circle}"
    height: "44px"
    width: "44px"
  section-selected:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.section}"
    padding: "11px 20px"
    height: "46px"
  category-selected:
    backgroundColor: "{colors.category-selected}"
    textColor: "{colors.ink}"
    rounded: "{rounded.category}"
    padding: "10px 14px"
    height: "44px"
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 14px"
    height: "48px"
    width: "100%"
  navigation:
    backgroundColor: "rgba(255,247,236,.96)"
    textColor: "{colors.ink}"
    padding: "0 28px"
    height: "82px"
  dish-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    typography: "{typography.dish-title}"
  choice-selected:
    backgroundColor: "{colors.choice-selected}"
    textColor: "{colors.ink}"
    rounded: "{rounded.choice}"
    padding: "12px 13px"
    height: "52px"
  configurator:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.configurator}"
---

# Design System: Estrella China

## Overview

**Creative North Star: "Una mesa, una misma voz"**

El sistema conserva la identidad del logo sobre un lienzo crema continuo. La experiencia prioriza comparar productos y completar un pedido desde el celular: cabecera breve, introducción contenida, catálogo en dos columnas y elecciones legibles. La referencia móvil del usuario determina la densidad y las tarjetas, mientras los colores y la voz visual siguen perteneciendo a Estrella China.

La fuente visual es src/styles.css. La base de comercio conserva el pedido y sus diálogos; el bloque Mobile catalog define la página y sus adaptaciones. DM Sans sostiene las tareas. Bodoni Moda aporta carácter en la introducción y la historia del pie, sin ocupar el espacio necesario para los productos.

**Key Characteristics:**

- Crema del logo, tarjetas claras, tinta azul y acción roja.
- Dos productos por fila en teléfono, incluso a 320px.
- Menú personal, carta y combos como secciones independientes.
- Elecciones obligatorias con selección visible y precio explícito.
- Fotografías existentes cuando corresponden; símbolos neutrales de categoría donde faltan.
- Navegación inferior móvil y pie de configuración siempre accesible.

## Colors

El crema #FFF7EC mantiene la continuidad; las superficies #FFFCF6 separan las tarjetas y los diálogos mediante bordes cálidos #E4DACA.

- **Primary:** rojo #A50915 para agregar, selección de sección, opciones elegidas y estados de navegación. El hover de las acciones usa #830911.
- **Secondary:** dorado #C7A45B conserva su papel de marca, junto a las estrellas del logotipo. No convierte cada control en una llamada de atención.
- **Neutral:** tinta azul #252B4B en títulos, importes y lectura; texto secundario #6B645C. Los fondos de medios sin fotografía usan #F1E7D9 con símbolos de categoría en tonos tierra.
- **Selection:** categorías activas sobre #EDE0CE; opciones elegidas sobre #FCF0E6 y borde rojo.

Las variables blue y royal son alias de la tinta. El vidrio general utiliza rgba(255,250,242,.94); cabecera, categorías y barra inferior tienen opacidades propias para conservar la legibilidad al desplazarse.

## Typography

**Display Font:** Bodoni Moda, con Georgia y serif como respaldo. **Body Font:** DM Sans, con sans-serif como respaldo. Las fuentes se sirven localmente mediante Fontsource: Bodoni 500 normal y cursiva; DM Sans 400, 500 y 600.

La introducción utiliza Bodoni de 42px y baja a 30px hasta 700px. Los encabezados del catálogo usan DM Sans 600 de 24px, reducidos a 21px en teléfono. Los nombres de producto tienen 16px, 14px en móvil y 13px hasta 360px, con altura mínima para dos líneas y ajuste de palabras largas.

La configuración mantiene DM Sans 600 de 26px, reducidos a 23px en móvil. El cuerpo global es 14px/1.55; descripciones de configuración y ayudas varían entre 10px y 13px según su función. Los importes del catálogo son 18px, 16px en móvil y 14px en pantallas pequeñas, con cifras tabulares. Los campos táctiles llegan a 16px para evitar el zoom involuntario.

## Layout

Cabecera, introducción y catálogo tienen un máximo de 1160px, con márgenes interiores de 28px. En teléfono pasan a 18px; hasta 360px, a 14px. La introducción comparte línea con una firma breve de marca; esa firma se oculta en pantallas pequeñas.

La cuadrícula utiliza cuatro columnas, tres hasta 1000px y dos hasta 700px. Las separaciones son 24px por 20px en escritorio y 16px por 12px en móvil; hasta 360px, 14px por 10px. Todas las tarjetas conservan la misma estructura. El medio tiene proporción 3:2 y el botón de agregar mide 44px.

La cabecera permanece fija al desplazarse. Las categorías permiten desplazamiento horizontal y se fijan bajo ella: 82px en escritorio y 68px en móvil. Menú personal, A la carta y Combos familiares son controles de sección. Búsqueda, categorías y orden actúan dentro de la sección elegida. Se muestran 24 productos inicialmente y el control Ver más platos agrega otra tanda.

Hasta 700px aparece una barra inferior con Menú, Carta, Combos y Pedido; contempla el área segura. El pie de la página reserva espacio para esa barra. La configuración tiene ancho máximo de 640px, cuerpo desplazable y pie de acciones adherido al borde inferior. El pedido conserva su panel lateral en escritorio y ocupa la altura dinámica completa en móvil.

## Elevation & Depth

Las tarjetas se separan mediante superficie y borde, sin sombras repetidas. El vidrio discreto se reserva a navegación fija y avisos; los paneles de configuración y pedido tienen fondo cálido opaco.

La sombra ambiental es 0 12px 30px -22px rgba(70,43,23,.24). La configuración usa 0 20px 70px -28px rgba(37,43,75,.35). El pedido conserva su sombra de panel. El fondo nativo del diálogo oscurece la página y aplica 9px de desenfoque.

Los diálogos conservan foco, contenido y bloqueo de desplazamiento hasta terminar el cierre. Web Animations API mantiene entradas de 240ms y salidas de 180ms; movimiento reducido utiliza 120ms de opacidad. El selector de modalidad conserva su transición de 240ms. Las fotos disponibles amplían a 1.035 en 350ms solo con puntero preciso.

Movimiento reducido elimina desplazamientos prescindibles. Transparencia reducida y falta de soporte de backdrop-filter producen superficies opacas legibles.

## Shapes

Tarjetas con radio de 14px y medio recortado por el mismo contorno. Botones principales, búsqueda y opciones usan 10px; secciones, 24px; categorías, 8px; etiquetas, 6px. El configurador usa 18px, reducidos a 16px en teléfono. El pedido conserva 24px en escritorio. Agregar y controles icónicos son circulares, con área táctil de 44px.

Los bordes son cálidos. La selección de una opción añade rojo al borde y una superficie clara; mantiene el texto en tinta azul para lectura. El logo conserva proporción y colores originales.

## Components

- **Cabecera:** logo oficial completo, ubicación y acceso al pedido con contador. Altura de 82px, reducida a 68px en teléfono.
- **Secciones y categorías:** las tres secciones son pastillas con selección roja; las categorías son controles más discretos sobre crema. El estado activo se expone con aria-pressed.
- **Tarjetas:** medio 3:2, nombre DM Sans, pista de inclusiones o configuración, precio y botón circular rojo. Las fotografías referenciales tienen su etiqueta. Los símbolos neutrales se muestran en las fichas sin fotografía.
- **Búsqueda y orden:** campo de ancho completo y selector nativo. Búsqueda con foco rojo visible; los controles de entrada usan 16px en móvil.
- **Configuración:** opciones de selección única con etiqueta, obligatoriedad, inclusión gratuita o recargo. El botón de agregar exige completar los grupos obligatorios; cantidad y total permanecen en el pie y el cierre sigue accesible durante el desplazamiento.
- **Pedido:** líneas separadas por configuración, con sección, elecciones y recargos. Las mismas elecciones pasan al resumen y a WhatsApp. Delivery y recojo comparten el mismo vocabulario visual.
- **Navegación inferior:** cuatro accesos con icono y texto, estado activo y contador de pedido. Los textos y el estado no dependen solamente del color.
- **Fotografía y 360°:** las fotos por plato se presentan en 3:2 con fondo de madera oscura, iluminación cálida y vajilla blanca. El visor 360° queda reservado a las capturas autorizadas.

## Do's and Don'ts

### Do:

- **Do** mantener dos columnas de productos en teléfono, con nombres legibles y botones de 44px.
- **Do** conservar el crema del logo, la tinta azul y las acciones rojas.
- **Do** usar DM Sans en catálogo, configuración y pedido; Bodoni en la introducción y el pie.
- **Do** mostrar las elecciones incluidas y los recargos antes de agregar.
- **Do** mantener variantes distintas como líneas distintas del carrito.
- **Do** conservar etiquetas, foco visible, movimiento reducido y áreas seguras.

### Don't:

- **Don't** aplicar Dulce, Salado o Sin picante a todos los platos.
- **Don't** añadir al pedido opciones gratuitas de menú personal cuando se compra a la carta.
- **Don't** convertir alternativas con «o» en una inclusión simultánea.
- **Don't** inventar fotografías o presentar un símbolo como imagen real.
- **Don't** activar un visor 360° sin recursos auténticos en la fase fotográfica posterior.
- **Don't** afirmar que abrir WhatsApp equivale a enviar o registrar un pedido.
