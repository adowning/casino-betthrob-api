
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { ag_payin_logs as AgPayinLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAgPayinLogsSchema, updateAgPayinLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAgPayinLogsInput = z.infer<typeof createAgPayinLogsSchema>;
type UpdateAgPayinLogsInput = z.infer<typeof updateAgPayinLogsSchema>;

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
 * Finds multiple AgPayinLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AgPayinLogs records.
 */
export const findManyAgPayinLogs = async (c: Context): Promise<AgPayinLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_payin_logs.findMany();
  } catch (error) {
    console.error('Error fetching AgPayinLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgPayinLogss');
  }
};

/**
 * Creates a new AgPayinLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AgPayinLogs.
 * @returns A promise resolving to the created AgPayinLogs record.
 */
export const createAgPayinLogs = async (
  c: Context, 
  data: CreateAgPayinLogsInput
): Promise<AgPayinLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_payin_logs.create({ data });
  } catch (error) {
    console.error('Error creating AgPayinLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AgPayinLogs');
  }
};

/**
 * Finds a single AgPayinLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgPayinLogs to find.
 * @returns A promise resolving to the AgPayinLogs record or null if not found.
 */
export const findAgPayinLogsById = async (
  c: Context, 
  id: string
): Promise<AgPayinLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_payin_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AgPayinLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgPayinLogs by ID');
  }
};

/**
 * Updates a AgPayinLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgPayinLogs to update.
 * @param data The data to update the AgPayinLogs with.
 * @returns A promise resolving to the updated AgPayinLogs record.
 */
export const updateAgPayinLogs = async (
  c: Context, 
  id: string, 
  data: UpdateAgPayinLogsInput
): Promise<AgPayinLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_payin_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AgPayinLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AgPayinLogs');
  }
};

/**
 * Deletes a AgPayinLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgPayinLogs to delete.
 * @returns A promise resolving to the deleted AgPayinLogs record.
 */
export const deleteAgPayinLogs = async (
  c: Context, 
  id: string
): Promise<AgPayinLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_payin_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AgPayinLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AgPayinLogs');
  }
};
