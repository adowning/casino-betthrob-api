import { z } from 'zod';

// Base schema for AffiliateLogs (matches Prisma model structure)
export const AffiliateLogsSchema = z.object({
  id: z.string(),
  invitor_id: z.string(),
  child_id: z.string(),
  referral_code: z.string(),
  currency: z.string(),
  bet_amount: z.number(),
  commission_amount: z.number(),
  commission_wager: z.number(),
  total_referral_amount: z.number(),
  referral_amount: z.number(),
  referral_wager: z.number(),
  last_vip_level_amount: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AffiliateLogs
// Based on the base schema, omitting generated fields.
export const createAffiliateLogsSchema = AffiliateLogsSchema.omit({ "id": true, "bet_amount": true, "commission_amount": true, "commission_wager": true, "total_referral_amount": true, "referral_amount": true, "referral_wager": true, "last_vip_level_amount": true, "created_at": true, "updated_at": true });

// Schema for updating a AffiliateLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAffiliateLogsSchema = AffiliateLogsSchema.partial().omit({ "id": true });