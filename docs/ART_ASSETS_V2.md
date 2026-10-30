# Activos de la segunda iteración

## Logotipo oficial

Fuente: archivo PNG proporcionado por el usuario el 30 de octubre de 2026, `codex-clipboard-bfe10fb5-51a9-40ca-8e3b-2013e2a67cba.png`.

- `public/images/logo-oficial.png`: copia del original de 1080 × 1080. Se conservan colores, letras, caracteres chinos, estrellas y arcos.
- `public/images/logo-oficial-crop.webp`: recorte determinista de los márgenes crema, caja `(82, 244, 934, 835)`, reescalado proporcionalmente a 800 × 555 con Lanczos y exportado a WebP de calidad 95. No se utilizó generación de imágenes para modificar ni reconstruir el logotipo.
- La autorización de uso deriva del archivo suministrado por el usuario; no se atribuye una licencia pública a la marca.

## Recorte fotográfico del kam lu wantán

Archivo: `docs/artwork/kamlu-cutout-v2.png`, 1122 × 1402, RGBA con alfa real de 0 a 255.

Entrega optimizada para el navegador: `public/images/kamlu-cutout-v2.webp`, conversión proporcional a 960 × 1200 mediante Lanczos, WebP calidad 88, método 6 y conservación del canal alfa. Esta exportación no usa generación adicional ni cambia la composición. El PNG original se conserva como archivo fuente.

Fuente original: [Kam lu wantán.jpg](https://commons.wikimedia.org/wiki/File:Kam_lu_want%C3%A1n.jpg), autor **MiguelAlanCS**, licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). El archivo base permanece intacto en `public/images/kam-lu-wantan.webp`.

Se utilizó la herramienta integrada ImageGen, en modo de edición, con la fotografía original como entrada. Se retiraron mesa, servilleta, cubiertos y platos ajenos para obtener un activo con fondo transparente. La herramienta mantuvo el tipo de plato y el punto de vista, pero introdujo pequeñas variaciones generativas en algunos detalles; por tanto, este activo se documenta como **adaptación fotográfica asistida por IA**, no como un recorte de píxeles exacto. Conserva CC BY-SA 4.0 y requiere atribución a la fuente original y declaración de adaptación.

Uso: composición de portada. No se utiliza como secuencia 360°, modelo tridimensional ni prueba de la preparación exacta del restaurante. La fotografía es referencial, no una captura de Estrella China.

### Prompt exacto

```text
Use case: background-extraction. Edit target: the provided photograph of Kam lu wantan on a black oval plate. Produce a high-quality photographic cutout with a truly transparent alpha background, suitable for a restaurant website hero. Remove only the tabletop, napkin, cutlery, other white plate, and all background outside the main black serving plate. Preserve the main black plate and every visible food item exactly: the same red glazed pieces, vegetables, sesame seeds and pale fried wantan sheets. Preserve this precise camera angle, composition, lighting, food positions and existing framing. Do not generate a different dish, invent food, alter ingredients, change the angle, add props, add text, or draw a shadow onto an opaque background. Keep original detail and colors. Preserve native transparent alpha.
```

Se solicitó `transparent_background: true`. No se utilizó API ni CLI de respaldo, y no se eliminaron los originales.
