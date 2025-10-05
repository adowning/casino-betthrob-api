import { z } from 'zod';
import {
  OtpsSchema,
  createOtpsSchema,
  updateOtpsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Otps = z.infer<typeof OtpsSchema>;

// Infer the TypeScript type for the create input
export type CreateOtpsInput = z.infer<typeof createOtpsSchema>;

// Infer the TypeScript type for the update input
export type UpdateOtpsInput = z.infer<typeof updateOtpsSchema>;
