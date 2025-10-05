
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { transactions as TransactionsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createTransactionsSchema, updateTransactionsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateTransactionsInput = z.infer<typeof createTransactionsSchema>;
type UpdateTransactionsInput = z.infer<typeof updateTransactionsSchema>;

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
 * Finds multiple Transactions records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Transactions records.
 */
export const findManyTransactions = async (c: Context): Promise<TransactionsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.transactions.findMany();
  } catch (error) {
    console.error('Error fetching Transactionss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Transactionss');
  }
};

/**
 * Creates a new Transactions record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Transactions.
 * @returns A promise resolving to the created Transactions record.
 */
export const createTransactions = async (
  c: Context, 
  data: CreateTransactionsInput
): Promise<TransactionsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.transactions.create({ data });
  } catch (error) {
    console.error('Error creating Transactions:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Transactions');
  }
};

/**
 * Finds a single Transactions record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Transactions to find.
 * @returns A promise resolving to the Transactions record or null if not found.
 */
export const findTransactionsById = async (
  c: Context, 
  id: string
): Promise<TransactionsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.transactions.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Transactions by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Transactions by ID');
  }
};

/**
 * Updates a Transactions record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Transactions to update.
 * @param data The data to update the Transactions with.
 * @returns A promise resolving to the updated Transactions record.
 */
export const updateTransactions = async (
  c: Context, 
  id: string, 
  data: UpdateTransactionsInput
): Promise<TransactionsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.transactions.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Transactions ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Transactions');
  }
};

/**
 * Deletes a Transactions record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Transactions to delete.
 * @returns A promise resolving to the deleted Transactions record.
 */
export const deleteTransactions = async (
  c: Context, 
  id: string
): Promise<TransactionsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.transactions.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Transactions ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Transactions');
  }
};
