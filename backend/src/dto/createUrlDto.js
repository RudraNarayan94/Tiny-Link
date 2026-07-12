import { z } from "zod";

export const createUrlSchema = z.object({
  longUrl: z
    .string()
    .url("Please provide a valid URL"),

  expiresAt: z
    .string()
    .datetime("Please provide a valid ISO date")
    .optional()
    .nullable(),
});