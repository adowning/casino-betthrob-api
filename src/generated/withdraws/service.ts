
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { withdraws as WithdrawsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createWithdrawsSchema, updateWithdrawsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateWithdrawsInput = z.infer<typeof createWithdrawsSchema>;
type UpdateWithdrawsInput = z.infer<typeof updateWithdrawsSchema>;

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
 * Finds multiple Withdraws records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Withdraws records.
 */
export const findManyWithdraws = async (c: Context): Promise<WithdrawsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.withdraws.findMany();
  } catch (error) {
    console.error('Error fetching Withdrawss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Withdrawss');
  }
};

/**
 * Creates a new Withdraws record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Withdraws.
 * @returns A promise resolving to the created Withdraws record.
 */
export const createWithdraws = async (
  c: Context, 
  data: CreateWithdrawsInput
): Promise<WithdrawsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.withdraws.create({ data });
  } catch (error) {
    console.error('Error creating Withdraws:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Withdraws');
  }
};

/**
 * Finds a single Withdraws record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Withdraws to find.
 * @returns A promise resolving to the Withdraws record or null if not found.
 */
export const findWithdrawsById = async (
  c: Context, 
  id: string
): Promise<WithdrawsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.withdraws.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Withdraws by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Withdraws by ID');
  }
};

/**
 * Updates a Withdraws record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Withdraws to update.
 * @param data The data to update the Withdraws with.
 * @returns A promise resolving to the updated Withdraws record.
 */
export const updateWithdraws = async (
  c: Context, 
  id: string, 
  data: UpdateWithdrawsInput
): Promise<WithdrawsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.withdraws.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Withdraws ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Withdraws');
  }
};

/**
 * Deletes a Withdraws record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Withdraws to delete.
 * @returns A promise resolving to the deleted Withdraws record.
 */
export const deleteWithdraws = async (
  c: Context, 
  id: string
): Promise<WithdrawsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.withdraws.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Withdraws ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Withdraws');
  }
};
