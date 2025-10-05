import { z } from 'zod';
import {
  AgCategoriesSchema,
  createAgCategoriesSchema,
  updateAgCategoriesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AgCategories = z.infer<typeof AgCategoriesSchema>;

// Infer the TypeScript type for the create input
export type CreateAgCategoriesInput = z.infer<typeof createAgCategoriesSchema>;

// Infer the TypeScript type for the update input
export type UpdateAgCategoriesInput = z.infer<typeof updateAgCategoriesSchema>;
