import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  service: z.string().trim().min(1, "Please select a service."),
  budget: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(20, "Please share at least 20 characters.").max(2000),
  consent: z.coerce.boolean().refine(Boolean, "Please confirm consent to be contacted."),
  website: z.string().trim().max(0).optional().or(z.literal("")),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
