import { z } from 'zod';
import {
  AgPayinLogsSchema,
  createAgPayinLogsSchema,
  updateAgPayinLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AgPayinLogs = z.infer<typeof AgPayinLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateAgPayinLogsInput = z.infer<typeof createAgPayinLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateAgPayinLogsInput = z.infer<typeof updateAgPayinLogsSchema>;
