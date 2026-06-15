import { z } from "zod";

export const createUrlSchema = z.object({
  longUrl: z
    .string()
    .url("Please provide a valid URL"),
  ttlDays: z
    .number()
    .int()
    .positive()
    .optional(),
});