import { z } from 'zod';
import {
  AuthLogsSchema,
  createAuthLogsSchema,
  updateAuthLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AuthLogs = z.infer<typeof AuthLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateAuthLogsInput = z.infer<typeof createAuthLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateAuthLogsInput = z.infer<typeof updateAuthLogsSchema>;
