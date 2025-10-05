
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { ag_logs as AgLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAgLogsSchema, updateAgLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAgLogsInput = z.infer<typeof createAgLogsSchema>;
type UpdateAgLogsInput = z.infer<typeof updateAgLogsSchema>;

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
 * Finds multiple AgLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AgLogs records.
 */
export const findManyAgLogs = async (c: Context): Promise<AgLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_logs.findMany();
  } catch (error) {
    console.error('Error fetching AgLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgLogss');
  }
};

/**
 * Creates a new AgLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AgLogs.
 * @returns A promise resolving to the created AgLogs record.
 */
export const createAgLogs = async (
  c: Context, 
  data: CreateAgLogsInput
): Promise<AgLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_logs.create({ data });
  } catch (error) {
    console.error('Error creating AgLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AgLogs');
  }
};

/**
 * Finds a single AgLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgLogs to find.
 * @returns A promise resolving to the AgLogs record or null if not found.
 */
export const findAgLogsById = async (
  c: Context, 
  id: string
): Promise<AgLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AgLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AgLogs by ID');
  }
};

/**
 * Updates a AgLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgLogs to update.
 * @param data The data to update the AgLogs with.
 * @returns A promise resolving to the updated AgLogs record.
 */
export const updateAgLogs = async (
  c: Context, 
  id: string, 
  data: UpdateAgLogsInput
): Promise<AgLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.ag_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AgLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AgLogs');
  }
};

/**
 * Deletes a AgLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AgLogs to delete.
 * @returns A promise resolving to the deleted AgLogs record.
 */
export const deleteAgLogs = async (
  c: Context, 
  id: string
): Promise<AgLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.ag_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AgLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AgLogs');
  }
};
