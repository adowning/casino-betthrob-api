import { z } from 'zod';

// Base schema for Banners (matches Prisma model structure)
export const BannersSchema = z.object({
  id: z.string(),
  image: z.string(),
  order: z.number(),
  status: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Banners
// Based on the base schema, omitting generated fields.
export const createBannersSchema = BannersSchema.omit({ "id": true, "order": true, "status": true, "created_at": true, "updated_at": true });

// Schema for updating a Banners
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateBannersSchema = BannersSchema.partial().omit({ "id": true });