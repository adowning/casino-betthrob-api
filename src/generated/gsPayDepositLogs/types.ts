import { z } from 'zod';
import {
  GsPayDepositLogsSchema,
  createGsPayDepositLogsSchema,
  updateGsPayDepositLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type GsPayDepositLogs = z.infer<typeof GsPayDepositLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateGsPayDepositLogsInput = z.infer<typeof createGsPayDepositLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateGsPayDepositLogsInput = z.infer<typeof updateGsPayDepositLogsSchema>;
