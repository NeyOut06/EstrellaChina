# Actualización multisede · 28 de noviembre de 2026

## Carta y pedidos

La carta de 229 productos se comparte entre Chorrillos y Surco. El diálogo de bienvenida usa el logotipo y la paleta existentes, deja la carta visible detrás y permite acceder a los documentos legales. La sede se conserva en la pestaña y puede cambiarse desde la cabecera. El diálogo nativo contiene el foco y devuelve el control a la cabecera al cerrar. Se probó en 360×800, 390×844, 768×1024, 1366×768 y 1920×1080.

| Sede | WhatsApp | Cobertura | Recojo |
| --- | --- | --- | --- |
| Chorrillos | +51 927 038 094 | Chorrillos, Barranco, Santiago de Surco y Miraflores | Defensores del Morro 375, Chorrillos, Lima |
| Surco | +51 927 038 094 | Santiago de Surco | Dirección y hora coordinadas por WhatsApp |

El cargo de delivery se conserva en S/ 4.00. Cambiar de sede conserva los productos y revalida el distrito. Invalida cualquier confirmación anterior de otra sede. El mensaje identifica sede, modalidad, opciones, cantidades y total. El celular acepta nueve dígitos empezando en 9 y puede normalizar un número peruano pegado con espacios. Los datos personales del formulario y enlaces de comanda permanecen en memoria. El detalle está en [Comercio](COMMERCE.md).

La búsqueda local incorpora alias para chaufa, chi jau kay, ti pa kay, kam lu wantán, wan tan, tallarín, Limón Kay y taufú/tofu. También acepta omisiones, transposiciones y variantes frecuentes. Propone corregir la consulta y permite saltar a una sección que tenga coincidencias. La barra de categorías funciona con teclado, gestos y flechas. Los sabores se muestran en 45 fichas según los nombres, preparaciones documentadas y ejemplos confirmados. El aviso de fotos referenciales permanece junto a los resultados filtrados y en el detalle cuando corresponde.

Se incorporaron 94 recreaciones en la actualización multisede y 55 adicionales por la solicitud de completar la propuesta. Los 229 productos tienen imagen. Las preparaciones interpretadas y los datos que deberá validar el restaurante se detallan en [Fotos por plato](FOTOS_POR_PLATO.md).

## Publicación y seguridad

Se añadieron cinco páginas legales con metadatos propios y enlaces desde el pie dinámico. La política de cookies describe el almacenamiento del carrito, la sede y las confirmaciones. Se ha documentado el esquema para GA4 sin activar medición. El catálogo se monta en el documento detrás del selector y el HTML incluye un resumen para lectores sin JavaScript. Los datos estructurados de restaurante usan la dirección confirmada de Chorrillos. El sitemap incluye la carta y las cinco rutas.

Se revisaron la validación del carrito, los destinos de WhatsApp, los recursos externos y patrones de secretos en los nueve commits disponibles. La búsqueda por esos patrones no encontró archivos que coincidieran. Se retiraron 22 registros internos de procedencia de `public`, uno de los cuales incluía una ruta local. Los registros están en `docs/artwork/provenance/` y los créditos públicos permanecen disponibles. Se añadieron cabeceras para recursos estáticos, con CSP, protección frente a marcos y política de referentes. El checkout recalcula precios desde los datos del catálogo, y el restaurante verifica importe, disponibilidad y condiciones en WhatsApp porque el mensaje es editable. `npm audit` completo y `npm audit --omit=dev` no reportaron vulnerabilidades en la instalación revisada. La versión de dependencias se mantuvo. Dependabot y GitHub Actions configuran revisión periódica, compilación y pruebas con permisos de lectura.

La matriz de obligaciones, citas oficiales y datos pendientes está en [Cumplimiento antes de publicar](CUMPLIMIENTO_PARA_PUBLICAR.md). Queda confirmar el proveedor y responsable legal de cada sede, RUC, domicilio, derechos ARCO, conservación, canales válidos del Libro, pagos y cancelaciones. Surco todavía requiere su ubicación y horarios. La compilación mantiene Cloudflare Pages Free. No se añadieron servicios de pago ni backend. Las configuraciones de Preview y producción están en [Despliegue](DEPLOYMENT.md).

## Archivos

| Área | Nuevos | Actualizados |
| --- | --- | --- |
| Sedes y navegación | `src/data/branches.ts`, `src/components/BranchDialog.tsx`, `src/components/BranchDialog.css` | `App.tsx`, `components/Navbar.tsx`, `components/Hero.tsx`, `styles.css` |
| Checkout | — | `components/OrderPanel.tsx`, `components/OrderPanel.css`, `hooks/useCart.tsx`, `lib/cart.ts`, `lib/whatsapp.ts`, `types/order.ts` |
| Catálogo | `src/lib/catalogSearch.ts`, `src/data/dishFlavors.ts`, `src/components/FlavorTags.tsx`, `src/components/Catalog.css`, imágenes WebP nuevas | `Menu.tsx`, `DishCard.tsx`, `DishDetail.tsx`, `data/menu.ts`, `data/referenceImages.ts`, `types/dish.ts`, catálogo documentado y manifiesto de fotos |
| Legal | `src/components/LegalPages.tsx`, `src/components/LegalPages.css`, `src/data/legalRoutes.ts`, `src/lib/claims.ts`, `docs/PRIVACIDAD_TECNICA.md` | `Footer.tsx`, `ConsumerInformation.tsx`, `vite-env.d.ts`, `docs/CUMPLIMIENTO_PARA_PUBLICAR.md` |
| Publicación | `public/_headers`, `public/robots.txt`, `scripts/write-legal-pages.mjs`, `.env.example`, `.github/dependabot.yml`, `.github/workflows/checks.yml` | `.gitignore`, `index.html`, `package.json`, `README.md`, `PRODUCT.md`, `DESIGN.md`, `docs/DEPLOYMENT.md` |
| Pruebas | `tests/catalog-search.test.ts`, `tests/legal.test.ts`, `tests/photo-assets.test.ts`, `tests/e2e/branches.spec.ts`, `tests/e2e/catalog-search.spec.ts` | `tests/commerce.test.ts`, `tests/choices.test.ts`, `tests/e2e/menu.spec.ts`, `docs/QA.md` |

Consulta el [inventario de imágenes](FOTOS_POR_PLATO.md) para la cobertura y el motivo de cada grupo pendiente y [QA](QA.md) para el alcance de las pruebas.
