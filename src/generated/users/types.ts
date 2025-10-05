import { z } from 'zod';
import {
  UsersSchema,
  createUsersSchema,
  updateUsersSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Users = z.infer<typeof UsersSchema>;

// Infer the TypeScript type for the create input
export type CreateUsersInput = z.infer<typeof createUsersSchema>;

// Infer the TypeScript type for the update input
export type UpdateUsersInput = z.infer<typeof updateUsersSchema>;
