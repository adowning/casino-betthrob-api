
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { ag_games as AgGamesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAgGamesSchema, updateAgGamesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAgGamesInput = z.infer<typeof createAgGamesSchema>;
type UpdateAgGamesInput = z.infer<typeof updateAgGamesSchema>;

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
 * Finds multiple AgGames records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AgGames records.
 */
export const findManyAgGames = async (c: Context): Promise<AgGamesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_games.findMany();
  } catch (error) {
    console.error('Error fetching AgGamess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgGamess');
  }
};

/**
 * Creates a new AgGames record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AgGames.
 * @returns A promise resolving to the created AgGames record.
 */
export const createAgGames = async (
  c: Context, 
  data: CreateAgGamesInput
): Promise<AgGamesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_games.create({ data });
  } catch (error) {
    console.error('Error creating AgGames:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AgGames');
  }
};

/**
 * Finds a single AgGames record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgGames to find.
 * @returns A promise resolving to the AgGames record or null if not found.
 */
export const findAgGamesById = async (
  c: Context, 
  id: string
): Promise<AgGamesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_games.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AgGames by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgGames by ID');
  }
};

/**
 * Updates a AgGames record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgGames to update.
 * @param data The data to update the AgGames with.
 * @returns A promise resolving to the updated AgGames record.
 */
export const updateAgGames = async (
  c: Context, 
  id: string, 
  data: UpdateAgGamesInput
): Promise<AgGamesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_games.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AgGames ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AgGames');
  }
};

/**
 * Deletes a AgGames record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgGames to delete.
 * @returns A promise resolving to the deleted AgGames record.
 */
export const deleteAgGames = async (
  c: Context, 
  id: string
): Promise<AgGamesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_games.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AgGames ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AgGames');
  }
};
