import { z } from 'zod';
import {
  AgLogsSchema,
  createAgLogsSchema,
  updateAgLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AgLogs = z.infer<typeof AgLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateAgLogsInput = z.infer<typeof createAgLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateAgLogsInput = z.infer<typeof updateAgLogsSchema>;
