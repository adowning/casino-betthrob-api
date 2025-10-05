import { z } from 'zod';

// Base schema for CasinoLogs (matches Prisma model structure)
export const CasinoLogsSchema = z.object({
  id: z.string(),
  member_account: z.string(),
  product_code: z.number(),
  game_type: z.string(),
  game_code: z.string().optional().nullable(),
  round_id: z.string().optional().nullable(),
  channel_code: z.string().optional().nullable(),
  action: z.string().optional().nullable(),
  wager_code: z.string().optional().nullable(),
  wager_status: z.string().optional().nullable(),
  wager_type: z.string().optional().nullable(),
  currency: z.string().optional().nullable(),
  amount: z.number().optional().nullable(),
  bet_amount: z.number().optional().nullable(),
  valid_bet_amount: z.number().optional().nullable(),
  prize_amount: z.number().optional().nullable(),
  tip_amount: z.number().optional().nullable(),
  settled_at: z.number().optional().nullable(),
  created_at: z.number().optional().nullable(),
  updated_at: z.coerce.date(),
  payload: z.any().optional().nullable()
});

// Schema for creating a CasinoLogs
// Based on the base schema, omitting generated fields.
export const createCasinoLogsSchema = CasinoLogsSchema.omit({ "id": true, "game_code": true, "round_id": true, "channel_code": true, "action": true, "wager_code": true, "wager_status": true, "wager_type": true, "currency": true, "amount": true, "bet_amount": true, "valid_bet_amount": true, "prize_amount": true, "tip_amount": true, "settled_at": true, "created_at": true, "updated_at": true, "payload": true });

// Schema for updating a CasinoLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateCasinoLogsSchema = CasinoLogsSchema.partial().omit({ "id": true });