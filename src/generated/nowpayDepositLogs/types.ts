import { z } from 'zod';
import {
  NowpayDepositLogsSchema,
  createNowpayDepositLogsSchema,
  updateNowpayDepositLogsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type NowpayDepositLogs = z.infer<typeof NowpayDepositLogsSchema>;

// Infer the TypeScript type for the create input
export type CreateNowpayDepositLogsInput = z.infer<typeof createNowpayDepositLogsSchema>;

// Infer the TypeScript type for the update input
export type UpdateNowpayDepositLogsInput = z.infer<typeof updateNowpayDepositLogsSchema>;
