import { z } from 'zod';
import {
  CasinoLogsSchema,
  createCasinoLogsSchema,
  updateCasinoLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type CasinoLogs = z.infer<typeof CasinoLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateCasinoLogsInput = z.infer<typeof createCasinoLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateCasinoLogsInput = z.infer<typeof updateCasinoLogsSchema>;
