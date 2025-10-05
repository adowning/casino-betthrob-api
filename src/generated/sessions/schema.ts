import { z } from 'zod';

// Base schema for Sessions (matches Prisma model structure)
export const SessionsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  token: z.string(),
  expired_time: z.coerce.date(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Sessions
// Based on the base schema, omitting generated fields.
export const createSessionsSchema = SessionsSchema.omit({ "id": true, "created_at": true, "updated_at": true });

// Schema for updating a Sessions
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateSessionsSchema = SessionsSchema.partial().omit({ "id": true });