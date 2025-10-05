
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { notifications as NotificationsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createNotificationsSchema, updateNotificationsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateNotificationsInput = z.infer<typeof createNotificationsSchema>;
type UpdateNotificationsInput = z.infer<typeof updateNotificationsSchema>;

/**
 * Helper function to extract Prisma client from context with error handling
 */
const getPrismaClient = (c: Context): PrismaClient => {
  const prisma = c.get('prisma');
  if (!prisma) {
    throw new Error('Prisma client not found in context. Make sure to use the prismaMiddleware.');
  }
  return prisma;
};

/**
 * Finds multiple Notifications records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Notifications records.
 */
export const findManyNotifications = async (c: Context): Promise<NotificationsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.notifications.findMany();
  } catch (error) {
    console.error('Error fetching Notificationss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Notificationss');
  }
};

/**
 * Creates a new Notifications record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Notifications.
 * @returns A promise resolving to the created Notifications record.
 */
export const createNotifications = async (
  c: Context, 
  data: CreateNotificationsInput
): Promise<NotificationsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.notifications.create({ data });
  } catch (error) {
    console.error('Error creating Notifications:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Notifications');
  }
};

/**
 * Finds a single Notifications record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Notifications to find.
 * @returns A promise resolving to the Notifications record or null if not found.
 */
export const findNotificationsById = async (
  c: Context, 
  id: string
): Promise<NotificationsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.notifications.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Notifications by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Notifications by ID');
  }
};

/**
 * Updates a Notifications record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Notifications to update.
 * @param data The data to update the Notifications with.
 * @returns A promise resolving to the updated Notifications record.
 */
export const updateNotifications = async (
  c: Context, 
  id: string, 
  data: UpdateNotificationsInput
): Promise<NotificationsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.notifications.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Notifications ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Notifications');
  }
};

/**
 * Deletes a Notifications record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Notifications to delete.
 * @returns A promise resolving to the deleted Notifications record.
 */
export const deleteNotifications = async (
  c: Context, 
  id: string
): Promise<NotificationsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.notifications.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Notifications ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Notifications');
  }
};
