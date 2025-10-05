import { z } from 'zod';
import {
  NowpayCurrenciesSchema,
  createNowpayCurrenciesSchema,
  updateNowpayCurrenciesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type NowpayCurrencies = z.infer<typeof NowpayCurrenciesSchema>;

// Infer the TypeScript type for the create input
export type CreateNowpayCurrenciesInput = z.infer<typeof createNowpayCurrenciesSchema>;

// Infer the TypeScript type for the update input
export type UpdateNowpayCurrenciesInput = z.infer<typeof updateNowpayCurrenciesSchema>;
