export type BranchId = "chorrillos" | "surco";
type FulfillmentMode = "delivery" | "pickup";

export interface Branch {
  readonly id: BranchId;
  readonly name: string;
  readonly address?: string;
  readonly mapsUrl?: string;
  readonly hours?: string;
  readonly whatsappNumber: string;
  readonly whatsappDisplay: string;
  readonly deliveryDistricts: readonly string[];
  readonly deliveryFee: number;
  readonly modes: readonly [FulfillmentMode, ...FulfillmentMode[]];
  readonly pickupNote: string;
}

export const BRANCHES: Readonly<Record<BranchId, Branch>> = {
  chorrillos: {
    id: "chorrillos",
    name: "Chorrillos",
    address: "Defensores del Morro 375, Chorrillos, Lima",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Defensores+del+Morro+375+Chorrillos+Lima",
    whatsappNumber: "51927038094",
    whatsappDisplay: "+51 927 038 094",
    deliveryDistricts: ["Chorrillos", "Barranco", "Santiago de Surco", "Miraflores"],
    deliveryFee: 4,
    modes: ["delivery", "pickup"],
    pickupNote: "Coordina la hora de recojo por WhatsApp.",
  },
  surco: {
    id: "surco",
    name: "Surco",
    whatsappNumber: "51927038094",
    whatsappDisplay: "+51 927 038 094",
    deliveryDistricts: ["Santiago de Surco"],
    deliveryFee: 4,
    modes: ["delivery", "pickup"],
    pickupNote: "Coordina la dirección y la hora de recojo por WhatsApp.",
  },
};

export const branchList: readonly Branch[] = Object.values(BRANCHES);

export function isBranchId(id: unknown): id is BranchId {
  return typeof id === "string" && Object.hasOwn(BRANCHES, id);
}

export function getBranch(id: unknown): Branch | undefined {
  return isBranchId(id) ? BRANCHES[id] : undefined;
}

export function getBranchWhatsAppUrl(id: unknown): string | undefined {
  const branch = getBranch(id);
  return branch && `https://wa.me/${branch.whatsappNumber}`;
}
