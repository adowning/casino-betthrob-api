import { z } from 'zod';

// Base schema for Notifications (matches Prisma model structure)
export const NotificationsSchema = z.object({
  id: z.string(),
  title: z.string(),
  content: z.string(),
  banner: z.string().optional().nullable(),
  link: z.string().optional().nullable(),
  category: z.string(),
  status: z.boolean(),
  viewers: z.array(z.string()),
  deleted: z.array(z.string()),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date()
});

// Schema for creating a Notifications
// Based on the base schema, omitting generated fields.
export const createNotificationsSchema = NotificationsSchema.omit({ "id": true, "banner": true, "link": true, "status": true, "viewers": true, "deleted": true, "created_at": true, "updated_at": true });

// Schema for updating a Notifications
// Based on the base schema, making all fields optional and omitting generated fields.
export const updateNotificationsSchema = NotificationsSchema.partial().omit({ "id": true });