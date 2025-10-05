import { z } from 'zod';

// Base schema for Otps (matches Prisma model structure)
export const OtpsSchema = z.object({
  id: z.string(),
  user_id: z.string().optional().nullable(),
  code: z.string(),
  type: z.string(),
  data: z.string(),
  is_expired: z.boolean(),
  expire_time: z.coerce.date(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Otps
// Based on the base schema, omitting generated fields.
export const createOtpsSchema = OtpsSchema.omit({ "id": true, "is_expired": true, "created_at": true, "updated_at": true });

// Schema for updating a Otps
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateOtpsSchema = OtpsSchema.partial().omit({ "id": true });