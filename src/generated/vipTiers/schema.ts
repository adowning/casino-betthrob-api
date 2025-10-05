import { z } from 'zod';

// Base schema for VipTiers (matches Prisma model structure)
export const VipTiersSchema = z.object({
  id: z.string(),
  tiers_name: z.string(),
  icon: z.string(),
  order: z.number(),
  level_up_bonus: z.number(),
  weekly_cashback: z.boolean(),
  weekly_cashback_min: z.number(),
  weekly_cashback_percent: z.number(),
  monthly_cashback: z.boolean(),
  monthly_cashback_min: z.number(),
  monthly_cashback_percent: z.number(),
  no_fee_withdrawal: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a VipTiers
// Based on the base schema, omitting generated fields.
export const createVipTiersSchema = VipTiersSchema.omit({ "id": true, "level_up_bonus": true, "weekly_cashback": true, "weekly_cashback_min": true, "weekly_cashback_percent": true, "monthly_cashback": true, "monthly_cashback_min": true, "monthly_cashback_percent": true, "no_fee_withdrawal": true, "created_at": true, "updated_at": true });

// Schema for updating a VipTiers
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateVipTiersSchema = VipTiersSchema.partial().omit({ "id": true });