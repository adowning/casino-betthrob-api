import { z } from 'zod';
import {
  ReferralCodesSchema,
  createReferralCodesSchema,
  updateReferralCodesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type ReferralCodes = z.infer<typeof ReferralCodesSchema>;

// Infer the TypeScript type for the create input
export type CreateReferralCodesInput = z.infer<typeof createReferralCodesSchema>;

// Infer the TypeScript type for the update input
export type UpdateReferralCodesInput = z.infer<typeof updateReferralCodesSchema>;
