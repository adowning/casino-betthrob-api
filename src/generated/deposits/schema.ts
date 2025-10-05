import { z } from 'zod';

// Base schema for Deposits (matches Prisma model structure)
export const DepositsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  currency_id: z.string(),
  balance_id: z.string().optional().nullable(),
  currency: z.string(),
  amount: z.number(),
  actually_amount: z.number().optional().nullable(),
  status: z.string(),
  payin_type: z.string(),
  description: z.string().optional().nullable(),
  gateway_order_id: z.string().optional().nullable(),
  data: z.any().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Deposits
// Based on the base schema, omitting generated fields.
export const createDepositsSchema = DepositsSchema.omit({ "id": true, "actually_amount": true, "description": true, "gateway_order_id": true, "data": true, "created_at": true, "updated_at": true });

// Schema for updating a Deposits
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateDepositsSchema = DepositsSchema.partial().omit({ "id": true });