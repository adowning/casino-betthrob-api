import { z } from 'zod';
import {
  VipSpinRewardsSchema,
  createVipSpinRewardsSchema,
  updateVipSpinRewardsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type VipSpinRewards = z.infer<typeof VipSpinRewardsSchema>;

// Infer the TypeScript type for the create input
export type CreateVipSpinRewardsInput = z.infer<typeof createVipSpinRewardsSchema>;

// Infer the TypeScript type for the update input
export type UpdateVipSpinRewardsInput = z.infer<typeof updateVipSpinRewardsSchema>;
