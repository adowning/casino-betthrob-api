
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { games as GamesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createGamesSchema, updateGamesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateGamesInput = z.infer<typeof createGamesSchema>;
type UpdateGamesInput = z.infer<typeof updateGamesSchema>;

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
 * Finds multiple Games records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Games records.
 */
export const findManyGames = async (c: Context): Promise<GamesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.games.findMany();
  } catch (error) {
    console.error('Error fetching Gamess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Gamess');
  }
};

/**
 * Creates a new Games record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Games.
 * @returns A promise resolving to the created Games record.
 */
export const createGames = async (
  c: Context, 
  data: CreateGamesInput
): Promise<GamesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.games.create({ data });
  } catch (error) {
    console.error('Error creating Games:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Games');
  }
};

/**
 * Finds a single Games record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Games to find.
 * @returns A promise resolving to the Games record or null if not found.
 */
export const findGamesById = async (
  c: Context, 
  id: string
): Promise<GamesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.games.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Games by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Games by ID');
  }
};

/**
 * Updates a Games record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Games to update.
 * @param data The data to update the Games with.
 * @returns A promise resolving to the updated Games record.
 */
export const updateGames = async (
  c: Context, 
  id: string, 
  data: UpdateGamesInput
): Promise<GamesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.games.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Games ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Games');
  }
};

/**
 * Deletes a Games record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Games to delete.
 * @returns A promise resolving to the deleted Games record.
 */
export const deleteGames = async (
  c: Context, 
  id: string
): Promise<GamesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.games.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Games ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Games');
  }
};
