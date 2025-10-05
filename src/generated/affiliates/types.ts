import { z } from 'zod';
import {
  AffiliatesSchema,
  createAffiliatesSchema,
  updateAffiliatesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Affiliates = z.infer<typeof AffiliatesSchema>;

// Infer the TypeScript type for the create input
export type CreateAffiliatesInput = z.infer<typeof createAffiliatesSchema>;

// Infer the TypeScript type for the update input
export type UpdateAffiliatesInput = z.infer<typeof updateAffiliatesSchema>;
