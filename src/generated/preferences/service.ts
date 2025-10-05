
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { preferences as PreferencesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createPreferencesSchema, updatePreferencesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreatePreferencesInput = z.infer<typeof createPreferencesSchema>;
type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;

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
 * Finds multiple Preferences records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Preferences records.
 */
export const findManyPreferences = async (c: Context): Promise<PreferencesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.preferences.findMany();
  } catch (error) {
    console.error('Error fetching Preferencess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Preferencess');
  }
};

/**
 * Creates a new Preferences record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Preferences.
 * @returns A promise resolving to the created Preferences record.
 */
export const createPreferences = async (
  c: Context, 
  data: CreatePreferencesInput
): Promise<PreferencesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.preferences.create({ data });
  } catch (error) {
    console.error('Error creating Preferences:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Preferences');
  }
};

/**
 * Finds a single Preferences record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Preferences to find.
 * @returns A promise resolving to the Preferences record or null if not found.
 */
export const findPreferencesById = async (
  c: Context, 
  id: string
): Promise<PreferencesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.preferences.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Preferences by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Preferences by ID');
  }
};

/**
 * Updates a Preferences record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Preferences to update.
 * @param data The data to update the Preferences with.
 * @returns A promise resolving to the updated Preferences record.
 */
export const updatePreferences = async (
  c: Context, 
  id: string, 
  data: UpdatePreferencesInput
): Promise<PreferencesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.preferences.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Preferences ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Preferences');
  }
};

/**
 * Deletes a Preferences record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Preferences to delete.
 * @returns A promise resolving to the deleted Preferences record.
 */
export const deletePreferences = async (
  c: Context, 
  id: string
): Promise<PreferencesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.preferences.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Preferences ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Preferences');
  }
};
