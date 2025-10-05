import { z } from 'zod';

// Base schema for Helps (matches Prisma model structure)
export const HelpsSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  lang: z.string(),
  content: z.string(),
  status: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Helps
// Based on the base schema, omitting generated fields.
export const createHelpsSchema = HelpsSchema.omit({ "id": true, "status": true, "created_at": true, "updated_at": true });

// Schema for updating a Helps
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateHelpsSchema = HelpsSchema.partial().omit({ "id": true });