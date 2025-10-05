import { z } from 'zod';

// Base schema for PlayerBonuses (matches Prisma model structure)
export const PlayerBonusesSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  bonus_id: z.string(),
  amount: z.number(),
  process_amount: z.number(),
  goal_amount: z.number(),
  bets_ids: z.any(),
  status: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a PlayerBonuses
// Based on the base schema, omitting generated fields.
export const createPlayerBonusesSchema = PlayerBonusesSchema.omit({ "id": true, "amount": true, "process_amount": true, "bets_ids": true, "status": true, "created_at": true, "updated_at": true });

// Schema for updating a PlayerBonuses
// Based on the base schema, making all fields optional and omitting generated fields.
export const updatePlayerBonusesSchema = PlayerBonusesSchema.partial().omit({ "id": true });