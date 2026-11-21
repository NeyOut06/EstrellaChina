import type { CategoryId } from "../types/dish";

/**
 * Category-level reference photography used when a dish does not have an
 * exact, documented photograph. Every fallback is intentionally marked as
 * referential in the UI so it is never presented as the restaurant's plating.
 */
export const categoryReferenceImages = {
  entradas: "/images/wantan-frito.webp",
  chaufas: "/images/hero-chaufa-closeup.webp",
  tallarines: "/images/tallarin-saltado.webp",
  aeropuerto: "/images/aeropuerto.webp",
  especiales: "/images/kam-lu-wantan.webp",
  sopas: "/images/sopa-wantan.webp",
  combinados: "/images/combinado.webp",
  bebidas: "/images/chicha-morada.webp",
  pollos: "/images/pollo-cinco-sabores.webp",
  pato: "/images/referencia-pato.webp",
  chancho: "/images/referencia-chancho.webp",
  carnes: "/images/referencia-carnes.webp",
  langostinos: "/images/referencia-langostinos.webp",
  pescados: "/images/referencia-pescados.webp",
  plancha: "/images/referencia-plancha.webp",
  tortillas: "/images/referencia-tortillas.webp",
  vegetariana: "/images/referencia-vegetariana.webp",
  familiares: "/images/referencia-familiares.webp",
} satisfies Record<CategoryId, string>;
