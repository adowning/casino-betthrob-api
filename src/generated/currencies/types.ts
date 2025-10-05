import { z } from 'zod';
import {
  CurrenciesSchema,
  createCurrenciesSchema,
  updateCurrenciesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Currencies = z.infer<typeof CurrenciesSchema>;

// Infer the TypeScript type for the create input
export type CreateCurrenciesInput = z.infer<typeof createCurrenciesSchema>;

// Infer the TypeScript type for the update input
export type UpdateCurrenciesInput = z.infer<typeof updateCurrenciesSchema>;
