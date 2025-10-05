import { z } from 'zod';

// Base schema for ReferralCodes (matches Prisma model structure)
export const ReferralCodesSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  code: z.string(),
  name: z.string(),
  commission_rate: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a ReferralCodes
// Based on the base schema, omitting generated fields.
export const createReferralCodesSchema = ReferralCodesSchema.omit({ "id": true, "name": true, "created_at": true, "updated_at": true });

// Schema for updating a ReferralCodes
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateReferralCodesSchema = ReferralCodesSchema.partial().omit({ "id": true });