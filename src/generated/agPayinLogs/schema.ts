import { z } from 'zod';

// Base schema for AgPayinLogs (matches Prisma model structure)
export const AgPayinLogsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  deposit_id: z.string(),
  msg: z.string().optional().nullable(),
  status: z.number(),
  order_status_desc: z.string().optional().nullable(),
  amount: z.number(),
  real_pay_amount: z.number().optional().nullable(),
  merchant_order_id: z.string(),
  ag_order_id: z.string(),
  pay_type: z.number(),
  create_time: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AgPayinLogs
// Based on the base schema, omitting generated fields.
export const createAgPayinLogsSchema = AgPayinLogsSchema.omit({ "id": true, "msg": true, "order_status_desc": true, "real_pay_amount": true, "created_at": true, "updated_at": true });

// Schema for updating a AgPayinLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAgPayinLogsSchema = AgPayinLogsSchema.partial().omit({ "id": true });