import { z } from 'zod';
import {
  GsPayWithdrawLogsSchema,
  createGsPayWithdrawLogsSchema,
  updateGsPayWithdrawLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type GsPayWithdrawLogs = z.infer<typeof GsPayWithdrawLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateGsPayWithdrawLogsInput = z.infer<typeof createGsPayWithdrawLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateGsPayWithdrawLogsInput = z.infer<typeof updateGsPayWithdrawLogsSchema>;
