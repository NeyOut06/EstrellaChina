# Cómo dar vista 360° a todos los platos

La opción más práctica para esta carta es **fotografiar cada plato real mientras da una vuelta completa**. El cliente arrastra y recorre esas fotos. La web ya admite estas secuencias mediante `Dish.frames360`; necesitamos las capturas de cada plato para activarlas.

Una secuencia permite girar de izquierda a derecha a la altura fotografiada. Un **modelo 3D GLB** permite cambiar también la altura de la cámara, dentro de lo que se haya reconstruido. Una foto suelta o el modo panorámico del celular no capturan los lados ocultos del plato.

## Prueba primero con un chaufa

Necesitas un celular con buena cámara, trípode o soporte estable, una base giratoria y luz suave constante. Nuestro punto de partida recomendado es **36 fotos por plato, una cada 10°**. Con 72 fotos, cada 5°, el giro puede verse más fluido, pero requiere más captura y descarga. Sirv también recomienda 36 como equilibrio inicial entre fluidez y peso; no es un requisito técnico del visor. [Comparación de 36 y 72 fotos de Sirv](https://sirv.com/help/articles/images-for-a-360-spin/).

1. Sirve una porción representativa tal como la recibe el cliente. Usa **la misma porción y el mismo recipiente durante toda la vuelta**.
2. Centra el plato en la base. Coloca el celular fijo, mirando hacia abajo unos **30–45° respecto de la mesa**, para ver la comida y el borde. Comprueba que el plato completo quede dentro del encuadre en toda la rotación, con margen.
3. Usa la cámara principal, sin modo retrato ni filtros. Mantén el mismo lente, distancia y orientación horizontal. Bloquea enfoque, exposición y balance de blancos si tu aplicación lo permite.
4. Ilumina con luz difusa y estable. Evita flash directo, sombras duras y cambios de sol. Un fondo limpio y uniforme facilita el resultado; puede ser claro o crema, sin necesidad de coincidir exactamente con la web.
5. Fotografía a 0°, gira la base 10°, retira la mano, espera a que se detenga y toma la siguiente. Continúa hasta 350°: son **36 fotos diferentes**. No agregues una foto final a 360°, porque repetiría la primera. La cámara y las luces permanecen quietas.
6. Revisa nitidez, centro, tamaño y brillo. La comida no debe desplazarse entre fotos. En sopas espera a que el líquido se calme; deja bajar el vapor intenso y suaviza reflejos en salsas y vasos. No cambies guarniciones ni acomodes ingredientes a mitad de la serie.

Antes de hacer toda la carta, entrega esta primera secuencia para comprobar el giro en celular y aprobar encuadre y presentación. Si hay saltos, repite la captura del plato completo con el montaje corregido.

## Qué archivos entregar

Entrega **archivos originales a resolución completa**, en JPG o el formato original del celular, sin compresión de mensajería. Como objetivo práctico, procura al menos unos **1600 píxeles en el lado largo**, mejor conservar más; esta cifra es una recomendación de producción, no una restricción del código. Todas las fotos de una secuencia deben conservar las mismas dimensiones y recorte.

Una carpeta por plato, usando su identificador de la carta, y numeración en el orden de giro:

```text
capturas-originales/
  chaufa-pollo/
    001.jpg
    002.jpg
    … hasta 036.jpg
  sopa-wantan/
    001.jpg
    002.jpg
    … hasta 036.jpg
```

Después se preparan copias WebP con compresión y tamaño adecuados para móvil, conservando los originales. El visor **no convierte ni comprime automáticamente** los archivos. Recortes o limpieza del fondo deben aplicarse de forma uniforme, conservando la misma posición del plato.

Para planificar, **13 platos reales × 36 fotos = 468 fotos**; con 72 serían 936. La carta actual es de demostración e incluye un modelo 3D de referencia ajeno al restaurante. Define primero la carta real aprobada: ese ejemplo no obliga a producir un plato adicional ni sustituye una captura propia.

Como alternativa de captura, puedes grabar una vuelta uniforme de unos **15–30 segundos**, con la misma cámara fija, y extraer después 36 fotogramas. Ese tiempo es una sugerencia para la prueba; el video puede perder detalle o presentar desenfoque por movimiento. Sirv documenta la conversión de video a secuencia, aunque la web actual espera imágenes en `frames360`, no un MP4. [Video a secuencia en Sirv](https://sirv.com/help/articles/convert-video-to-spin/).

## Integración en esta web

Una vez obtenidas y optimizadas las fotos, sus copias pueden ir en `public/360/chaufa-pollo/001.webp` hasta `036.webp`. En `src/data/menu.ts`, añade la propiedad siguiente **al objeto existente cuyo `id` es `"chaufa-pollo"`**, conservando los demás campos:

```ts
frames360: Array.from(
  { length: 36 },
  (_, index) =>
    `/360/chaufa-pollo/${String(index + 1).padStart(3, "0")}.webp`,
),
```

Esto produce el `string[]` que acepta `Dish.frames360`. Los nombres y rutas anteriores son el esquema de entrega: **no hay capturas del restaurante creadas en esas rutas todavía**. El botón 360° se activa al asociar una secuencia válida; los archivos se descargan después de abrir el visor. Repite por cada plato con su carpeta correspondiente.

## Si necesitas verlo desde arriba y desde otros ángulos

Solicita una captura de **fotogrametría**: varias vueltas a diferentes alturas, con imágenes nítidas que se solapen, seguidas de reconstrucción, limpieza y texturizado del modelo. Adobe explica este proceso y recomienda al menos 60% de solape horizontal y vertical. La comida debe conservar su forma; líquidos, vapor y superficies muy brillantes requieren especial cuidado y una prueba previa. [Guía de captura 3D de Adobe](https://experienceleague.adobe.com/en/docs/substance-3d-sampler/using/features-and-workflows/3d-capture).

El resultado debe entregarse como **GLB optimizado para móvil**, con texturas y permiso de uso comercial. Tras comprobarlo, se coloca, por ejemplo, en `public/models/chaufa-pollo.glb` y se añade `modelUrl: "/models/chaufa-pollo.glb"` al plato. Esa ruta también es un ejemplo, no un modelo incluido. Usa una sola fuente 360° por plato. Para empezar toda la carta, las 36 fotografías reales suelen ser el flujo más sencillo de producir y revisar.
