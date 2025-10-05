import { z } from 'zod';

// Base schema for VipLevelUpBonuses (matches Prisma model structure)
export const VipLevelUpBonusesSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  claimed: z.boolean(),
  amount: z.number(),
  level_name: z.string(),
  level_xp: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a VipLevelUpBonuses
// Based on the base schema, omitting generated fields.
export const createVipLevelUpBonusesSchema = VipLevelUpBonusesSchema.omit({ "id": true, "created_at": true, "updated_at": true });

// Schema for updating a VipLevelUpBonuses
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateVipLevelUpBonusesSchema = VipLevelUpBonusesSchema.partial().omit({ "id": true });