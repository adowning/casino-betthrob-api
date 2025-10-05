import { z } from 'zod';
import {
  TransactionsSchema,
  createTransactionsSchema,
  updateTransactionsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Transactions = z.infer<typeof TransactionsSchema>;

// Infer the TypeScript type for the create input
export type CreateTransactionsInput = z.infer<typeof createTransactionsSchema>;

// Infer the TypeScript type for the update input
export type UpdateTransactionsInput = z.infer<typeof updateTransactionsSchema>;
