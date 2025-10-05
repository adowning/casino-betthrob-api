import { z } from 'zod';

// Base schema for Transactions (matches Prisma model structure)
export const TransactionsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  related_id: z.string().optional().nullable(),
  tnx_id: z.string().optional().nullable(),
  amount: z.number(),
  before_amount: z.number(),
  after_amount: z.number(),
  currency_name: z.string(),
  type: z.string(),
  type_description: z.string().optional().nullable(),
  game_name: z.string().optional().nullable(),
  game_id: z.string().optional().nullable(),
  path: z.any().optional().nullable(),
  category: z.string().optional().nullable(),
  provider: z.string().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Transactions
// Based on the base schema, omitting generated fields.
export const createTransactionsSchema = TransactionsSchema.omit({ "id": true, "tnx_id": true, "type_description": true, "game_name": true, "game_id": true, "path": true, "category": true, "provider": true, "created_at": true, "updated_at": true });

// Schema for updating a Transactions
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateTransactionsSchema = TransactionsSchema.partial().omit({ "id": true });