
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { settings as SettingsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createSettingsSchema, updateSettingsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateSettingsInput = z.infer<typeof createSettingsSchema>;
type UpdateSettingsInput = z.infer<typeof updateSettingsSchema>;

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
 * Finds multiple Settings records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Settings records.
 */
export const findManySettings = async (c: Context): Promise<SettingsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.settings.findMany();
  } catch (error) {
    console.error('Error fetching Settingss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Settingss');
  }
};

/**
 * Creates a new Settings record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Settings.
 * @returns A promise resolving to the created Settings record.
 */
export const createSettings = async (
  c: Context, 
  data: CreateSettingsInput
): Promise<SettingsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.settings.create({ data });
  } catch (error) {
    console.error('Error creating Settings:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Settings');
  }
};

/**
 * Finds a single Settings record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Settings to find.
 * @returns A promise resolving to the Settings record or null if not found.
 */
export const findSettingsById = async (
  c: Context, 
  id: string
): Promise<SettingsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.settings.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Settings by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Settings by ID');
  }
};

/**
 * Updates a Settings record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Settings to update.
 * @param data The data to update the Settings with.
 * @returns A promise resolving to the updated Settings record.
 */
export const updateSettings = async (
  c: Context, 
  id: string, 
  data: UpdateSettingsInput
): Promise<SettingsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.settings.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Settings ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Settings');
  }
};

/**
 * Deletes a Settings record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Settings to delete.
 * @returns A promise resolving to the deleted Settings record.
 */
export const deleteSettings = async (
  c: Context, 
  id: string
): Promise<SettingsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.settings.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Settings ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Settings');
  }
};
