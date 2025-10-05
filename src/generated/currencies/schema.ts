import { z } from 'zod';

// Base schema for Currencies (matches Prisma model structure)
export const CurrenciesSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  symbol: z.string().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Currencies
// Based on the base schema, omitting generated fields.
export const createCurrenciesSchema = CurrenciesSchema.omit({ "id": true, "created_at": true, "updated_at": true });

// Schema for updating a Currencies
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateCurrenciesSchema = CurrenciesSchema.partial().omit({ "id": true });