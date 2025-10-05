import { z } from 'zod';

// Base schema for Settings (matches Prisma model structure)
export const SettingsSchema = z.object({
  id: z.string(),
  name: z.string(),
  referral_code_count: z.number(),
  referral_commission_rate: z.number(),
  vip_level: z.any(),
  commission: z.any(),
  rates: z.any(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Settings
// Based on the base schema, omitting generated fields.
export const createSettingsSchema = SettingsSchema.omit({ "id": true, "name": true, "referral_code_count": true, "referral_commission_rate": true, "vip_level": true, "commission": true, "rates": true, "created_at": true, "updated_at": true });

// Schema for updating a Settings
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateSettingsSchema = SettingsSchema.partial().omit({ "id": true });