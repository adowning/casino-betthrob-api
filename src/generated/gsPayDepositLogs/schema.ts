import { z } from 'zod';

// Base schema for GsPayDepositLogs (matches Prisma model structure)
export const GsPayDepositLogsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  deposit_id: z.string(),
  merchant_ref: z.string(),
  system_ref: z.string(),
  amount: z.number(),
  fee: z.number().optional().nullable(),
  pay_amount: z.number().optional().nullable(),
  status: z.number(),
  success_time: z.string().optional().nullable(),
  payurl: z.string().optional().nullable(),
  extend_params: z.string().optional().nullable(),
  product: z.string(),
  product_ref: z.string().optional().nullable(),
  fiat_currency: z.string().optional().nullable(),
  extra: z.any().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a GsPayDepositLogs
// Based on the base schema, omitting generated fields.
export const createGsPayDepositLogsSchema = GsPayDepositLogsSchema.omit({ "id": true, "fee": true, "pay_amount": true, "success_time": true, "payurl": true, "extend_params": true, "product_ref": true, "fiat_currency": true, "extra": true, "created_at": true, "updated_at": true });

// Schema for updating a GsPayDepositLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateGsPayDepositLogsSchema = GsPayDepositLogsSchema.partial().omit({ "id": true });