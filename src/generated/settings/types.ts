import { z } from 'zod';
import {
  SettingsSchema,
  createSettingsSchema,
  updateSettingsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Settings = z.infer<typeof SettingsSchema>;

// Infer the TypeScript type for the create input
export type CreateSettingsInput = z.infer<typeof createSettingsSchema>;

// Infer the TypeScript type for the update input
export type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;
