import { z } from 'zod';

// Base schema for Providers (matches Prisma model structure)
export const ProvidersSchema = z.object({
  id: z.string(),
  provider: z.string(),
  provider_id: z.number(),
  product_id: z.number(),
  product_code: z.number(),
  game_type: z.string(),
  product_title: z.string(),
  currency: z.array(z.string()),
  status: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Providers
// Based on the base schema, omitting generated fields.
export const createProvidersSchema = ProvidersSchema.omit({ "id": true, "created_at": true, "updated_at": true });

// Schema for updating a Providers
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateProvidersSchema = ProvidersSchema.partial().omit({ "id": true });