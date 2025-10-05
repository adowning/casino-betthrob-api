import { z } from 'zod';
import {
  DepositsSchema,
  createDepositsSchema,
  updateDepositsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Deposits = z.infer<typeof DepositsSchema>;

// Infer the TypeScript type for the create input
export type CreateDepositsInput = z.infer<typeof createDepositsSchema>;

// Infer the TypeScript type for the update input
export type UpdateDepositsInput = z.infer<typeof updateDepositsSchema>;
