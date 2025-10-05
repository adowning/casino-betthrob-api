
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { affiliates as AffiliatesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAffiliatesSchema, updateAffiliatesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAffiliatesInput = z.infer<typeof createAffiliatesSchema>;
type UpdateAffiliatesInput = z.infer<typeof updateAffiliatesSchema>;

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
 * Finds multiple Affiliates records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Affiliates records.
 */
export const findManyAffiliates = async (c: Context): Promise<AffiliatesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.affiliates.findMany();
  } catch (error) {
    console.error('Error fetching Affiliatess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Affiliatess');
  }
};

/**
 * Creates a new Affiliates record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Affiliates.
 * @returns A promise resolving to the created Affiliates record.
 */
export const createAffiliates = async (
  c: Context, 
  data: CreateAffiliatesInput
): Promise<AffiliatesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.affiliates.create({ data });
  } catch (error) {
    console.error('Error creating Affiliates:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Affiliates');
  }
};

/**
 * Finds a single Affiliates record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Affiliates to find.
 * @returns A promise resolving to the Affiliates record or null if not found.
 */
export const findAffiliatesById = async (
  c: Context, 
  id: string
): Promise<AffiliatesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.affiliates.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Affiliates by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Affiliates by ID');
  }
};

/**
 * Updates a Affiliates record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Affiliates to update.
 * @param data The data to update the Affiliates with.
 * @returns A promise resolving to the updated Affiliates record.
 */
export const updateAffiliates = async (
  c: Context, 
  id: string, 
  data: UpdateAffiliatesInput
): Promise<AffiliatesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.affiliates.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Affiliates ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Affiliates');
  }
};

/**
 * Deletes a Affiliates record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Affiliates to delete.
 * @returns A promise resolving to the deleted Affiliates record.
 */
export const deleteAffiliates = async (
  c: Context, 
  id: string
): Promise<AffiliatesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.affiliates.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Affiliates ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Affiliates');
  }
};
