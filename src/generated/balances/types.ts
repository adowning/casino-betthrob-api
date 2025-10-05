import { z } from 'zod';
import {
  BalancesSchema,
  createBalancesSchema,
  updateBalancesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Balances = z.infer<typeof BalancesSchema>;

// Infer the TypeScript type for the create input
export type CreateBalancesInput = z.infer<typeof createBalancesSchema>;

// Infer the TypeScript type for the update input
export type UpdateBalancesInput = z.infer<typeof updateBalancesSchema>;
