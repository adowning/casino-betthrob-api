import { z } from 'zod';

// Base schema for Affiliates (matches Prisma model structure)
export const AffiliatesSchema = z.object({
  id: z.string(),
  username: z.string(),
  first_name: z.string(),
  last_name: z.string(),
  email: z.string().email({ message: "Invalid email format" }),
  referral_code: z.string(),
  parent_id: z.string().optional().nullable(),
  path: z.array(z.string()),
  status: z.string(),
  role: z.string(),
  password: z.string(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Affiliates
// Based on the base schema, omitting generated fields.
export const createAffiliatesSchema = AffiliatesSchema.omit({ "id": true, "path": true, "status": true, "role": true, "created_at": true, "updated_at": true });

// Schema for updating a Affiliates
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateAffiliatesSchema = AffiliatesSchema.partial().omit({ "id": true });