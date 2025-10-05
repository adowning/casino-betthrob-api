
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { gs_pay_withdraw_logs as GsPayWithdrawLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createGsPayWithdrawLogsSchema, updateGsPayWithdrawLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateGsPayWithdrawLogsInput = z.infer<typeof createGsPayWithdrawLogsSchema>;
type UpdateGsPayWithdrawLogsInput = z.infer<typeof updateGsPayWithdrawLogsSchema>;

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
 * Finds multiple GsPayWithdrawLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of GsPayWithdrawLogs records.
 */
export const findManyGsPayWithdrawLogs = async (c: Context): Promise<GsPayWithdrawLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.gs_pay_withdraw_logs.findMany();
  } catch (error) {
    console.error('Error fetching GsPayWithdrawLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch GsPayWithdrawLogss');
  }
};

/**
 * Creates a new GsPayWithdrawLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new GsPayWithdrawLogs.
 * @returns A promise resolving to the created GsPayWithdrawLogs record.
 */
export const createGsPayWithdrawLogs = async (
  c: Context, 
  data: CreateGsPayWithdrawLogsInput
): Promise<GsPayWithdrawLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.gs_pay_withdraw_logs.create({ data });
  } catch (error) {
    console.error('Error creating GsPayWithdrawLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create GsPayWithdrawLogs');
  }
};

/**
 * Finds a single GsPayWithdrawLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the GsPayWithdrawLogs to find.
 * @returns A promise resolving to the GsPayWithdrawLogs record or null if not found.
 */
export const findGsPayWithdrawLogsById = async (
  c: Context, 
  id: string
): Promise<GsPayWithdrawLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.gs_pay_withdraw_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching GsPayWithdrawLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch GsPayWithdrawLogs by ID');
  }
};

/**
 * Updates a GsPayWithdrawLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the GsPayWithdrawLogs to update.
 * @param data The data to update the GsPayWithdrawLogs with.
 * @returns A promise resolving to the updated GsPayWithdrawLogs record.
 */
export const updateGsPayWithdrawLogs = async (
  c: Context, 
  id: string, 
  data: UpdateGsPayWithdrawLogsInput
): Promise<GsPayWithdrawLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.gs_pay_withdraw_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating GsPayWithdrawLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update GsPayWithdrawLogs');
  }
};

/**
 * Deletes a GsPayWithdrawLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the GsPayWithdrawLogs to delete.
 * @returns A promise resolving to the deleted GsPayWithdrawLogs record.
 */
export const deleteGsPayWithdrawLogs = async (
  c: Context, 
  id: string
): Promise<GsPayWithdrawLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.gs_pay_withdraw_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting GsPayWithdrawLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete GsPayWithdrawLogs');
  }
};
