import { z } from 'zod';
import {
  BannersSchema,
  createBannersSchema,
  updateBannersSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Banners = z.infer<typeof BannersSchema>;

// Infer the TypeScript type for the create input
export type CreateBannersInput = z.infer<typeof createBannersSchema>;

// Infer the TypeScript type for the update input
export type UpdateBannersInput = z.infer<typeof updateBannersSchema>;
