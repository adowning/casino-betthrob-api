
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { ag_payout_logs as AgPayoutLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAgPayoutLogsSchema, updateAgPayoutLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAgPayoutLogsInput = z.infer<typeof createAgPayoutLogsSchema>;
type UpdateAgPayoutLogsInput = z.infer<typeof updateAgPayoutLogsSchema>;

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
 * Finds multiple AgPayoutLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AgPayoutLogs records.
 */
export const findManyAgPayoutLogs = async (c: Context): Promise<AgPayoutLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_payout_logs.findMany();
  } catch (error) {
    console.error('Error fetching AgPayoutLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgPayoutLogss');
  }
};

/**
 * Creates a new AgPayoutLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AgPayoutLogs.
 * @returns A promise resolving to the created AgPayoutLogs record.
 */
export const createAgPayoutLogs = async (
  c: Context, 
  data: CreateAgPayoutLogsInput
): Promise<AgPayoutLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_payout_logs.create({ data });
  } catch (error) {
    console.error('Error creating AgPayoutLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AgPayoutLogs');
  }
};

/**
 * Finds a single AgPayoutLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgPayoutLogs to find.
 * @returns A promise resolving to the AgPayoutLogs record or null if not found.
 */
export const findAgPayoutLogsById = async (
  c: Context, 
  id: string
): Promise<AgPayoutLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_payout_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AgPayoutLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgPayoutLogs by ID');
  }
};

/**
 * Updates a AgPayoutLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgPayoutLogs to update.
 * @param data The data to update the AgPayoutLogs with.
 * @returns A promise resolving to the updated AgPayoutLogs record.
 */
export const updateAgPayoutLogs = async (
  c: Context, 
  id: string, 
  data: UpdateAgPayoutLogsInput
): Promise<AgPayoutLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_payout_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AgPayoutLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AgPayoutLogs');
  }
};

/**
 * Deletes a AgPayoutLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgPayoutLogs to delete.
 * @returns A promise resolving to the deleted AgPayoutLogs record.
 */
export const deleteAgPayoutLogs = async (
  c: Context, 
  id: string
): Promise<AgPayoutLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_payout_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AgPayoutLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AgPayoutLogs');
  }
};
