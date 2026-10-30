---
name: Estrella China
description: Carta cálida y editorial, con fotografía protagonista y una identidad continua.
colors:
  cream: "#fff7ec"
  surface: "#fffcf6"
  ink: "#252b4b"
  red: "#a50915"
  red-deep: "#830911"
  gold: "#c7a45b"
  muted: "#6b645c"
  line: "#e4daca"
  glass: "rgba(255, 250, 242, .88)"
typography:
  display:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "clamp(58px, 5.8vw, 80px)"
    fontWeight: 500
    lineHeight: 1.13
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "47px"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.04em"
  dish-title:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "22px"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "-0.025em"
  body:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "13px"
    fontWeight: 500
rounded:
  button: "10px"
  control: "8px"
  photo: "14px"
  compact-photo: "12px"
  dialog: "24px"
  mode-selector: "14px"
spacing:
  compact: "8px"
  control: "14px"
  column-gap: "28px"
  row-gap: "42px"
  desktop-gutter: "40px"
  mobile-gutter: "20px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.button}"
    padding: "13px 22px"
    height: "50px"
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
  button-secondary:
    backgroundColor: "#f0e7da"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "13px 22px"
    height: "50px"
  button-add:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    rounded: "{rounded.control}"
    padding: "8px 14px"
    height: "44px"
  category-selected:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    rounded: "{rounded.control}"
    padding: "10px 15px"
    height: "44px"
  search-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button}"
    padding: "0 14px"
    height: "48px"
    width: "315px"
  navigation:
    backgroundColor: "rgba(255, 247, 236, .94)"
    textColor: "{colors.ink}"
    padding: "0 40px"
    height: "100px"
  dish-card:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.dish-title}"
    padding: "0"
  mode-selector:
    backgroundColor: "rgba(165, 9, 21, 0.05)"
    textColor: "{colors.ink}"
    rounded: "{rounded.mode-selector}"
    padding: "5px"
  dish-dialog:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
---

# Design System: Estrella China

## Overview

**Creative North Star: "Una mesa, una misma voz"**

El logotipo oficial une rojo, arcos azules, estrellas doradas y crema. La interfaz recoge esa identidad sobre un fondo cálido continuo: fotografía abundante, titulares serif contenidos y controles claros. La jerarquía procede del tamaño, el espacio y el orden de lectura.

La fuente visual es una única hoja, src/styles.css. Su bloque final fija la paleta y los componentes de página; la base anterior conserva los estilos de detalle y pedido que ese bloque no sustituye. El catálogo permanece abierto sobre el lienzo crema, sin cajas azules por plato ni una portada azul independiente. El vidrio se concentra en navegación y capas de diálogo.

**Key Characteristics:**

- Logotipo oficial completo y fondo crema compartido por portada y carta.
- Rojo para acciones e importes; tinta azul para lectura; dorado limitado a un acento de borde.
- Bodoni Moda en titulares y DM Sans en nombres del catálogo y tareas.
- Tres composiciones fotográficas unidas por márgenes, bordes y tratamiento de texto.
- Navegación translúcida; superficies cálidas sólidas en detalle y pedido.

## Colors

El crema aporta continuidad; el rojo guía la acción y la tinta azul sostiene la lectura.

- **Primary:** rojo para acción principal, categoría seleccionada, importes y enlaces de exploración; rojo profundo en hover de la acción principal.
- **Secondary:** dorado discreto en el borde interactivo de la nota del plato de portada. Los arcos y estrellas mantienen sus colores dentro del logotipo original.
- **Neutral:** crema de página, superficie clara en búsqueda y diálogos, tinta azul en títulos y controles, texto secundario cálido y líneas suaves. El pie utiliza una variación cálida opaca (#F5EBDD).

Las variables blue y royal son alias de la tinta azul; no forman una paleta adicional. El vidrio cálido combina la superficie translúcida con un reflejo interior y una sombra discreta. Cabecera y navegación de categorías usan sus propias opacidades para mantener legible el contenido fijo.

## Typography

**Display Font:** Bodoni Moda, con Georgia y serif como respaldo. **Body Font:** DM Sans, con sans-serif como respaldo. Se sirven localmente mediante Fontsource: Bodoni 500 normal y cursiva; DM Sans 400, 500 y 600.

Los titulares recogen el carácter serif del logotipo. Los nombres del catálogo usan DM Sans junto a descripción, precio y acción. La cursiva y el rojo señalan una frase dentro del titular.

La portada utiliza la escala fluida del frontmatter. Sus ajustes explícitos son 65px a 1100px, 50px a 800px y clamp(46px, 12.6vw, 68px) a 600px. La carta reduce su titular de 47px a 38px y después a 36px. Los nombres varían entre 22px, 20px y 18px; las filas compactas llegan a 16px en anchos menores. El detalle conserva un título Bodoni de 39px en escritorio. Importes y cantidades usan cifras tabulares.

## Layout

Cabecera, portada y carta comparten un máximo de 1280px y márgenes interiores de 40px. Los márgenes pasan por 28px y 24px hasta llegar a 20px en teléfono. La historia usa un máximo de 1200px.

La portada tiene dos columnas: texto y acción a la izquierda; plato aislado y ficha breve a la derecha. A 600px se apila, con imagen después de los controles. La imagen conserva object-fit: contain; la fotografía de respaldo admite recorte.

La carta tiene doce columnas y separaciones de 42px por 28px. Los dos primeros resultados ocupan seis columnas cada uno; los tres siguientes, cuatro; el resto utiliza filas de seis columnas con foto lateral. Con tres resultados o menos, todos usan composición estándar. Las fotos destacadas tienen 310px de alto; las estándar, 226px; las compactas, 150px. A 800px los productos grandes pasan a dos columnas; a 600px forman una columna, con las filas compactas todavía laterales.

Cabecera y categorías permanecen fijas durante el desplazamiento. Las categorías permiten scroll horizontal. El pedido es lateral en escritorio y ocupa 100dvh a 700px; su pie contempla el área segura. Las adaptaciones de página están en 1100, 800 y 600px; detalle y pedido conservan ajustes en 900, 700 y 370px. La portada se amplía a partir de 1440px.

## Elevation & Depth

El catálogo permanece plano. La profundidad se limita al plato aislado, navegación y diálogos. La nota de portada, búsqueda y control sobre foto usan superficies cálidas planas. Cabecera y categorías conservan desenfoque para separar el contenido fijo del desplazamiento.

La sombra ambiental es `0 12px 30px -22px rgba(70, 43, 23, .24)`. El detalle conserva `0 32px 100px -42px #080f32`; el fondo de los diálogos oscurece y desenfoca la página con 9px de blur. Detalle y pedido tienen relleno crema opaco: el desenfoque no implica transparencia en esos paneles.

Los diálogos nativos mantienen foco, contenido y bloqueo del scroll hasta terminar el cierre. Web Animations API utiliza 240ms de entrada y 180ms de salida; movimiento reducido usa un fundido de 120ms. La pieza elegida de modalidad se desplaza durante 240ms. Las curvas se registran en el sidecar.

## Shapes

Botones principales y búsqueda comparten radios de 10px; categorías y adición usan 8px. Las fotografías tienen 14px, reducidos a 12px en filas compactas. Los diálogos usan 24px y el selector de modalidad 14px. Los controles icónicos son circulares. El logotipo conserva proporción intacta.

## Components

- **Navegación:** cabecera continua y translúcida, logo completo, enlaces sencillos y pedido con borde. En teléfono, menú desplegable y acceso al carrito.
- **Botones:** principal roja con texto blanco; secundaria cálida; adición con borde rojo suave y fondo transparente. Hover de adición y estado agregado usan rojo sólido. Foco visible de 2px en tinta azul; búsqueda con foco rojo.
- **Catálogo:** artículos abiertos, foto recortada con radio, metadatos discretos, nombre DM Sans, descripción cálida e importe rojo. La imagen se amplía a 1.035 solo con puntero preciso. El enlace 360° aparece únicamente si los datos incluyen un modelo o una secuencia real.
- **Campos:** búsqueda sólida y borde cálido. Checkout conserva etiquetas y errores próximos. Entradas táctiles de 16px evitan zoom involuntario.
- **Pedido:** panel nativo crema con cantidades, resumen, dos pasos y modalidad dinámica. Una sola pieza clara se mueve dentro del selector.
- **Visor:** fotografía, Sketchfab, GLB/GLTF o secuencia del mismo plato con etiquetas distintas. Los recursos pesados requieren activación explícita; una foto común no se presenta como 360°.

## Do's and Don'ts

### Do:

- **Do** conservar el logotipo oficial completo y el fondo crema como base de la página.
- **Do** mantener fotografías protagonistas, texto en tinta azul y acciones rojas en todas las secciones.
- **Do** usar DM Sans en nombres del catálogo y Bodoni Moda en titulares.
- **Do** identificar Arroz al wok como modelo 3D de referencia ajeno al restaurante.
- **Do** conservar foco visible, alternativas de movimiento reducido y superficies legibles sin transparencia.

### Don't:

- **Don't** recuperar grandes bloques azules ni cajas azules por plato.
- **Don't** convertir los artículos del catálogo en paneles glass.
- **Don't** presentar una fotografía única como exploración 360°.
- **Don't** afirmar que abrir WhatsApp equivale a enviar o registrar un pedido.
- **Don't** presentar la adaptación asistida por IA de portada como fotografía documental del restaurante.
