
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { balances as BalancesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createBalancesSchema, updateBalancesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateBalancesInput = z.infer<typeof createBalancesSchema>;
type UpdateBalancesInput = z.infer<typeof updateBalancesSchema>;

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
 * Finds multiple Balances records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Balances records.
 */
export const findManyBalances = async (c: Context): Promise<BalancesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.balances.findMany();
  } catch (error) {
    console.error('Error fetching Balancess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Balancess');
  }
};

/**
 * Creates a new Balances record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Balances.
 * @returns A promise resolving to the created Balances record.
 */
export const createBalances = async (
  c: Context, 
  data: CreateBalancesInput
): Promise<BalancesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.balances.create({ data });
  } catch (error) {
    console.error('Error creating Balances:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Balances');
  }
};

/**
 * Finds a single Balances record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Balances to find.
 * @returns A promise resolving to the Balances record or null if not found.
 */
export const findBalancesById = async (
  c: Context, 
  id: string
): Promise<BalancesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.balances.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Balances by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Balances by ID');
  }
};

/**
 * Updates a Balances record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Balances to update.
 * @param data The data to update the Balances with.
 * @returns A promise resolving to the updated Balances record.
 */
export const updateBalances = async (
  c: Context, 
  id: string, 
  data: UpdateBalancesInput
): Promise<BalancesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.balances.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Balances ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Balances');
  }
};

/**
 * Deletes a Balances record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Balances to delete.
 * @returns A promise resolving to the deleted Balances record.
 */
export const deleteBalances = async (
  c: Context, 
  id: string
): Promise<BalancesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.balances.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Balances ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Balances');
  }
};
