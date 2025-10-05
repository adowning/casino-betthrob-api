import { z } from 'zod';
import {
  PasswordLogsSchema,
  createPasswordLogsSchema,
  updatePasswordLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type PasswordLogs = z.infer<typeof PasswordLogsSchema>;

// Infer the TypeScript type for the create input
export type CreatePasswordLogsInput = z.infer<typeof createPasswordLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdatePasswordLogsInput = z.infer<typeof updatePasswordLogsSchema>;
