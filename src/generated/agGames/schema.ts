import { z } from 'zod';

// Base schema for AgGames (matches Prisma model structure)
export const AgGamesSchema = z.object({
  id: z.string(),
  game_name: z.string(),
  game_code: z.string(),
  game_type: z.string().optional().nullable(),
  category_code: z.string(),
  status: z.number(),
  state: z.boolean(),
  order: z.number(),
  recommend: z.boolean(),
  own_img: z.string().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AgGames
// Based on the base schema, omitting generated fields.
export const createAgGamesSchema = AgGamesSchema.omit({ "id": true, "game_type": true, "state": true, "order": true, "recommend": true, "own_img": true, "created_at": true, "updated_at": true });

// Schema for updating a AgGames
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAgGamesSchema = AgGamesSchema.partial().omit({ "id": true });