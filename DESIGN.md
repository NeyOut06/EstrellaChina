---
name: Estrella China
description: Carta editorial con identidad cantonesa y vidrio funcional inspirado en Apple.
colors:
  cream: "#fff7ec"
  surface: "#fffaf3"
  blue: "#17245b"
  blue-deep: "#111a40"
  royal: "#20118b"
  red: "#a50915"
  red-deep: "#830911"
  gold: "#e7ad06"
  ink: "#22284a"
  muted: "#6b5d50"
  line: "#dcd8d2"
  glass: "rgba(255, 250, 242, 0.7)"
typography:
  display:
    fontFamily: "\"Bodoni Moda\", Georgia, serif"
    fontSize: "clamp(56px, 5.5vw, 78px)"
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
    backgroundColor: "{colors.cream}"
    textColor: "{colors.blue}"
    rounded: "9px"
    padding: "10px 15px"
    height: "44px"
  category-selected:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
    rounded: "10px"
    padding: "12px 18px"
    height: "44px"
  search-field:
    backgroundColor: "rgba(255, 247, 236, 0.84)"
    textColor: "{colors.ink}"
    rounded: "13px"
    height: "52px"
  navigation:
    backgroundColor: "rgba(255, 247, 236, 0.84)"
    rounded: "{rounded.navigation}"
    padding: "8px 24px 8px 20px"
    height: "96px"
  dish-card:
    backgroundColor: "{colors.blue-deep}"
    textColor: "{colors.cream}"
    typography: "{typography.dish-title}"
    rounded: "{rounded.photo}"
  mode-selector:
    backgroundColor: "rgba(165, 9, 21, 0.05)"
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

La segunda iteración parte del logotipo oficial suministrado por el usuario: rojo, arcos azules, estrellas doradas y fondo crema. El azul profundo #111A40 aparece en portada con luz radial azul suave y en cada tarjeta de los 13 platos del catálogo, detrás de su fotografía original y su información. Nombres y precios crema, descripciones claras y acentos dorados acompañan cada plato. El fondo general, el entorno de la carta y el pie conservan el color muestreado del logo original: RGB(255, 247, 236), #FFF7EC. La portada usa titular crema con cursiva dorada, información glass azulada y acción crema con texto azul. El rojo identifica titulares de la carta, acción del pedido y categoría activa; azul real y dorado acompañan los acentos. Los platos conservan su mayor escala.

El vidrio pertenece a navegación, información superpuesta y pedido. Es una aproximación web inspirada en Apple, no un componente oficial de Liquid Glass. La fuente normativa es src/redesign.css, importada después de src/styles.css; las reglas anteriores solo siguen vigentes donde no se sobrescriben.

**Key Characteristics:**

- Logotipo oficial completo, portada azul profundo y fondo general, entorno de la carta y pie crema #FFF7EC con acentos rojos, azules y dorados.
- Bodoni Moda dialoga con las letras serif del logo; DM Sans organiza las tareas.
- Catálogo con destacados amplios, productos estándar y filas compactas; cada tarjeta de los 13 platos usa azul profundo #111A40 detrás de su fotografía original y su información, con texto claro y acentos dorados.
- Vidrio reservado a controles y capas de información.
- Modelos reales, secuencias 360° y fotografías mantienen etiquetas diferentes.

## Colors

El sistema usa el crema exacto del logo, #FFF7EC, en el fondo general, el entorno de la carta y el pie. La portada recupera el azul profundo #111A40 con luz radial azul suave, texto crema y cursiva dorada; su acción de acceso a la carta es crema con texto azul. El rojo identifica la acción del pedido, los titulares de la carta y la categoría activa. El azul real conserva el carácter de los arcos en foco y detalles de exploración; el dorado acompaña estrellas y acentos. La tinta azul mantiene contraste para la lectura operativa sobre crema, con texto secundario cálido #6B5D50 y líneas discretas.

El vidrio usa crema translúcida sobre contenido claro; navegación, categorías y búsqueda comparten rgba(255, 247, 236, 0.84). La información superpuesta en portada usa glass azulado con texto crema. Hay alternativas opacas para transparencia reducida y navegadores sin desenfoque.

## Typography

**Display Font:** Bodoni Moda, con Georgia como respaldo. **Body Font:** DM Sans, con sans-serif como respaldo. Ambas se sirven localmente con Fontsource.

La serif es deliberada: recoge el carácter de ESTRELLA CHINA en el logotipo original. La cursiva enfatiza frases dentro de la misma familia. DM Sans organiza descripción, controles, formularios e importes.

La portada usa peso 500 y la escala fluida del frontmatter; a 900px usa 62px y en teléfono baja a 44px y a 39px en los más estrechos. La carta usa un titular de 52px, reducido a 38px en teléfono. Los nombres destacados son de 34px; los estándar, 27px. Las descripciones usan 13px e interlineado amplio; algunas filas compactas, 12px. Metadatos móviles: al menos 11px. Importes y cantidades usan cifras tabulares.

## Layout

Portada y navegación tienen un límite de 1360px; carta e historia, 1280px. El plato aislado se centra a mayor escala sobre la portada azul, con información y controles distribuidos a su alrededor. En escritorio su caja mide 720 × 555px; las imágenes destacadas alcanzan 405px de alto y las compactas, 200px, con adaptación a cada ancho.

La carta usa doce columnas en escritorio: destacados de siete y cinco columnas, platos estándar de cuatro y filas compactas de seis. En teléfono los destacados ocupan todo el ancho y el resto tiene foto lateral y texto. La barra de categorías permite desplazamiento horizontal. Las adaptaciones observadas se sitúan en 1430, 1150, 900, 700 y 370px.

El pedido utiliza un panel con margen en escritorio y ocupa 100dvh en teléfono. Su pie considera el área segura y el contenido contiene el scroll.

## Elevation & Depth

El vidrio general usa desenfoque de 26px, saturación moderada, reflejo interior superior y contorno fino. La sombra ambiental de controles es cálida: 0 16px 46px -28px rgba(101, 63, 25, 0.24). El plato de portada y las fotografías reciben sombras cálidas contenidas, sin elevar todo el artículo. Pedido y detalle conservan mayor profundidad y usan desenfoque de 36px y 30px respectivamente.

Los diálogos nativos conservan foco, contenido y fondo durante su salida. Web Animations API anima transformación y opacidad: entrada de 240ms, salida de 180ms; movimiento reducido ofrece un fundido de 120ms. El selector de modalidad mueve una sola pieza de vidrio durante 240ms. Las curvas y sombras exactas se registran en el sidecar.

## Shapes

Botones con esquinas contenidas, fotografías con suavidad media y contenedores grandes de mayor radio. Los círculos corresponden a controles icónicos y estados numerados. El logo conserva proporción: no se reconstruye con texto o estrellas de CSS.

## Components

- **Navegación:** logo oficial completo, enlaces de contenido y acceso permanente al pedido sobre vidrio crema. Menú compacto en teléfono.
- **Botones:** acción de portada y adición contextual crema con texto azul; acción del pedido y categoría seleccionada rojas sobre crema. La adición usa hover dorado. Feedback breve al presionar; hover de movimiento solo para puntero preciso.
- **Catálogo:** tres composiciones con tarjetas azul profundo detrás de cada fotografía original y su información. Nombres y precios crema, descripciones #D4D5DF, sabores y enlace 360° dorados, y foco dorado. Conserva carga diferida, picante, descripción, precio y adición contextual.
- **Campos:** relleno claro, borde discreto, foco azul real y errores próximos al campo. Entradas de 16px para punteros táctiles evitan zoom involuntario.
- **Pedido:** panel glass nativo con cantidades, resumen, dos pasos reales y modalidad dinámica. El contenido se retira tras terminar el cierre.
- **Visor:** Sketchfab, GLB/GLTF o secuencia del mismo plato. Los recursos pesados comienzan con activación explícita; las fotos comunes nunca muestran etiqueta 360°.

## Do's and Don'ts

### Do:

- **Do** mantener el logotipo oficial, incluidos sus arcos azules y estrellas doradas.
- **Do** mantener #FFF7EC en el fondo general, entorno de la carta y pie, y azul profundo #111A40 en portada con texto crema y cursiva dorada; conservar rojo en titulares de la carta, acción del pedido y categoría activa.
- **Do** identificar Arroz al wok como modelo 3D de referencia ajeno al restaurante.
- **Do** conservar foco visible, carga y alternativas de movimiento y transparencia.

### Don't:

- **Don't** presentar una fotografía única como exploración 360°.
- **Don't** convertir toda la carta en paneles glass o tarjetas idénticas.
- **Don't** afirmar que abrir WhatsApp equivale a enviar o registrar un pedido.
- **Don't** presentar la adaptación asistida por IA de portada como fotografía documental del restaurante.
