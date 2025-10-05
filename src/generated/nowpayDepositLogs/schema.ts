import { z } from 'zod';

// Base schema for NowpayDepositLogs (matches Prisma model structure)
export const NowpayDepositLogsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  deposit_id: z.string(),
  payment_id: z.string(),
  payment_status: z.string(),
  pay_address: z.string(),
  price_amount: z.number(),
  price_currency: z.string(),
  pay_amount: z.number(),
  amount_received: z.number(),
  pay_currency: z.string(),
  order_id: z.string(),
  order_description: z.string(),
  purchase_id: z.string(),
  payin_extra_id: z.string().optional().nullable(),
  ipn_callback_url: z.string(),
  customer_email: z.string().email({ message: "Invalid email format" }).optional().nullable(),
  smart_contract: z.string().optional().nullable(),
  network: z.string().optional().nullable(),
  network_precision: z.string().optional().nullable(),
  time_limit: z.string().optional().nullable(),
  expiration_estimate_date: z.string(),
  valid_until: z.string(),
  burning_percent: z.string().optional().nullable(),
  is_fixed_rate: z.boolean(),
  is_fee_paid_by_user: z.boolean(),
  type: z.string(),
  product: z.string(),
  origin_ip: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a NowpayDepositLogs
// Based on the base schema, omitting generated fields.
export const createNowpayDepositLogsSchema = NowpayDepositLogsSchema.omit({ "id": true, "payin_extra_id": true, "customer_email": true, "smart_contract": true, "network": true, "network_precision": true, "time_limit": true, "burning_percent": true, "created_at": true, "updated_at": true });

// Schema for updating a NowpayDepositLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateNowpayDepositLogsSchema = NowpayDepositLogsSchema.partial().omit({ "id": true });