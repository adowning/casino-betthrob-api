import { z } from 'zod';

// Base schema for Kycs (matches Prisma model structure)
export const KycsSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  front_img: z.string(),
  back_img: z.string().optional().nullable(),
  type: z.string().optional().nullable(),
  status: z.string(),
  reason: z.string().optional().nullable(),
  country: z.any().optional().nullable(),
  action_date: z.coerce.date().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Kycs
// Based on the base schema, omitting generated fields.
export const createKycsSchema = KycsSchema.omit({ "id": true, "back_img": true, "type": true, "status": true, "reason": true, "created_at": true, "updated_at": true });

// Schema for updating a Kycs
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateKycsSchema = KycsSchema.partial().omit({ "id": true });