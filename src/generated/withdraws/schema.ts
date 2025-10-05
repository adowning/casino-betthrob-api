import { z } from 'zod';

// Base schema for Withdraws (matches Prisma model structure)
export const WithdrawsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  currency_id: z.string(),
  currency: z.string(),
  amount: z.number(),
  status: z.string(),
  payout_type: z.string(),
  description: z.string().optional().nullable(),
  gateway_order_id: z.string().optional().nullable(),
  data: z.any().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Withdraws
// Based on the base schema, omitting generated fields.
export const createWithdrawsSchema = WithdrawsSchema.omit({ "id": true, "description": true, "gateway_order_id": true, "data": true, "created_at": true, "updated_at": true });

// Schema for updating a Withdraws
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateWithdrawsSchema = WithdrawsSchema.partial().omit({ "id": true });