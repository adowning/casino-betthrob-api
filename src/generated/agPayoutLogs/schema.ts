import { z } from 'zod';

// Base schema for AgPayoutLogs (matches Prisma model structure)
export const AgPayoutLogsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  withdraw_id: z.string(),
  msg: z.string().optional().nullable(),
  status: z.number(),
  status_desc: z.string().optional().nullable(),
  amount: z.number(),
  merchant_order_id: z.string(),
  ag_order_id: z.string(),
  pay_type: z.number(),
  create_time: z.number(),
  user_cert: z.string().optional().nullable(),
  user_name: z.string().optional().nullable(),
  validate_user_cert: z.boolean().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AgPayoutLogs
// Based on the base schema, omitting generated fields.
export const createAgPayoutLogsSchema = AgPayoutLogsSchema.omit({ "id": true, "msg": true, "status_desc": true, "user_cert": true, "user_name": true, "validate_user_cert": true, "created_at": true, "updated_at": true });

// Schema for updating a AgPayoutLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAgPayoutLogsSchema = AgPayoutLogsSchema.partial().omit({ "id": true });