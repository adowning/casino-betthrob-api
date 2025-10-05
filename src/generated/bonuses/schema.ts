import { z } from 'zod';

// Base schema for Bonuses (matches Prisma model structure)
export const BonusesSchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string(),
  option: z.string(),
  percent: z.number(),
  multiply: z.number(),
  bonus_cap: z.number(),
  min_bet: z.number(),
  max_bet: z.number(),
  slot: z.boolean(),
  casino: z.boolean(),
  status: z.boolean(),
  auto_calc: z.boolean(),
  expire_date: z.coerce.date(),
  is_expired: z.boolean(),
  banner: z.string(),
  particular_data: z.any().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Bonuses
// Based on the base schema, omitting generated fields.
export const createBonusesSchema = BonusesSchema.omit({ "id": true, "is_expired": true, "created_at": true, "updated_at": true });

// Schema for updating a Bonuses
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateBonusesSchema = BonusesSchema.partial().omit({ "id": true });