import { z } from 'zod';

// Base schema for VipCashbacks (matches Prisma model structure)
export const VipCashbacksSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  tiers_name: z.string(),
  amount: z.number(),
  claimed: z.boolean(),
  currency: z.string(),
  type: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a VipCashbacks
// Based on the base schema, omitting generated fields.
export const createVipCashbacksSchema = VipCashbacksSchema.omit({ "id": true, "claimed": true, "created_at": true, "updated_at": true });

// Schema for updating a VipCashbacks
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateVipCashbacksSchema = VipCashbacksSchema.partial().omit({ "id": true });