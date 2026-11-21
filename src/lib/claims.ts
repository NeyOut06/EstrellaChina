import type { BranchId } from "../data/branches";

export function parseClaimsBookUrl(configured: string | undefined): string | undefined {
  if (!configured?.trim()) return undefined;
  try {
    const url = new URL(configured);
    if (url.protocol === "https:" && !url.username && !url.password) return url.href;
  } catch {
    return undefined;
  }
}

export function getClaimsBookUrl(branchId: BranchId): string | undefined {
  const env = import.meta.env;
  const branchUrls = {
    chorrillos: env.VITE_LIBRO_RECLAMACIONES_CHORRILLOS_URL,
    surco: env.VITE_LIBRO_RECLAMACIONES_SURCO_URL,
  };
  return parseClaimsBookUrl(branchUrls[branchId]?.trim() || env.VITE_LIBRO_RECLAMACIONES_URL);
}
