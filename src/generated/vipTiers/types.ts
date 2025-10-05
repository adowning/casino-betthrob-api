import { z } from 'zod';
import {
  VipTiersSchema,
  createVipTiersSchema,
  updateVipTiersSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type VipTiers = z.infer<typeof VipTiersSchema>;

// Infer the TypeScript type for the create input
export type CreateVipTiersInput = z.infer<typeof createVipTiersSchema>;

// Infer the TypeScript type for the update input
export type UpdateVipTiersInput = z.infer<typeof updateVipTiersSchema>;
