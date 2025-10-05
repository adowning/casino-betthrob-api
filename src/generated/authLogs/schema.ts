import { z } from 'zod';

// Base schema for AuthLogs (matches Prisma model structure)
export const AuthLogsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  ip: z.string().optional().nullable(),
  user_agent: z.string(),
  device: z.string(),
  os: z.string(),
  browser: z.string(),
  end_reason: z.string().optional().nullable(),
  is_live: z.boolean(),
  country: z.any().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AuthLogs
// Based on the base schema, omitting generated fields.
export const createAuthLogsSchema = AuthLogsSchema.omit({ "id": true, "ip": true, "os": true, "browser": true, "end_reason": true, "is_live": true, "created_at": true, "updated_at": true });

// Schema for updating a AuthLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAuthLogsSchema = AuthLogsSchema.partial().omit({ "id": true });