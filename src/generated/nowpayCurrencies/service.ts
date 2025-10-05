
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { nowpay_currencies as NowpayCurrenciesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createNowpayCurrenciesSchema, updateNowpayCurrenciesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateNowpayCurrenciesInput = z.infer<typeof createNowpayCurrenciesSchema>;
type UpdateNowpayCurrenciesInput = z.infer<typeof updateNowpayCurrenciesSchema>;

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
 * Finds multiple NowpayCurrencies records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of NowpayCurrencies records.
 */
export const findManyNowpayCurrencies = async (c: Context): Promise<NowpayCurrenciesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.nowpay_currencies.findMany();
  } catch (error) {
    console.error('Error fetching NowpayCurrenciess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch NowpayCurrenciess');
  }
};

/**
 * Creates a new NowpayCurrencies record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new NowpayCurrencies.
 * @returns A promise resolving to the created NowpayCurrencies record.
 */
export const createNowpayCurrencies = async (
  c: Context, 
  data: CreateNowpayCurrenciesInput
): Promise<NowpayCurrenciesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.nowpay_currencies.create({ data });
  } catch (error) {
    console.error('Error creating NowpayCurrencies:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create NowpayCurrencies');
  }
};

/**
 * Finds a single NowpayCurrencies record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the NowpayCurrencies to find.
 * @returns A promise resolving to the NowpayCurrencies record or null if not found.
 */
export const findNowpayCurrenciesById = async (
  c: Context, 
  id: number
): Promise<NowpayCurrenciesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.nowpay_currencies.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching NowpayCurrencies by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch NowpayCurrencies by ID');
  }
};

/**
 * Updates a NowpayCurrencies record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the NowpayCurrencies to update.
 * @param data The data to update the NowpayCurrencies with.
 * @returns A promise resolving to the updated NowpayCurrencies record.
 */
export const updateNowpayCurrencies = async (
  c: Context, 
  id: number, 
  data: UpdateNowpayCurrenciesInput
): Promise<NowpayCurrenciesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.nowpay_currencies.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating NowpayCurrencies ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update NowpayCurrencies');
  }
};

/**
 * Deletes a NowpayCurrencies record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the NowpayCurrencies to delete.
 * @returns A promise resolving to the deleted NowpayCurrencies record.
 */
export const deleteNowpayCurrencies = async (
  c: Context, 
  id: number
): Promise<NowpayCurrenciesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.nowpay_currencies.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting NowpayCurrencies ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete NowpayCurrencies');
  }
};
