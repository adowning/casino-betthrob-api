import { z } from 'zod';
import {
  ProvidersSchema,
  createProvidersSchema,
  updateProvidersSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Providers = z.infer<typeof ProvidersSchema>;

// Infer the TypeScript type for the create input
export type CreateProvidersInput = z.infer<typeof createProvidersSchema>;

// Infer the TypeScript type for the update input
export type UpdateProvidersInput = z.infer<typeof updateProvidersSchema>;
