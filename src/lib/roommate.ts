export const HOUSING_SITUATIONS = [
  { value: "have_place", label: "I already have a place" },
  { value: "find_together", label: "We need to find a place together" },
] as const;

export const GENDER_OPTIONS = [
  { value: "female", label: "Female" },
  { value: "male", label: "Male" },
  { value: "transgender", label: "Transgender" },
  { value: "other", label: "Other" },
] as const;

export const LANGUAGE_OPTIONS = [
  "English",
  "Korean",
  "Spanish",
  "Japanese",
  "Chinese",
  "French",
  "German",
  "Portuguese",
  "Vietnamese",
  "Hindi",
  "Arabic",
  "Other",
] as const;

export const OCCUPATION_SUGGESTIONS = [
  "Student",
  "Developer",
  "Designer",
  "Healthcare",
  "Teacher",
  "Retail",
  "Finance",
  "Engineer",
  "Freelancer",
  "Other",
] as const;

export const PETS_OPTIONS = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
] as const;

export const SMOKE_VAPE_OPTIONS = [
  { value: "never", label: "Never" },
  { value: "outside_only", label: "Outside only" },
  { value: "doesnt_care", label: "Doesn't care" },
] as const;

export const PARTY_OPTIONS = [
  { value: "host_at_home", label: "Host parties at home" },
  { value: "go_out", label: "Go out to parties" },
  { value: "none", label: "None of them" },
] as const;

export const SLEEP_HABITS_OPTIONS = [
  { value: "morning_person", label: "Morning person" },
  { value: "night_person", label: "Night person" },
  { value: "flexible", label: "Flexible" },
] as const;

export const OVERNIGHT_GUESTS_OPTIONS = [
  { value: "often", label: "Often" },
  { value: "sometimes", label: "Sometimes" },
  { value: "never", label: "Never" },
] as const;

export const CLEANLINESS_OPTIONS = [
  { value: "very_clean", label: "Very clean" },
  { value: "clean", label: "Clean" },
  { value: "average", label: "Average" },
  { value: "relaxed", label: "Relaxed" },
] as const;

export const LEASE_TERM_OPTIONS = [
  { value: "month_to_month", label: "Month-to-month" },
  { value: "3_months", label: "3 months" },
  { value: "6_months", label: "6 months" },
  { value: "12_months", label: "12 months" },
  { value: "flexible", label: "Flexible" },
] as const;

export const HOME_FEATURE_OPTIONS = [
  { value: "in_unit_laundry", label: "In-unit laundry" },
  { value: "parking", label: "Parking" },
  { value: "pet_policy", label: "Pet policy" },
  { value: "air_conditioning", label: "Air conditioning" },
  { value: "carpet", label: "Carpet" },
  { value: "disability_accessible", label: "Disability accessible" },
  { value: "dishwasher", label: "Dishwasher" },
  { value: "furnished", label: "Furnished" },
  { value: "high_speed_internet", label: "High-speed internet available" },
  {
    value: "patio_balcony_porch_deck",
    label: "Patio, balcony, porch or deck",
  },
  { value: "smoke_free", label: "Smoke-free" },
  { value: "fitness_room", label: "Fitness room" },
  { value: "near_bus_stop", label: "Near bus stop" },
  { value: "pool", label: "Pool" },
  { value: "tennis_court", label: "Tennis court" },
  { value: "near_subway", label: "Near subway" },
] as const;

export const UTILITY_OPTIONS = [
  { value: "cable", label: "Cable" },
  { value: "electricity", label: "Electricity" },
  { value: "gas", label: "Gas" },
  { value: "heat", label: "Heat" },
  { value: "high_speed_internet", label: "High-speed internet" },
  { value: "local_phone", label: "Local phone" },
  { value: "recycling", label: "Recycling" },
  { value: "trash_removal", label: "Trash removal" },
  { value: "water_sewer", label: "Water / sewer" },
] as const;

export type LivingPreferences = {
  gender: string[];
  languages: string[];
  describeYourself: string;
  occupation: string;
  pets: string;
  smokeVape: string;
  dietaryRestrictions: string;
  party: string;
  sleepHabits: string;
  overnightGuests: string;
  overnightGuestsComments: string;
  cleanliness: string;
  cleanlinessComments: string;
};

export type RoommateMeta = {
  housingSituation: string;
  aboutMe: LivingPreferences;
  lookingFor: LivingPreferences;
  leaseTerm: string;
  rentRangeMin: number | null;
  rentRangeMax: number | null;
  desiredFeatures: string[];
  utilitiesIncluded: string[];
};

export const emptyLivingPreferences = (): LivingPreferences => ({
  gender: [],
  languages: [],
  describeYourself: "",
  occupation: "",
  pets: "",
  smokeVape: "",
  dietaryRestrictions: "",
  party: "",
  sleepHabits: "",
  overnightGuests: "",
  overnightGuestsComments: "",
  cleanliness: "",
  cleanlinessComments: "",
});

export function parseRoommateMeta(raw: string | null | undefined): RoommateMeta | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as RoommateMeta;
    if (!parsed.aboutMe || !parsed.lookingFor) return null;
    return parsed;
  } catch {
    return null;
  }
}

function labelFor<T extends { value: string; label: string }>(
  options: readonly T[],
  value: string,
) {
  return options.find((option) => option.value === value)?.label ?? value;
}

function labelsFor<T extends { value: string; label: string }>(
  options: readonly T[],
  values: string[],
) {
  return values.map((value) => labelFor(options, value)).filter(Boolean);
}

export function formatLivingPreferences(prefs: LivingPreferences) {
  return {
    gender: labelsFor(GENDER_OPTIONS, prefs.gender).join(", ") || "—",
    languages: prefs.languages.join(", ") || "—",
    describeYourself: prefs.describeYourself || "—",
    occupation: prefs.occupation || "—",
    pets: labelFor(PETS_OPTIONS, prefs.pets) || "—",
    smokeVape: labelFor(SMOKE_VAPE_OPTIONS, prefs.smokeVape) || "—",
    dietaryRestrictions: prefs.dietaryRestrictions || "—",
    party: labelFor(PARTY_OPTIONS, prefs.party) || "—",
    sleepHabits: labelFor(SLEEP_HABITS_OPTIONS, prefs.sleepHabits) || "—",
    overnightGuests: labelFor(OVERNIGHT_GUESTS_OPTIONS, prefs.overnightGuests) || "—",
    overnightGuestsComments: prefs.overnightGuestsComments || "—",
    cleanliness: labelFor(CLEANLINESS_OPTIONS, prefs.cleanliness) || "—",
    cleanlinessComments: prefs.cleanlinessComments || "—",
  };
}

export function formatHousingSituation(value: string) {
  return labelFor(HOUSING_SITUATIONS, value) || value;
}

export function formatLeaseTerm(value: string) {
  return labelFor(LEASE_TERM_OPTIONS, value) || value;
}

export function formatFeatureList(values: string[]) {
  return labelsFor(HOME_FEATURE_OPTIONS, values).join(", ") || "—";
}

export function formatUtilityList(values: string[]) {
  return labelsFor(UTILITY_OPTIONS, values).join(", ") || "—";
}

export function formatRentRange(min: number | null, max: number | null) {
  if (min != null && max != null) return `$${min.toLocaleString()} – $${max.toLocaleString()}/mo`;
  if (min != null) return `$${min.toLocaleString()}+/mo`;
  if (max != null) return `Up to $${max.toLocaleString()}/mo`;
  return "—";
}
