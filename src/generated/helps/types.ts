import { z } from 'zod';
import {
  HelpsSchema,
  createHelpsSchema,
  updateHelpsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Helps = z.infer<typeof HelpsSchema>;

// Infer the TypeScript type for the create input
export type CreateHelpsInput = z.infer<typeof createHelpsSchema>;

// Infer the TypeScript type for the update input
export type UpdateHelpsInput = z.infer<typeof updateHelpsSchema>;
