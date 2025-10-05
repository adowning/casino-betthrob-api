import { z } from 'zod';
import {
  SessionsSchema,
  createSessionsSchema,
  updateSessionsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Sessions = z.infer<typeof SessionsSchema>;

// Infer the TypeScript type for the create input
export type CreateSessionsInput = z.infer<typeof createSessionsSchema>;

// Infer the TypeScript type for the update input
export type UpdateSessionsInput = z.infer<typeof updateSessionsSchema>;
