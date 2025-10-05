import { z } from 'zod';
import {
  VipCashbacksSchema,
  createVipCashbacksSchema,
  updateVipCashbacksSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type VipCashbacks = z.infer<typeof VipCashbacksSchema>;

// Infer the TypeScript type for the create input
export type CreateVipCashbacksInput = z.infer<typeof createVipCashbacksSchema>;

// Infer the TypeScript type for the update input
export type UpdateVipCashbacksInput = z.infer<typeof updateVipCashbacksSchema>;
