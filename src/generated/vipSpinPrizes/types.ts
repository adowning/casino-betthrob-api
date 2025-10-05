import { z } from 'zod';
import {
  VipSpinPrizesSchema,
  createVipSpinPrizesSchema,
  updateVipSpinPrizesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type VipSpinPrizes = z.infer<typeof VipSpinPrizesSchema>;

// Infer the TypeScript type for the create input
export type CreateVipSpinPrizesInput = z.infer<typeof createVipSpinPrizesSchema>;

// Infer the TypeScript type for the update input
export type UpdateVipSpinPrizesInput = z.infer<typeof updateVipSpinPrizesSchema>;
