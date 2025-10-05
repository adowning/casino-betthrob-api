import { z } from 'zod';
import {
  VipLevelsSchema,
  createVipLevelsSchema,
  updateVipLevelsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type VipLevels = z.infer<typeof VipLevelsSchema>;

// Infer the TypeScript type for the create input
export type CreateVipLevelsInput = z.infer<typeof createVipLevelsSchema>;

// Infer the TypeScript type for the update input
export type UpdateVipLevelsInput = z.infer<typeof updateVipLevelsSchema>;
