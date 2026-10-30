---
name: Estrella China
description: Carta editorial con identidad cantonesa y vidrio funcional inspirado en Apple.
colors:
  cream: "#fff7eb"
  surface: "#fffaf3"
  blue: "#17245b"
  blue-deep: "#111a40"
  royal: "#20118b"
  red: "#a50915"
  red-deep: "#830911"
  gold: "#e7ad06"
  ink: "#22284a"
  muted: "#62667b"
  line: "#dcd8d2"
  glass: "rgba(255, 250, 242, 0.7)"
typography:
  display:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "clamp(60px, 6.1vw, 88px)"
    fontWeight: 500
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "52px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-1.5px"
  dish-title:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "27px"
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: "-0.5px"
  body:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "\"DM Sans\", sans-serif"
    fontSize: "12px"
    fontWeight: 500
rounded:
  button: "10px"
  photo: "16px"
  navigation: "22px"
  hero: "26px"
  dialog: "24px"
  toolbar: "13px"
spacing:
  compact: "8px"
  control: "14px"
  card-gap: "28px"
  hero-inset: "36px"
  desktop-gutter: "40px"
components:
  button-primary:
    backgroundColor: "{colors.red}"
    textColor: "#ffffff"
    typography: "{typography.label}"
    rounded: "{rounded.button}"
    padding: "13px 24px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.red-deep}"
  button-add:
    backgroundColor: "rgba(23, 36, 91, 0.065)"
    textColor: "{colors.ink}"
    rounded: "9px"
    padding: "10px 15px"
    height: "44px"
  category-selected:
    backgroundColor: "{colors.blue}"
    textColor: "#ffffff"
    rounded: "10px"
    padding: "12px 18px"
    height: "44px"
  search-field:
    backgroundColor: "rgba(255, 255, 255, 0.3)"
    textColor: "{colors.ink}"
    rounded: "13px"
    height: "52px"
  navigation:
    backgroundColor: "rgba(255, 248, 236, 0.8)"
    rounded: "{rounded.navigation}"
    padding: "8px 24px 8px 20px"
    height: "96px"
  dish-card:
    textColor: "{colors.ink}"
    typography: "{typography.dish-title}"
    rounded: "{rounded.photo}"
  mode-selector:
    backgroundColor: "rgba(23, 36, 91, 0.07)"
    textColor: "{colors.ink}"
    rounded: "14px"
    padding: "5px"
  dish-dialog:
    backgroundColor: "rgba(255, 249, 238, 0.94)"
    textColor: "{colors.ink}"
    rounded: "{rounded.dialog}"
---

# Design System: Estrella China

## Overview

**Creative North Star: "La mesa cantonesa, detrás del cristal"**

La segunda iteración parte del logotipo oficial suministrado por el usuario: rojo, arcos azules, estrellas doradas y fondo crema. El azul profundo da presencia a la portada y al cierre; la carta mantiene una superficie crema abierta con fotografía y jerarquías editoriales.

El vidrio pertenece a navegación, información superpuesta y pedido. Es una aproximación web inspirada en Apple, no un componente oficial de Liquid Glass. La fuente normativa es src/redesign.css, importada después de src/styles.css; las reglas anteriores solo siguen vigentes donde no se sobrescriben.

**Key Characteristics:**

- Logotipo oficial completo y paleta de cuatro colores.
- Bodoni Moda dialoga con las letras serif del logo; DM Sans organiza las tareas.
- Catálogo con destacados amplios, productos estándar y filas compactas.
- Vidrio reservado a controles y capas de información.
- Modelos reales, secuencias 360° y fotografías mantienen etiquetas diferentes.

## Colors

El sistema usa los colores del logo, con tonos profundos derivados del azul y rojo para sostener contraste. El rojo es la acción comercial; el azul profundo estructura portada, selección y pie. El azul real conserva el carácter de los arcos en foco y exploración; el dorado acompaña estrellas y detalles. Crema, tinta azul, texto secundario frío y líneas discretas completan la lectura.

El vidrio usa crema translúcida sobre contenido claro y una variante tenue sobre azul. Hay alternativas opacas para transparencia reducida y navegadores sin desenfoque.

## Typography

**Display Font:** Bodoni Moda, con Georgia como respaldo. **Body Font:** DM Sans, con sans-serif como respaldo. Ambas se sirven localmente con Fontsource.

La serif es deliberada: recoge el carácter de ESTRELLA CHINA en el logotipo original. La cursiva enfatiza frases dentro de la misma familia. DM Sans organiza descripción, controles, formularios e importes.

La portada usa peso 500 y la escala fluida del frontmatter; en teléfono baja a 47px y a 41px en los más estrechos. La carta usa un titular de 52px, reducido a 38px en teléfono. Los nombres destacados son de 34px; los estándar, 27px. Las descripciones usan 13px e interlineado amplio; algunas filas compactas, 12px. Metadatos móviles: al menos 11px. Importes y cantidades usan cifras tabulares.

## Layout

Portada y navegación tienen un límite de 1360px; carta e historia, 1280px. El plato aislado se centra sobre el campo azul, con información y controles distribuidos a su alrededor.

La carta usa doce columnas en escritorio: destacados de siete y cinco columnas, platos estándar de cuatro y filas compactas de seis. En teléfono los destacados ocupan todo el ancho y el resto tiene foto lateral y texto. La barra de categorías permite desplazamiento horizontal. Las adaptaciones observadas se sitúan en 1430, 1150, 900, 700 y 370px.

El pedido utiliza un panel con margen en escritorio y ocupa 100dvh en teléfono. Su pie considera el área segura y el contenido contiene el scroll.

## Elevation & Depth

El vidrio general usa desenfoque de 26px, saturación moderada, reflejo interior superior y contorno fino. Las sombras se tiñen de azul y caen hacia abajo. Pedido y detalle usan desenfoque de 36px y 30px respectivamente. Las fotos de catálogo permanecen planas: no se añade elevación a cada artículo.

Los diálogos nativos conservan foco, contenido y fondo durante su salida. Web Animations API anima transformación y opacidad: entrada de 240ms, salida de 180ms; movimiento reducido ofrece un fundido de 120ms. El selector de modalidad mueve una sola pieza de vidrio durante 240ms. Las curvas y sombras exactas se registran en el sidecar.

## Shapes

Botones con esquinas contenidas, fotografías con suavidad media y contenedores grandes de mayor radio. Los círculos corresponden a controles icónicos y estados numerados. El logo conserva proporción: no se reconstruye con texto o estrellas de CSS.

## Components

- **Navegación:** logo oficial completo, enlaces de contenido y acceso permanente al pedido sobre vidrio crema. Menú compacto en teléfono.
- **Botones:** acción roja, categoría seleccionada azul y acción crema sobre la portada azul. Feedback breve al presionar; hover de movimiento solo para puntero preciso.
- **Catálogo:** tres composiciones con el mismo contrato comercial: carga diferida, sabores, picante, nombre, descripción, precio y adición contextual.
- **Campos:** relleno claro, borde discreto, foco azul real y errores próximos al campo. Entradas de 16px para punteros táctiles evitan zoom involuntario.
- **Pedido:** panel glass nativo con cantidades, resumen, dos pasos reales y modalidad dinámica. El contenido se retira tras terminar el cierre.
- **Visor:** Sketchfab, GLB/GLTF o secuencia del mismo plato. Los recursos pesados comienzan con activación explícita; las fotos comunes nunca muestran etiqueta 360°.

## Do's and Don'ts

### Do:

- **Do** mantener el logotipo oficial, incluidos sus arcos azules y estrellas doradas.
- **Do** usar azul para estructura y selección, y rojo para acciones de pedido.
- **Do** identificar Arroz al wok como modelo 3D de referencia ajeno al restaurante.
- **Do** conservar foco visible, carga y alternativas de movimiento y transparencia.

### Don't:

- **Don't** presentar una fotografía única como exploración 360°.
- **Don't** convertir toda la carta en paneles glass o tarjetas idénticas.
- **Don't** afirmar que abrir WhatsApp equivale a enviar o registrar un pedido.
- **Don't** presentar la adaptación asistida por IA de portada como fotografía documental del restaurante.
