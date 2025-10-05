import { z } from 'zod';
import {
  AgPayoutLogsSchema,
  createAgPayoutLogsSchema,
  updateAgPayoutLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AgPayoutLogs = z.infer<typeof AgPayoutLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateAgPayoutLogsInput = z.infer<typeof createAgPayoutLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateAgPayoutLogsInput = z.infer<typeof updateAgPayoutLogsSchema>;
