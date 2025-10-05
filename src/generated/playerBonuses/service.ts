
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { player_bonuses as PlayerBonusesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createPlayerBonusesSchema, updatePlayerBonusesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreatePlayerBonusesInput = z.infer<typeof createPlayerBonusesSchema>;
type UpdatePlayerBonusesInput = z.infer<typeof updatePlayerBonusesSchema>;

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
 * Finds multiple PlayerBonuses records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of PlayerBonuses records.
 */
export const findManyPlayerBonuses = async (c: Context): Promise<PlayerBonusesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.player_bonuses.findMany();
  } catch (error) {
    console.error('Error fetching PlayerBonusess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch PlayerBonusess');
  }
};

/**
 * Creates a new PlayerBonuses record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new PlayerBonuses.
 * @returns A promise resolving to the created PlayerBonuses record.
 */
export const createPlayerBonuses = async (
  c: Context, 
  data: CreatePlayerBonusesInput
): Promise<PlayerBonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.player_bonuses.create({ data });
  } catch (error) {
    console.error('Error creating PlayerBonuses:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create PlayerBonuses');
  }
};

/**
 * Finds a single PlayerBonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the PlayerBonuses to find.
 * @returns A promise resolving to the PlayerBonuses record or null if not found.
 */
export const findPlayerBonusesById = async (
  c: Context, 
  id: string
): Promise<PlayerBonusesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.player_bonuses.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching PlayerBonuses by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch PlayerBonuses by ID');
  }
};

/**
 * Updates a PlayerBonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the PlayerBonuses to update.
 * @param data The data to update the PlayerBonuses with.
 * @returns A promise resolving to the updated PlayerBonuses record.
 */
export const updatePlayerBonuses = async (
  c: Context, 
  id: string, 
  data: UpdatePlayerBonusesInput
): Promise<PlayerBonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.player_bonuses.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating PlayerBonuses ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update PlayerBonuses');
  }
};

/**
 * Deletes a PlayerBonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the PlayerBonuses to delete.
 * @returns A promise resolving to the deleted PlayerBonuses record.
 */
export const deletePlayerBonuses = async (
  c: Context, 
  id: string
): Promise<PlayerBonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.player_bonuses.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting PlayerBonuses ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete PlayerBonuses');
  }
};
