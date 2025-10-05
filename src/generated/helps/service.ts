
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { helps as HelpsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createHelpsSchema, updateHelpsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateHelpsInput = z.infer<typeof createHelpsSchema>;
type UpdateHelpsInput = z.infer<typeof updateHelpsSchema>;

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
 * Finds multiple Helps records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Helps records.
 */
export const findManyHelps = async (c: Context): Promise<HelpsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.helps.findMany();
  } catch (error) {
    console.error('Error fetching Helpss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Helpss');
  }
};

/**
 * Creates a new Helps record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Helps.
 * @returns A promise resolving to the created Helps record.
 */
export const createHelps = async (
  c: Context, 
  data: CreateHelpsInput
): Promise<HelpsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.helps.create({ data });
  } catch (error) {
    console.error('Error creating Helps:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Helps');
  }
};

/**
 * Finds a single Helps record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Helps to find.
 * @returns A promise resolving to the Helps record or null if not found.
 */
export const findHelpsById = async (
  c: Context, 
  id: string
): Promise<HelpsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.helps.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Helps by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Helps by ID');
  }
};

/**
 * Updates a Helps record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Helps to update.
 * @param data The data to update the Helps with.
 * @returns A promise resolving to the updated Helps record.
 */
export const updateHelps = async (
  c: Context, 
  id: string, 
  data: UpdateHelpsInput
): Promise<HelpsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.helps.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Helps ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Helps');
  }
};

/**
 * Deletes a Helps record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Helps to delete.
 * @returns A promise resolving to the deleted Helps record.
 */
export const deleteHelps = async (
  c: Context, 
  id: string
): Promise<HelpsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.helps.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Helps ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Helps');
  }
};
