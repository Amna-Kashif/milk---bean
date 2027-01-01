import { z } from "zod";

export const orderCustomerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number.")
    .max(25)
    .regex(/^[+\d][\d\s\-()]+$/, "Use digits, spaces and + - ( ) only."),
  address: z.string().trim().min(5, "Please enter your delivery address.").max(300),
  city: z.string().trim().min(2, "Please enter your city.").max(100),
  notes: z.string().trim().max(500).optional().default(""),
});

export const orderItemsSchema = z
  .array(z.object({ slug: z.string().min(1).max(100), qty: z.number().int().min(1).max(20) }))
  .min(1, "Your cart is empty.")
  .max(40);

export const orderInputSchema = z.object({
  customer: orderCustomerSchema,
  items: orderItemsSchema,
});

export type OrderCustomer = z.infer<typeof orderCustomerSchema>;
export type OrderInput = z.infer<typeof orderInputSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(200),
  message: z.string().trim().min(10, "Please write at least 10 characters.").max(2000),
});

export const emailSchema = z.string().trim().email("Please enter a valid email address.").max(200);

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
