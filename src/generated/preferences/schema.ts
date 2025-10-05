import { z } from 'zod';

// Base schema for Preferences (matches Prisma model structure)
export const PreferencesSchema = z.object({
  id: z.string(),
  user_id: z.string(),
  language: z.string(),
  theme: z.string(),
  hide_username: z.boolean(),
  max_bet_alert: z.boolean(),
  deposit_email_notify: z.boolean(),
  withdraw_email_notify: z.boolean(),
  marketing_email_notify: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Preferences
// Based on the base schema, omitting generated fields.
export const createPreferencesSchema = PreferencesSchema.omit({ "id": true, "language": true, "theme": true, "hide_username": true, "max_bet_alert": true, "deposit_email_notify": true, "withdraw_email_notify": true, "marketing_email_notify": true, "created_at": true, "updated_at": true });

// Schema for updating a Preferences
// Based on the base schema, making all fields optional and omitting generated fields.
export const updatePreferencesSchema = PreferencesSchema.partial().omit({ "id": true });