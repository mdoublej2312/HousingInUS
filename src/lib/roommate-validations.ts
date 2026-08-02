import { z } from "zod";

const livingPreferencesSchema = z.object({
  gender: z.array(z.string()).default([]),
  languages: z.array(z.string()).default([]),
  describeYourself: z.string().max(2000).default(""),
  occupation: z.string().max(100).default(""),
  pets: z.string().default(""),
  smokeVape: z.string().default(""),
  dietaryRestrictions: z.string().max(500).default(""),
  party: z.string().default(""),
  sleepHabits: z.string().default(""),
  overnightGuests: z.string().default(""),
  overnightGuestsComments: z.string().max(500).default(""),
  cleanliness: z.string().default(""),
  cleanlinessComments: z.string().max(500).default(""),
});

export const roommateMetaSchema = z.object({
  housingSituation: z.enum(["have_place", "find_together"]),
  aboutMe: livingPreferencesSchema,
  lookingFor: livingPreferencesSchema,
  leaseTerm: z.string().min(1),
  rentRangeMin: z.coerce.number().int().min(0).optional().nullable(),
  rentRangeMax: z.coerce.number().int().min(0).optional().nullable(),
  desiredFeatures: z.array(z.string()).default([]),
  utilitiesIncluded: z.array(z.string()).default([]),
});

export const roommateListingSchema = z.object({
  category: z.literal("ROOMMATE"),
  intent: z.enum(["SEEK", "OFFER"]),
  title: z.string().min(5).max(120),
  description: z.string().min(20).max(5000),
  availableFrom: z.string().optional().nullable(),
  stateCode: z.string().length(2),
  city: z.string().min(2).max(80),
  zip: z.string().max(10).optional().nullable(),
  roommate: roommateMetaSchema,
});

export type RoommateListingInput = z.infer<typeof roommateListingSchema>;
