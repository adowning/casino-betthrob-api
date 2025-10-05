import { z } from 'zod';

// Base schema for Users (matches Prisma model structure)
export const UsersSchema = z.object({
  id: z.string(),
  username: z.string(),
  email: z.string().email({ message: "Invalid email format" }),
  phone: z.string().optional().nullable(),
  first_name: z.string().optional().nullable(),
  last_name: z.string().optional().nullable(),
  currency_id: z.string().optional().nullable(),
  country: z.any().optional().nullable(),
  email_verified: z.boolean(),
  phone_verified: z.boolean(),
  kyc_verified: z.boolean(),
  deposit_count: z.number(),
  currency: z.string(),
  invitor_id: z.string().optional().nullable(),
  invite_code: z.string().optional().nullable(),
  path: z.any(),
  avatar: z.string(),
  status: z.string(),
  role: z.string(),
  password: z.string(),
  referral_init: z.boolean(),
  affiliate_init: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Users
// Based on the base schema, omitting generated fields.
export const createUsersSchema = UsersSchema.omit({ "id": true, "phone": true, "first_name": true, "last_name": true, "email_verified": true, "phone_verified": true, "kyc_verified": true, "deposit_count": true, "path": true, "avatar": true, "status": true, "role": true, "referral_init": true, "affiliate_init": true, "created_at": true, "updated_at": true });

// Schema for updating a Users
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateUsersSchema = UsersSchema.partial().omit({ "id": true });