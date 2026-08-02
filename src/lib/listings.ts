import { ListingCategory, ListingIntent } from "@prisma/client";
import type { ListingCategoryKey } from "@/lib/constants";

export function categoryFromParam(value: string): ListingCategory | null {
  const map: Record<ListingCategoryKey, ListingCategory> = {
    roommate: "ROOMMATE",
    sublease: "SUBLEASE",
    relet: "RELET",
  };
  return map[value as ListingCategoryKey] ?? null;
}

export function categoryToParam(category: ListingCategory): ListingCategoryKey {
  const map: Record<ListingCategory, ListingCategoryKey> = {
    ROOMMATE: "roommate",
    SUBLEASE: "sublease",
    RELET: "relet",
  };
  return map[category];
}

export function parseIntent(value: string | undefined): ListingIntent {
  return value === "seek" ? "SEEK" : "OFFER";
}

export function intentToParam(intent: ListingIntent) {
  return intent === "SEEK" ? "seek" : "offer";
}

export function parseOptionalDate(value: string | null | undefined) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}
