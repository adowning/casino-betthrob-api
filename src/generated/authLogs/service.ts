
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { auth_logs as AuthLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAuthLogsSchema, updateAuthLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAuthLogsInput = z.infer<typeof createAuthLogsSchema>;
type UpdateAuthLogsInput = z.infer<typeof updateAuthLogsSchema>;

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
 * Finds multiple AuthLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AuthLogs records.
 */
export const findManyAuthLogs = async (c: Context): Promise<AuthLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.auth_logs.findMany();
  } catch (error) {
    console.error('Error fetching AuthLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AuthLogss');
  }
};

/**
 * Creates a new AuthLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AuthLogs.
 * @returns A promise resolving to the created AuthLogs record.
 */
export const createAuthLogs = async (
  c: Context, 
  data: CreateAuthLogsInput
): Promise<AuthLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.auth_logs.create({ data });
  } catch (error) {
    console.error('Error creating AuthLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AuthLogs');
  }
};

/**
 * Finds a single AuthLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AuthLogs to find.
 * @returns A promise resolving to the AuthLogs record or null if not found.
 */
export const findAuthLogsById = async (
  c: Context, 
  id: string
): Promise<AuthLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.auth_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AuthLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AuthLogs by ID');
  }
};

/**
 * Updates a AuthLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AuthLogs to update.
 * @param data The data to update the AuthLogs with.
 * @returns A promise resolving to the updated AuthLogs record.
 */
export const updateAuthLogs = async (
  c: Context, 
  id: string, 
  data: UpdateAuthLogsInput
): Promise<AuthLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.auth_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AuthLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AuthLogs');
  }
};

/**
 * Deletes a AuthLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AuthLogs to delete.
 * @returns A promise resolving to the deleted AuthLogs record.
 */
export const deleteAuthLogs = async (
  c: Context, 
  id: string
): Promise<AuthLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.auth_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AuthLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AuthLogs');
  }
};
