
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { gs_pay_deposit_logs as GsPayDepositLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createGsPayDepositLogsSchema, updateGsPayDepositLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateGsPayDepositLogsInput = z.infer<typeof createGsPayDepositLogsSchema>;
type UpdateGsPayDepositLogsInput = z.infer<typeof updateGsPayDepositLogsSchema>;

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
 * Finds multiple GsPayDepositLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of GsPayDepositLogs records.
 */
export const findManyGsPayDepositLogs = async (c: Context): Promise<GsPayDepositLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.gs_pay_deposit_logs.findMany();
  } catch (error) {
    console.error('Error fetching GsPayDepositLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch GsPayDepositLogss');
  }
};

/**
 * Creates a new GsPayDepositLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new GsPayDepositLogs.
 * @returns A promise resolving to the created GsPayDepositLogs record.
 */
export const createGsPayDepositLogs = async (
  c: Context, 
  data: CreateGsPayDepositLogsInput
): Promise<GsPayDepositLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.gs_pay_deposit_logs.create({ data });
  } catch (error) {
    console.error('Error creating GsPayDepositLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create GsPayDepositLogs');
  }
};

/**
 * Finds a single GsPayDepositLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the GsPayDepositLogs to find.
 * @returns A promise resolving to the GsPayDepositLogs record or null if not found.
 */
export const findGsPayDepositLogsById = async (
  c: Context, 
  id: string
): Promise<GsPayDepositLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.gs_pay_deposit_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching GsPayDepositLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch GsPayDepositLogs by ID');
  }
};

/**
 * Updates a GsPayDepositLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the GsPayDepositLogs to update.
 * @param data The data to update the GsPayDepositLogs with.
 * @returns A promise resolving to the updated GsPayDepositLogs record.
 */
export const updateGsPayDepositLogs = async (
  c: Context, 
  id: string, 
  data: UpdateGsPayDepositLogsInput
): Promise<GsPayDepositLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.gs_pay_deposit_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating GsPayDepositLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update GsPayDepositLogs');
  }
};

/**
 * Deletes a GsPayDepositLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the GsPayDepositLogs to delete.
 * @returns A promise resolving to the deleted GsPayDepositLogs record.
 */
export const deleteGsPayDepositLogs = async (
  c: Context, 
  id: string
): Promise<GsPayDepositLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.gs_pay_deposit_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting GsPayDepositLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete GsPayDepositLogs');
  }
};
