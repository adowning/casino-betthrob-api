import { z } from 'zod';

// Base schema for Games (matches Prisma model structure)
export const GamesSchema = z.object({
  id: z.string(),
  game_code: z.string(),
  game_name: z.string(),
  game_type: z.string(),
  image_url: z.string().optional().nullable(),
  own_img: z.string().optional().nullable(),
  product_id: z.number().optional().nullable(),
  product_code: z.number().optional().nullable(),
  support_currency: z.array(z.string()),
  status: z.string().optional().nullable(),
  state: z.boolean(),
  recommend: z.boolean(),
  order: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Games
// Based on the base schema, omitting generated fields.
export const createGamesSchema = GamesSchema.omit({ "id": true, "image_url": true, "own_img": true, "support_currency": true, "status": true, "state": true, "recommend": true, "order": true, "created_at": true, "updated_at": true });

// Schema for updating a Games
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateGamesSchema = GamesSchema.partial().omit({ "id": true });