import { z } from 'zod';
import {
  BonusesSchema,
  createBonusesSchema,
  updateBonusesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Bonuses = z.infer<typeof BonusesSchema>;

// Infer the TypeScript type for the create input
export type CreateBonusesInput = z.infer<typeof createBonusesSchema>;

// Infer the TypeScript type for the update input
export type UpdateBonusesInput = z.infer<typeof updateBonusesSchema>;
