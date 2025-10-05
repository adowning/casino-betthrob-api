
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { sports as SportsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createSportsSchema, updateSportsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateSportsInput = z.infer<typeof createSportsSchema>;
type UpdateSportsInput = z.infer<typeof updateSportsSchema>;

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
 * Finds multiple Sports records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Sports records.
 */
export const findManySports = async (c: Context): Promise<SportsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.sports.findMany();
  } catch (error) {
    console.error('Error fetching Sportss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Sportss');
  }
};

/**
 * Creates a new Sports record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Sports.
 * @returns A promise resolving to the created Sports record.
 */
export const createSports = async (
  c: Context, 
  data: CreateSportsInput
): Promise<SportsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.sports.create({ data });
  } catch (error) {
    console.error('Error creating Sports:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Sports');
  }
};

/**
 * Finds a single Sports record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Sports to find.
 * @returns A promise resolving to the Sports record or null if not found.
 */
export const findSportsById = async (
  c: Context, 
  id: string
): Promise<SportsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.sports.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Sports by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Sports by ID');
  }
};

/**
 * Updates a Sports record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Sports to update.
 * @param data The data to update the Sports with.
 * @returns A promise resolving to the updated Sports record.
 */
export const updateSports = async (
  c: Context, 
  id: string, 
  data: UpdateSportsInput
): Promise<SportsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.sports.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Sports ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Sports');
  }
};

/**
 * Deletes a Sports record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Sports to delete.
 * @returns A promise resolving to the deleted Sports record.
 */
export const deleteSports = async (
  c: Context, 
  id: string
): Promise<SportsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.sports.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Sports ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Sports');
  }
};
