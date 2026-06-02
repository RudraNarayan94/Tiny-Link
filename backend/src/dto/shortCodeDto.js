import { z } from "zod";

export const shortCodeSchema = z.object({
  shortCode: z
    .string()
    .min(4, "Short code must be at least 4 characters long")
    .max(20, "Short code must not exceed 20 characters")
    .regex(/^[a-zA-Z0-9_-]+$/, "Short code can only contain letters, numbers, hyphens, and underscores"),
});
