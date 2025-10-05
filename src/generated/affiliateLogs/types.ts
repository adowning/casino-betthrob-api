import { z } from 'zod';
import {
  AffiliateLogsSchema,
  createAffiliateLogsSchema,
  updateAffiliateLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AffiliateLogs = z.infer<typeof AffiliateLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateAffiliateLogsInput = z.infer<typeof createAffiliateLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateAffiliateLogsInput = z.infer<typeof updateAffiliateLogsSchema>;
