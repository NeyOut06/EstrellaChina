---
name: Estrella China
description: Carta gastronómica fotográfica con vidrio cálido, rojo cantón y controles claros.
colors:
  primary: "#b72327"
  primary-deep: "#8c181f"
  gold: "#b48b42"
  flavor-text: "#876136"
  paper: "#fbf8f2"
  ink: "#302b27"
  muted: "#746b61"
  line: "#e5ded4"
  glass: "rgba(255, 253, 248, 0.76)"
  surface: "#fffcf6"
  white: "#ffffff"
  secondary-button: "#f0e8de"
  secondary-button-hover: "#e8ddd0"
  add-button: "#f0e5d8"
  field-border: "#dcd1c2"
typography:
  display:
    fontFamily: '"Bricolage Grotesque", sans-serif'
    fontSize: "clamp(76px, 7.7vw, 96px)"
    fontWeight: 600
    lineHeight: 0.99
    letterSpacing: "-0.035em"
  headline:
    fontFamily: '"Bricolage Grotesque", sans-serif'
    fontSize: "47px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-1.8px"
  title:
    fontFamily: '"Bricolage Grotesque", sans-serif'
    fontSize: "23px"
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: "-0.6px"
  body:
    fontFamily: '"DM Sans", sans-serif'
    fontSize: "12px"
    fontWeight: 400
    lineHeight: 1.65
  body-detail:
    fontFamily: '"DM Sans", sans-serif'
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: '"DM Sans", sans-serif'
    fontSize: "12px"
    fontWeight: 500
  button:
    fontFamily: '"DM Sans", sans-serif'
    fontSize: "14px"
    fontWeight: 600
rounded:
  small: "7px"
  field: "10px"
  control: "12px"
  toolbar: "15px"
  photograph: "16px"
  navigation: "20px"
  dialog: "22px"
  hero: "24px"
spacing:
  micro: "5px"
  compact: "8px"
  control: "12px"
  item: "14px"
  inset: "18px"
  action: "24px"
  panel: "27px"
  desktop-gutter: "48px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "13px 24px"
  button-primary-hover:
    backgroundColor: "{colors.primary-deep}"
  button-secondary:
    backgroundColor: "{colors.secondary-button}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "13px 24px"
  button-secondary-hover:
    backgroundColor: "{colors.secondary-button-hover}"
  button-add:
    backgroundColor: "{colors.add-button}"
    textColor: "{colors.ink}"
    rounded: "9px"
    padding: "9px 13px"
  button-add-hover:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
  button-add-mobile:
    backgroundColor: "{colors.add-button}"
    textColor: "{colors.ink}"
    rounded: "8px"
    padding: "7px 9px"
  category:
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.field}"
    padding: "12px 21px"
  category-selected:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.white}"
  field:
    backgroundColor: "rgba(255, 255, 255, 0.65)"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 13px"
  navigation:
    backgroundColor: "rgba(255, 253, 248, 0.82)"
    textColor: "{colors.ink}"
    rounded: "{rounded.navigation}"
    padding: "12px 24px 12px 17px"
    height: "86px"
  photograph:
    rounded: "{rounded.photograph}"
  dish-dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
---

# Design System: Estrella China

## Overview

**Creative North Star: "La carta detrás del cristal"**

Estrella China combina la calidez de su identidad crema, roja y dorada con vidrio moderno y fotografía gastronómica amplia. El vidrio pertenece a los controles que se superponen al contenido: navegación, categorías, leyendas fotográficas y pedido. La carta conserva una superficie abierta para que la comida sea fácil de reconocer y comparar.

La expresión es contemporánea, cercana y contenida. Bricolage Grotesque aporta una voz propia a titulares y nombres de platos; DM Sans organiza descripciones y acciones. Las sombras cálidas sitúan los controles y los diálogos sin convertir cada plato en una caja elevada. Esta descripción recoge el sistema implementado en `src/styles.css`, con las decisiones de marca confirmadas en `PRODUCT.md`.

**Key Characteristics:**

- Fotografías grandes como primer nivel de información.
- Rojo cantón para acciones y selección; dorado como detalle de identidad.
- Vidrio cálido en superficies superpuestas y contenido editorial sin contenedores repetidos.
- Esquinas suaves, tipografía sans y cantidades con cifras tabulares.
- Transiciones breves, foco visible y alternativas para reducir movimiento y transparencia.

## Colors

La paleta procede de la referencia de Estrella China: base crema, texto cálido y acciones rojas, acompañadas de un dorado contenido. Los valores normativos se encuentran en el frontmatter; las transparencias particulares de cada componente permanecen en sus variantes y ejemplos.

### Primary

- **Rojo cantón** (`primary`): botones principales, categoría seleccionada, estados activos, foco y palabras destacadas.
- **Rojo profundo** (`primary-deep`): respuesta de hover del botón principal y sombra de acciones.

### Secondary

- **Dorado de la estrella** (`gold`): detalles de identidad e iconos informativos puntuales. No sustituye el rojo en acciones principales.
- **Dorado de sabor** (`flavor-text`): metadatos de sabor con contraste reforzado sobre la carta crema.

### Neutral

- **Crema de carta** (`paper`): lienzo de toda la aplicación.
- **Tinta cálida** (`ink`): titulares, importes y contenido principal.
- **Texto secundario cálido** (`muted`): descripciones, instrucciones y notas.
- **Línea de papel** (`line`): separadores funcionales del pedido y de los importes.
- **Vidrio crema** (`glass`): base translúcida compartida por controles elevados.
- **Superficie de detalle** (`surface`): interior sólido del diálogo de plato.
- **Blanco de acción** (`white`): texto sobre rojo.
- **Crema de botón secundario**, su variante hover y **crema de agregar**: acciones de menor jerarquía.
- **Borde de campo** (`field-border`): contorno del formulario.

**The Marca Continua Rule.** Mantener el rojo para selección y acciones a lo largo de la carta, el detalle y el checkout. El vidrio conserva una temperatura crema coherente con la referencia.

## Typography

**Display Font:** Bricolage Grotesque, con fallback sans-serif.  
**Body Font:** DM Sans, con fallback sans-serif.

Ambas familias se sirven localmente mediante Fontsource. Los pesos implementados son 500, 600 y 700 para Bricolage Grotesque, y 400, 500 y 600 para DM Sans. La voz de títulos es compacta y expresiva; la de formularios e instrucciones es sobria.

### Hierarchy

- **Display:** titular principal fluido; el tamaño y tracking exactos quedan en `typography.display`. En anchos menores se aplican ajustes explícitos; en móvil el titular usa 82 px y 73 px para pantallas de hasta 370 px.
- **Headline:** encabezado de carta; en móvil pasa a 35 px. Los encabezados de historia y detalle tienen variantes de escala propias.
- **Title:** nombres de platos en semibold, con tracking compacto y altura de línea corta. El catálogo móvil usa 20 px, con 18 px en pantallas estrechas.
- **Body:** descripciones de carta compactas; el detalle usa `body-detail` para mayor interlínea.
- **Label:** categorías y controles breves. Los metadatos de plato usan 11 px en móvil. Los campos de formulario usan texto de 14 px en escritorio y 16 px en móvil.
- **Prices:** Bricolage Grotesque semibold; cantidades y resúmenes emplean cifras tabulares para evitar saltos de anchura.

**The Dos Voces Rule.** Reservar Bricolage Grotesque para identidad, titulares, nombres e importes destacados; usar DM Sans para lectura operativa y formularios.

## Layout

La página combina un lienzo máximo de 1440 px con áreas de contenido de hasta 1344 px. Los márgenes laterales principales son de 48 px en escritorio, 28 px en tamaños intermedios y 20 px en el contenido móvil. El cuerpo admite un ancho mínimo de 320 px.

El catálogo presenta tres columnas en escritorio y dos hasta 900 px, incluidas las pantallas móviles. Las fotografías se adaptan de una proporción 1.48 a 1.12 en móvil. El grid utiliza espacios horizontales de 28 px en escritorio y 16 px en móvil; las tarjetas respiran mediante separación, sin fondo o sombra propios.

La navegación es sticky, con separación del borde superior. La barra de categorías también permanece accesible y permite desplazamiento horizontal. Hasta 700 px, los enlaces de navegación se trasladan a un menú desplegable, el buscador ocupa todo el ancho y el pedido tiene acceso fijo inferior cuando hay productos.

El detalle de plato usa imagen y descripción en dos columnas, que se apilan en móvil. El panel del pedido tiene 480 px de ancho en escritorio y ocupa todo el ancho en móvil; cabecera y resumen permanecen separados del área interior desplazable. Se respetan `100dvh` y los safe areas inferiores.

La hoja no define una escala matemática global de espaciado: los tokens documentados recogen valores compartidos observados. No debe interpretarse esta extracción como una regla nueva de múltiplos uniformes.

## Elevation & Depth

El sistema combina separación tonal y vidrio elevado. La clase compartida de vidrio aplica desenfoque de 22 px, saturación de 135 %, un reflejo interior claro y una sombra cálida difusa. Los platos permanecen planos; los elementos flotantes y diálogos expresan su posición mediante profundidad.

### Shadow Vocabulary

- **Vidrio compartido:** reflejo interior más sombra ambiental, extraídos en el sidecar como `glass-highlight` y `glass-ambient`.
- **Acción principal:** sombra corta teñida de rojo para el botón principal.
- **Detalle de plato:** sombra amplia para separar la fotografía y su información del fondo oscurecido.
- **Panel de pedido:** sombra lateral coherente con su entrada desde el lado derecho.

La entrada del diálogo dura 350 ms y la del panel 400 ms, con la curva compartida `cubic-bezier(0.16, 1, 0.3, 1)`. El backdrop oscurece y desenfoca el resto de la página. Las imágenes responden con ampliación suave; la fotografía del detalle puede inclinarse y ampliarse sin presentarse como un modelo tridimensional.

**The Cristal Funcional Rule.** Aplicar vidrio a controles superpuestos; mantener el catálogo abierto y legible. Con reducción de transparencia o sin soporte de desenfoque, conservar las superficies crema sólidas implementadas.

Con movimiento reducido, las transiciones y animaciones quedan prácticamente inmediatas y se elimina la inclinación fotográfica. Los detalles completos de sombras, tiempos y breakpoints residen en `.impeccable/design.json`.

Las rampas tonales del sidecar son metadatos sintetizados para el panel de documentación; no añaden colores a la aplicación ni sustituyen los tokens extraídos del frontmatter.

## Shapes

Las superficies usan rectángulos suaves con radios ligados al tamaño y la función: controles compartidos de 12 px, campos y categorías de 10 px, fotografías de carta de 16 px, navegación de 20 px, diálogo de 22 px y fotografía principal de 24 px. La navegación móvil reduce su radio a 17 px y las fotos de carta a 12 px.

Los controles exclusivamente icónicos son circulares; los botones de texto conservan esquinas suaves. Los bordes finos se reservan para campos, cantidades y separadores que ayudan a comparar o completar el pedido. El panel de escritorio redondea solamente las esquinas del lado interior; el panel móvil llega a los bordes.

## Components

### Buttons

Acciones compactas, claras y táctiles. El botón principal usa rojo con texto blanco, semibold y un mínimo de 50 px en su variante compartida. El hover oscurece y eleva 2 px; al pulsar vuelve a su posición. El secundario usa crema y un hover tonal. Los botones de agregar son más pequeños, con fondo crema al reposo y rojo al hover o al añadir.

En móvil, la acción de agregar conserva un área de al menos 44 px de alto y una etiqueta de 11 px; la descripción del plato usa 12 px para mantener su legibilidad.

El foco común es un contorno rojo de 2 px, con offset de 5 px. Los botones deshabilitados reducen su opacidad a 0.45 y muestran cursor de indisponibilidad. Los controles de cantidades son compactos, agrupados dentro de un contorno suave, con cifras tabulares.

### Chips

Las categorías funcionan como selección única dentro de una barra glass: texto sobre superficie clara al reposo, leve tinte rojo al hover y rojo sólido con blanco al seleccionar. Tienen scroll horizontal sin scrollbar visible. Los sabores y el picante aparecen como metadatos textuales discretos; no se añade un sistema nuevo de badges de colores.

### Cards / Containers

La unidad de plato no es una caja elevada: fotografía recortada, metadatos, nombre, descripción y franja inferior con precio y acción. Una línea separa el precio de la descripción. El diálogo sí usa fondo crema sólido, recorte de esquinas y sombra. La leyenda sobre la fotografía y la barra del visor emplean vidrio.

### Inputs / Fields

Campos claros de fondo blanco translúcido, borde cálido y esquinas suaves. El buscador tiene un contorno interior que cambia a rojo al recibir foco. Los campos del checkout mantienen etiquetas visibles; errores combinan borde rojo, fondo de error tenue y texto explicativo. Los campos de móvil usan 16 px para evitar el zoom de entrada del navegador.

### Navigation

Navegación flotante glass con logo y marca a la izquierda, enlaces compactos y acceso al pedido a la derecha. El enlace activo y el hover usan rojo. El contador de carrito es rojo con texto blanco; en móvil se conserva el icono y contador, y los enlaces se abren en una superficie crema desplegable.

### Pedido y vista gastronómica

El panel del pedido combina encabezado fijo, productos o formulario desplazables y resumen con acción al pie. La selección delivery/recojo utiliza dos opciones dentro de un contenedor tonal; la opción elegida se ilumina y usa texto rojo. El detalle de plato permite ampliar la fotografía y explorar ingredientes sin ocultar la acción de agregar. La barra del visor identifica la imagen como fotografía interactiva; solo un modelo real habilita su rótulo de modelo 3D.

## Do's and Don'ts

### Do:

- **Do** conservar el rojo, crema y dorado de Estrella China en todas las superficies.
- **Do** reservar el vidrio para navegación, filtros, leyendas y paneles superpuestos.
- **Do** mantener fotografía amplia, nombres claros y precios alineados con cifras tabulares.
- **Do** conservar foco visible y las alternativas de movimiento y transparencia reducidos.
- **Do** mantener etiquetas visibles, errores por campo y texto de entrada móvil de 16 px.

### Don't:

- **Don't** convertir cada plato en una tarjeta glass elevada o añadir contenedores repetidos.
- **Don't** introducir acentos que compitan con la identidad roja y dorada.
- **Don't** ocultar nombres, ingredientes o acciones debajo de decoración innecesaria.
- **Don't** llamar 3D o 4D a una fotografía ampliada o inclinada.
- **Don't** añadir animaciones constantes o dependencias de movimiento sin una función concreta.
