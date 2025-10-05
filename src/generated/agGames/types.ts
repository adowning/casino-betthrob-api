import { z } from 'zod';
import {
  AgGamesSchema,
  createAgGamesSchema,
  updateAgGamesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type AgGames = z.infer<typeof AgGamesSchema>;

// Infer the TypeScript type for the create input
export type CreateAgGamesInput = z.infer<typeof createAgGamesSchema>;

// Infer the TypeScript type for the update input
export type UpdateAgGamesInput = z.infer<typeof updateAgGamesSchema>;
