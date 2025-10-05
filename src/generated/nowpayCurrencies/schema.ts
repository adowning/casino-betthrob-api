import { z } from 'zod';

// Base schema for NowpayCurrencies (matches Prisma model structure)
export const NowpayCurrenciesSchema = z.object({
  id: z.number(),
  code: z.string(),
  name: z.string(),
  enable: z.boolean(),
  common: z.boolean(),
  wallet_regex: z.string(),
  priority: z.number(),
  extra_id_exists: z.boolean(),
  extra_id_regex: z.string().optional().nullable(),
  logo_url: z.string(),
  track: z.boolean(),
  cg_id: z.string(),
  is_maxlimit: z.boolean(),
  with_code: z.boolean(),
  with_name: z.boolean(),
  with_cgId: z.boolean(),
  status: z.boolean(),
  rate_code: z.string().optional().nullable(),
  network: z.string().optional().nullable(),
  usd: z.number().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a NowpayCurrencies
// Based on the base schema, omitting generated fields.
export const createNowpayCurrenciesSchema = NowpayCurrenciesSchema.omit({ "common": true, "extra_id_regex": true, "with_code": true, "with_name": true, "with_cgId": true, "status": true, "rate_code": true, "network": true, "usd": true, "created_at": true, "updated_at": true });

// Schema for updating a NowpayCurrencies
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateNowpayCurrenciesSchema = NowpayCurrenciesSchema.partial().omit({ "id": true });