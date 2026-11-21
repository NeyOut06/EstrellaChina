export const legalPaths = {
  privacy: "/politica-de-privacidad",
  terms: "/terminos-y-condiciones",
  cookies: "/politica-de-cookies",
  arco: "/derechos-arco",
  claims: "/libro-de-reclamaciones",
} as const;

export type LegalRoute = keyof typeof legalPaths;

export const legalMetadata: Record<LegalRoute, { title: string; description: string }> = {
  privacy: {
    title: "Política de privacidad",
    description: "Cómo se utilizan tus datos al consultar la carta y realizar un pedido por WhatsApp.",
  },
  terms: {
    title: "Términos y condiciones del pedido",
    description: "Información sobre precios, promociones, delivery, recojo y confirmación de tu pedido.",
  },
  cookies: {
    title: "Cookies y almacenamiento local",
    description: "Qué conserva en tu navegador la carta digital de Chifa Estrella China.",
  },
  arco: {
    title: "Derechos ARCO",
    description: "Conoce tus derechos de acceso, rectificación, cancelación y oposición sobre tus datos personales.",
  },
  claims: {
    title: "Libro de Reclamaciones",
    description: "Consulta el canal del Libro de Reclamaciones y la orientación oficial de Indecopi.",
  },
};

export function getLegalRoute(pathname: string, hash = ""): LegalRoute | null {
  const path = pathname.replace(/\/+$/, "") || "/";
  if (path === "/") {
    if (hash === "#privacidad") return "privacy";
    if (hash === "#terminos") return "terms";
  }
  return (Object.keys(legalPaths) as LegalRoute[]).find((route) => legalPaths[route] === path) ?? null;
}
