import { z } from "zod";

/** Indian mobile: 10 digits starting 6-9, with an optional +91 / 91 / 0 prefix. */
export function normalizeMobile(value: string): string {
  const digits = value.replace(/\D/g, "");
  if (digits.length === 12 && digits.startsWith("91")) return digits.slice(2);
  if (digits.length === 11 && digits.startsWith("0")) return digits.slice(1);
  return digits;
}

export function isValidIndianMobile(value: string): boolean {
  return /^[6-9]\d{9}$/.test(normalizeMobile(value));
}

/** Indian PIN code: 6 digits, never starting with 0. */
export function isValidPin(value: string): boolean {
  return /^[1-9]\d{5}$/.test(value.trim());
}

const mobile = z.string().refine(isValidIndianMobile, "Enter a valid 10-digit Indian mobile number");
const pin = z.string().refine(isValidPin, "Enter a valid 6-digit PIN code");
const name = z.string().trim().min(2, "Enter your full name").max(80, "Name is too long");

export const bookingSchema = z.object({
  name,
  mobile,
  address: z.string().trim().min(10, "Enter your full address (house, street, area)").max(300),
  pin,
  date: z.string().min(1, "Choose a date"),
  slot: z.string().min(1, "Choose a time slot"),
  problem: z.string().trim().min(10, "Describe the problem in a few words (at least 10 characters)").max(600),
});

export const applicationSchema = z.object({
  name,
  mobile,
  email: z.string().trim().email("Enter a valid email address"),
  city: z.string().trim().min(2, "Enter your city"),
  category: z.string().min(1, "Choose a service category"),
  experience: z
    .string()
    .refine((v) => /^\d{1,2}$/.test(v.trim()) && Number(v) <= 60, "Enter years of experience (0-60)"),
  address: z.string().trim().min(10, "Enter your full address"),
  skills: z.string().trim().min(20, "Tell us about your skills (at least 20 characters)").max(800),
});

export const contactSchema = z.object({
  name,
  email: z.string().trim().email("Enter a valid email address"),
  mobile,
  message: z.string().trim().min(10, "Write a short message (at least 10 characters)").max(1000),
});

export const loginSchema = z.object({
  email: z.string().trim().email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const signupSchema = loginSchema.extend({ name, mobile });

/** Field name -> first error message, for showing under each input. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!(key in out)) out[key] = issue.message;
  }
  return out;
}
