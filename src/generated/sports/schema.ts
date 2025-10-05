import { z } from 'zod';

// Base schema for Sports (matches Prisma model structure)
export const SportsSchema = z.object({
  id: z.string(),
  image: z.string().optional().nullable(),
  provider: z.string(),
  game_type: z.string(),
  product_title: z.string(),
  provider_id: z.number(),
  product_id: z.number(),
  product_code: z.number(),
  currency: z.array(z.string()),
  status: z.string(),
  state: z.boolean(),
  order: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Sports
// Based on the base schema, omitting generated fields.
export const createSportsSchema = SportsSchema.omit({ "id": true, "image": true, "state": true, "order": true, "created_at": true, "updated_at": true });

// Schema for updating a Sports
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateSportsSchema = SportsSchema.partial().omit({ "id": true });