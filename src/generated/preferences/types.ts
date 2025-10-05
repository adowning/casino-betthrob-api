import { z } from 'zod';
import {
  PreferencesSchema,
  createPreferencesSchema,
  updatePreferencesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Preferences = z.infer<typeof PreferencesSchema>;

// Infer the TypeScript type for the create input
export type CreatePreferencesInput = z.infer<typeof createPreferencesSchema>;

// Infer the TypeScript type for the update input
export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
