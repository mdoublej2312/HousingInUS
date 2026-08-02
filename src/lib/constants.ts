export const US_STATES = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "District of Columbia" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
] as const;

export type ListingCategoryKey = "roommate" | "sublease" | "relet";

export const LISTING_CATEGORIES: Record<
  ListingCategoryKey,
  { label: string; description: string; href: string }
> = {
  roommate: {
    label: "Roommates",
    description: "Find a roommate or offer a room anywhere in the US.",
    href: "/roommates",
  },
  sublease: {
    label: "Sublease",
    description: "Seek or offer a sublease from current tenants.",
    href: "/sublease",
  },
  relet: {
    label: "Relet",
    description: "Seek or offer a relet from landlords or property managers.",
    href: "/relet",
  },
};

export function formatCategory(category: string) {
  return LISTING_CATEGORIES[category as ListingCategoryKey]?.label ?? category;
}

export function categoryBasePath(category: ListingCategoryKey) {
  return LISTING_CATEGORIES[category].href;
}

export function formatIntent(intent: string) {
  return intent === "SEEK" ? "Looking for" : "Offering";
}

export function formatPrice(centsOrDollars: number | null | undefined) {
  if (centsOrDollars == null) return "Price on request";
  return `$${centsOrDollars.toLocaleString()}/mo`;
}
