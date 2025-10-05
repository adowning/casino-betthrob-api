import { z } from 'zod';
import {
  PlayerBonusesSchema,
  createPlayerBonusesSchema,
  updatePlayerBonusesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type PlayerBonuses = z.infer<typeof PlayerBonusesSchema>;

// Infer the TypeScript type for the create input
export type CreatePlayerBonusesInput = z.infer<typeof createPlayerBonusesSchema>;

// Infer the TypeScript type for the update input
export type UpdatePlayerBonusesInput = z.infer<typeof updatePlayerBonusesSchema>;
