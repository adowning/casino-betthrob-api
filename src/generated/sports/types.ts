import { z } from 'zod';
import {
  SportsSchema,
  createSportsSchema,
  updateSportsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Sports = z.infer<typeof SportsSchema>;

// Infer the TypeScript type for the create input
export type CreateSportsInput = z.infer<typeof createSportsSchema>;

// Infer the TypeScript type for the update input
export type UpdateSportsInput = z.infer<typeof updateSportsSchema>;
