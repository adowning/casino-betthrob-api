import { z } from 'zod';
import {
  WithdrawsSchema,
  createWithdrawsSchema,
  updateWithdrawsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Withdraws = z.infer<typeof WithdrawsSchema>;

// Infer the TypeScript type for the create input
export type CreateWithdrawsInput = z.infer<typeof createWithdrawsSchema>;

// Infer the TypeScript type for the update input
export type UpdateWithdrawsInput = z.infer<typeof updateWithdrawsSchema>;
