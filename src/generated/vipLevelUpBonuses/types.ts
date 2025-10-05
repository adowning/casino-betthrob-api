import { z } from 'zod';
import {
  VipLevelUpBonusesSchema,
  createVipLevelUpBonusesSchema,
  updateVipLevelUpBonusesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type VipLevelUpBonuses = z.infer<typeof VipLevelUpBonusesSchema>;

// Infer the TypeScript type for the create input
export type CreateVipLevelUpBonusesInput = z.infer<typeof createVipLevelUpBonusesSchema>;

// Infer the TypeScript type for the update input
export type UpdateVipLevelUpBonusesInput = z.infer<typeof updateVipLevelUpBonusesSchema>;
