import { z } from 'zod';
import {
  NotificationsSchema,
  createNotificationsSchema,
  updateNotificationsSchema,
} from './schema';

// Infer the TypeScript type for the base model
export type Notifications = z.infer<typeof NotificationsSchema>;

// Infer the TypeScript type for the create input
export type CreateNotificationsInput = z.infer<typeof createNotificationsSchema>;

// Infer the TypeScript type for the update input
export type UpdateNotificationsInput = z.infer<typeof updateNotificationsSchema>;
