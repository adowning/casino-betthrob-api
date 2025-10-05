import { z } from 'zod';

// Base schema for PasswordLogs (matches Prisma model structure)
export const PasswordLogsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  actor_id: z.string(),
  ip: z.string().optional().nullable(),
  user_agent: z.string(),
  device: z.string(),
  os: z.string(),
  browser: z.string(),
  country: z.any().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a PasswordLogs
// Based on the base schema, omitting generated fields.
export const createPasswordLogsSchema = PasswordLogsSchema.omit({ "id": true, "ip": true, "os": true, "browser": true, "created_at": true, "updated_at": true });

// Schema for updating a PasswordLogs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updatePasswordLogsSchema = PasswordLogsSchema.partial().omit({ "id": true });