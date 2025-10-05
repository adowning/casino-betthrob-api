import { z } from 'zod';

// Base schema for VipLevels (matches Prisma model structure)
export const VipLevelsSchema = z.object({
  id: z.string(),
  parent_id: z.string(),
  level_name: z.string(),
  xp: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a VipLevels
// Based on the base schema, omitting generated fields.
export const createVipLevelsSchema = VipLevelsSchema.omit({ "id": true, "created_at": true, "updated_at": true });

// Schema for updating a VipLevels
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateVipLevelsSchema = VipLevelsSchema.partial().omit({ "id": true });