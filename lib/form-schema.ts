import { z } from "zod";

/** Call-back form schema, shared by client and server. Never log values. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please tell us your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s()-]{7,17}$/, "Please check the phone number"),
  time: z.enum(["morning", "afternoon", "evening", "sunday"]).optional(),
  topic: z.string().trim().max(60).optional(),
  consent: z.literal(true, { error: "Please tick the consent box" }),
  // honeypot: bots fill it; server checks for non-empty and drops silently
  website: z.string().max(200).optional(),
});

export type Enquiry = z.infer<typeof enquirySchema>;
