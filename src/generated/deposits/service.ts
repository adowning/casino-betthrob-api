
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { deposits as DepositsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createDepositsSchema, updateDepositsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateDepositsInput = z.infer<typeof createDepositsSchema>;
type UpdateDepositsInput = z.infer<typeof updateDepositsSchema>;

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
 * Finds multiple Deposits records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Deposits records.
 */
export const findManyDeposits = async (c: Context): Promise<DepositsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.deposits.findMany();
  } catch (error) {
    console.error('Error fetching Depositss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Depositss');
  }
};

/**
 * Creates a new Deposits record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Deposits.
 * @returns A promise resolving to the created Deposits record.
 */
export const createDeposits = async (
  c: Context, 
  data: CreateDepositsInput
): Promise<DepositsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.deposits.create({ data });
  } catch (error) {
    console.error('Error creating Deposits:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Deposits');
  }
};

/**
 * Finds a single Deposits record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Deposits to find.
 * @returns A promise resolving to the Deposits record or null if not found.
 */
export const findDepositsById = async (
  c: Context, 
  id: string
): Promise<DepositsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.deposits.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Deposits by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Deposits by ID');
  }
};

/**
 * Updates a Deposits record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Deposits to update.
 * @param data The data to update the Deposits with.
 * @returns A promise resolving to the updated Deposits record.
 */
export const updateDeposits = async (
  c: Context, 
  id: string, 
  data: UpdateDepositsInput
): Promise<DepositsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.deposits.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Deposits ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Deposits');
  }
};

/**
 * Deletes a Deposits record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Deposits to delete.
 * @returns A promise resolving to the deleted Deposits record.
 */
export const deleteDeposits = async (
  c: Context, 
  id: string
): Promise<DepositsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.deposits.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Deposits ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Deposits');
  }
};
