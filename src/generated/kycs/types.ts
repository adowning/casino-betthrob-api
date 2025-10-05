import { z } from 'zod';
import {
  KycsSchema,
  createKycsSchema,
  updateKycsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Kycs = z.infer<typeof KycsSchema>;

// Infer the TypeScript type for the create input
export type CreateKycsInput = z.infer<typeof createKycsSchema>;

// Infer the TypeScript type for the update input
export type UpdateKycsInput = z.infer<typeof updateKycsSchema>;
