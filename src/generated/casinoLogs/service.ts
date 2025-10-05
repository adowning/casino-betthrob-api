
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { casino_logs as CasinoLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createCasinoLogsSchema, updateCasinoLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateCasinoLogsInput = z.infer<typeof createCasinoLogsSchema>;
type UpdateCasinoLogsInput = z.infer<typeof updateCasinoLogsSchema>;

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
 * Finds multiple CasinoLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of CasinoLogs records.
 */
export const findManyCasinoLogs = async (c: Context): Promise<CasinoLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.casino_logs.findMany();
  } catch (error) {
    console.error('Error fetching CasinoLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch CasinoLogss');
  }
};

/**
 * Creates a new CasinoLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new CasinoLogs.
 * @returns A promise resolving to the created CasinoLogs record.
 */
export const createCasinoLogs = async (
  c: Context, 
  data: CreateCasinoLogsInput
): Promise<CasinoLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.casino_logs.create({ data });
  } catch (error) {
    console.error('Error creating CasinoLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create CasinoLogs');
  }
};

/**
 * Finds a single CasinoLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the CasinoLogs to find.
 * @returns A promise resolving to the CasinoLogs record or null if not found.
 */
export const findCasinoLogsById = async (
  c: Context, 
  id: string
): Promise<CasinoLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.casino_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching CasinoLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch CasinoLogs by ID');
  }
};

/**
 * Updates a CasinoLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the CasinoLogs to update.
 * @param data The data to update the CasinoLogs with.
 * @returns A promise resolving to the updated CasinoLogs record.
 */
export const updateCasinoLogs = async (
  c: Context, 
  id: string, 
  data: UpdateCasinoLogsInput
): Promise<CasinoLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.casino_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating CasinoLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update CasinoLogs');
  }
};

/**
 * Deletes a CasinoLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the CasinoLogs to delete.
 * @returns A promise resolving to the deleted CasinoLogs record.
 */
export const deleteCasinoLogs = async (
  c: Context, 
  id: string
): Promise<CasinoLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.casino_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting CasinoLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete CasinoLogs');
  }
};
