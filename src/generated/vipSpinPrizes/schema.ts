import { z } from 'zod';

// Base schema for VipSpinPrizes (matches Prisma model structure)
export const VipSpinPrizesSchema = z.object({
  id: z.string(),
  tiers_id: z.string(),
  prizes: z.any(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a VipSpinPrizes
// Based on the base schema, omitting generated fields.
export const createVipSpinPrizesSchema = VipSpinPrizesSchema.omit({ "id": true, "created_at": true, "updated_at": true });

// Schema for updating a VipSpinPrizes
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateVipSpinPrizesSchema = VipSpinPrizesSchema.partial().omit({ "id": true });