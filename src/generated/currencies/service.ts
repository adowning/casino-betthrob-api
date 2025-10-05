
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { currencies as CurrenciesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createCurrenciesSchema, updateCurrenciesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateCurrenciesInput = z.infer<typeof createCurrenciesSchema>;
type UpdateCurrenciesInput = z.infer<typeof updateCurrenciesSchema>;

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
 * Finds multiple Currencies records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Currencies records.
 */
export const findManyCurrencies = async (c: Context): Promise<CurrenciesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.currencies.findMany();
  } catch (error) {
    console.error('Error fetching Currenciess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Currenciess');
  }
};

/**
 * Creates a new Currencies record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Currencies.
 * @returns A promise resolving to the created Currencies record.
 */
export const createCurrencies = async (
  c: Context, 
  data: CreateCurrenciesInput
): Promise<CurrenciesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.currencies.create({ data });
  } catch (error) {
    console.error('Error creating Currencies:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Currencies');
  }
};

/**
 * Finds a single Currencies record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Currencies to find.
 * @returns A promise resolving to the Currencies record or null if not found.
 */
export const findCurrenciesById = async (
  c: Context, 
  id: string
): Promise<CurrenciesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.currencies.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Currencies by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Currencies by ID');
  }
};

/**
 * Updates a Currencies record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Currencies to update.
 * @param data The data to update the Currencies with.
 * @returns A promise resolving to the updated Currencies record.
 */
export const updateCurrencies = async (
  c: Context, 
  id: string, 
  data: UpdateCurrenciesInput
): Promise<CurrenciesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.currencies.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Currencies ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Currencies');
  }
};

/**
 * Deletes a Currencies record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Currencies to delete.
 * @returns A promise resolving to the deleted Currencies record.
 */
export const deleteCurrencies = async (
  c: Context, 
  id: string
): Promise<CurrenciesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.currencies.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Currencies ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Currencies');
  }
};
