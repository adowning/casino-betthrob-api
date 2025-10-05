import { z } from 'zod';

// Base schema for AgCategories (matches Prisma model structure)
export const AgCategoriesSchema = z.object({
  id: z.string(),
  category_name: z.string(),
  category_code: z.string(),
  status: z.string().optional().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a AgCategories
// Based on the base schema, omitting generated fields.
export const createAgCategoriesSchema = AgCategoriesSchema.omit({ "id": true, "status": true, "created_at": true, "updated_at": true });

// Schema for updating a AgCategories
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAgCategoriesSchema = AgCategoriesSchema.partial().omit({ "id": true });