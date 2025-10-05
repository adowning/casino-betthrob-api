
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { sessions as SessionsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createSessionsSchema, updateSessionsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateSessionsInput = z.infer<typeof createSessionsSchema>;
type UpdateSessionsInput = z.infer<typeof updateSessionsSchema>;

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
 * Finds multiple Sessions records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Sessions records.
 */
export const findManySessions = async (c: Context): Promise<SessionsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.sessions.findMany();
  } catch (error) {
    console.error('Error fetching Sessionss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Sessionss');
  }
};

/**
 * Creates a new Sessions record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Sessions.
 * @returns A promise resolving to the created Sessions record.
 */
export const createSessions = async (
  c: Context, 
  data: CreateSessionsInput
): Promise<SessionsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.sessions.create({ data });
  } catch (error) {
    console.error('Error creating Sessions:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Sessions');
  }
};

/**
 * Finds a single Sessions record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Sessions to find.
 * @returns A promise resolving to the Sessions record or null if not found.
 */
export const findSessionsById = async (
  c: Context, 
  id: string
): Promise<SessionsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.sessions.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Sessions by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Sessions by ID');
  }
};

/**
 * Updates a Sessions record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Sessions to update.
 * @param data The data to update the Sessions with.
 * @returns A promise resolving to the updated Sessions record.
 */
export const updateSessions = async (
  c: Context, 
  id: string, 
  data: UpdateSessionsInput
): Promise<SessionsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.sessions.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Sessions ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Sessions');
  }
};

/**
 * Deletes a Sessions record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Sessions to delete.
 * @returns A promise resolving to the deleted Sessions record.
 */
export const deleteSessions = async (
  c: Context, 
  id: string
): Promise<SessionsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.sessions.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Sessions ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Sessions');
  }
};
