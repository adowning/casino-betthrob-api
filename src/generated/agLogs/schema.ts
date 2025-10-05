import { z } from 'zod';

// Base schema for AgLogs (matches Prisma model structure)
export const AgLogsSchema = z.object({
  id: z.string(),
  player_unique_id: z.string(),
  game_code: z.string(),
  round_id: z.string().optional().nullable(),
  currency_code: z.string().optional().nullable(),
  type: z.string().optional().nullable(),
  status: z.string().optional().nullable(),
  order_no: z.string().optional().nullable(),
  bet_amount: z.number(),
  win_amount: z.number().optional().nullable(),
  is_end: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AgLogs
// Based on the base schema, omitting generated fields.
export const createAgLogsSchema = AgLogsSchema.omit({ "id": true, "round_id": true, "currency_code": true, "type": true, "status": true, "order_no": true, "win_amount": true, "is_end": true, "created_at": true, "updated_at": true });

// Schema for updating a AgLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAgLogsSchema = AgLogsSchema.partial().omit({ "id": true });