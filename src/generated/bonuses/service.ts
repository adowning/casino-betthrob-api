
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { bonuses as BonusesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createBonusesSchema, updateBonusesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateBonusesInput = z.infer<typeof createBonusesSchema>;
type UpdateBonusesInput = z.infer<typeof updateBonusesSchema>;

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
 * Finds multiple Bonuses records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Bonuses records.
 */
export const findManyBonuses = async (c: Context): Promise<BonusesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.bonuses.findMany();
  } catch (error) {
    console.error('Error fetching Bonusess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Bonusess');
  }
};

/**
 * Creates a new Bonuses record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Bonuses.
 * @returns A promise resolving to the created Bonuses record.
 */
export const createBonuses = async (
  c: Context, 
  data: CreateBonusesInput
): Promise<BonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.bonuses.create({ data });
  } catch (error) {
    console.error('Error creating Bonuses:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Bonuses');
  }
};

/**
 * Finds a single Bonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Bonuses to find.
 * @returns A promise resolving to the Bonuses record or null if not found.
 */
export const findBonusesById = async (
  c: Context, 
  id: string
): Promise<BonusesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.bonuses.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Bonuses by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Bonuses by ID');
  }
};

/**
 * Updates a Bonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Bonuses to update.
 * @param data The data to update the Bonuses with.
 * @returns A promise resolving to the updated Bonuses record.
 */
export const updateBonuses = async (
  c: Context, 
  id: string, 
  data: UpdateBonusesInput
): Promise<BonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.bonuses.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Bonuses ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Bonuses');
  }
};

/**
 * Deletes a Bonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Bonuses to delete.
 * @returns A promise resolving to the deleted Bonuses record.
 */
export const deleteBonuses = async (
  c: Context, 
  id: string
): Promise<BonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.bonuses.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Bonuses ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Bonuses');
  }
};
