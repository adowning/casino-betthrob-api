import { z } from 'zod';
import {
  GamesSchema,
  createGamesSchema,
  updateGamesSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Games = z.infer<typeof GamesSchema>;

// Infer the TypeScript type for the create input
export type CreateGamesInput = z.infer<typeof createGamesSchema>;

// Infer the TypeScript type for the update input
export type UpdateGamesInput = z.infer<typeof updateGamesSchema>;
