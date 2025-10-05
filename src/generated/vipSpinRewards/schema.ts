import { z } from 'zod';

// Base schema for VipSpinRewards (matches Prisma model structure)
export const VipSpinRewardsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  amount: z.number(),
  claimed: z.boolean(),
  currency: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a VipSpinRewards
// Based on the base schema, omitting generated fields.
export const createVipSpinRewardsSchema = VipSpinRewardsSchema.omit({ "id": true, "claimed": true, "created_at": true, "updated_at": true });

// Schema for updating a VipSpinRewards
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateVipSpinRewardsSchema = VipSpinRewardsSchema.partial().omit({ "id": true });