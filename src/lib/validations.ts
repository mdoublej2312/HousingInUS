import { z } from "zod";

const specialCharRegex = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?`~]/;

export const signupSchema = z
  .object({
    displayName: z
      .string()
      .trim()
      .min(2, "Nickname must be at least 2 characters")
      .max(50, "Nickname is too long"),
    realName: z
      .string()
      .trim()
      .min(2, "Real name must be at least 2 characters")
      .max(80, "Real name is too long"),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z
      .string()
      .trim()
      .min(10, "Enter a valid phone number")
      .max(20, "Phone number is too long")
      .regex(/^[0-9+\-\s()]+$/, "Enter a valid phone number"),
    dateOfBirth: z
      .string()
      .min(1, "Date of birth is required")
      .refine((value) => !Number.isNaN(new Date(value).getTime()), {
        message: "Enter a valid date of birth",
      }),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(72, "Password is too long")
      .regex(
        specialCharRegex,
        "Password must include at least one special character",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export const loginSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const listingSchema = z.object({
  category: z.enum(["ROOMMATE", "SUBLEASE", "RELET"]),
  intent: z.enum(["SEEK", "OFFER"]),
  title: z.string().min(5).max(120),
  description: z.string().min(20).max(5000),
  priceMonthly: z.coerce.number().int().min(0).optional().nullable(),
  availableFrom: z.string().optional().nullable(),
  availableTo: z.string().optional().nullable(),
  stateCode: z.string().length(2),
  city: z.string().min(2).max(80),
  zip: z.string().max(10).optional().nullable(),
  beds: z.coerce.number().int().min(0).max(20).optional().nullable(),
  baths: z.coerce.number().min(0).max(20).optional().nullable(),
  furnished: z.coerce.boolean().optional(),
});

export const messageSchema = z.object({
  body: z.string().min(1).max(2000),
});

export type SignupInput = z.infer<typeof signupSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ListingInput = z.infer<typeof listingSchema>;
export type MessageInput = z.infer<typeof messageSchema>;

export function normalizePhone(phone: string) {
  return phone.replace(/[^\d+]/g, "");
}

export function parseDateOfBirth(value: string) {
  const date = new Date(`${value}T00:00:00.000Z`);
  return Number.isNaN(date.getTime()) ? null : date;
}
