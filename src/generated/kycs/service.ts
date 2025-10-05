
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { kycs as KycsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createKycsSchema, updateKycsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateKycsInput = z.infer<typeof createKycsSchema>;
type UpdateKycsInput = z.infer<typeof updateKycsSchema>;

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
 * Finds multiple Kycs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Kycs records.
 */
export const findManyKycs = async (c: Context): Promise<KycsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.kycs.findMany();
  } catch (error) {
    console.error('Error fetching Kycss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Kycss');
  }
};

/**
 * Creates a new Kycs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Kycs.
 * @returns A promise resolving to the created Kycs record.
 */
export const createKycs = async (
  c: Context, 
  data: CreateKycsInput
): Promise<KycsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.kycs.create({ data });
  } catch (error) {
    console.error('Error creating Kycs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Kycs');
  }
};

/**
 * Finds a single Kycs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Kycs to find.
 * @returns A promise resolving to the Kycs record or null if not found.
 */
export const findKycsById = async (
  c: Context, 
  id: string
): Promise<KycsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.kycs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Kycs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Kycs by ID');
  }
};

/**
 * Updates a Kycs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Kycs to update.
 * @param data The data to update the Kycs with.
 * @returns A promise resolving to the updated Kycs record.
 */
export const updateKycs = async (
  c: Context, 
  id: string, 
  data: UpdateKycsInput
): Promise<KycsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.kycs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Kycs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Kycs');
  }
};

/**
 * Deletes a Kycs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Kycs to delete.
 * @returns A promise resolving to the deleted Kycs record.
 */
export const deleteKycs = async (
  c: Context, 
  id: string
): Promise<KycsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.kycs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Kycs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Kycs');
  }
};
