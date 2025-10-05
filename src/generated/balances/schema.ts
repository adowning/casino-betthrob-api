import { z } from 'zod';

// Base schema for Balances (matches Prisma model structure)
export const BalancesSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  currency_id: z.string(),
  amount: z.number(),
  pending: z.number(),
  bonus: z.number(),
  withdrawable: z.number(),
  turnover: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Balances
// Based on the base schema, omitting generated fields.
export const createBalancesSchema = BalancesSchema.omit({ "id": true, "amount": true, "pending": true, "bonus": true, "withdrawable": true, "turnover": true, "created_at": true, "updated_at": true });

// Schema for updating a Balances
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateBalancesSchema = BalancesSchema.partial().omit({ "id": true });