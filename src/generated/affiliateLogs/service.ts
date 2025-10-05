
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { affiliate_logs as AffiliateLogsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createAffiliateLogsSchema, updateAffiliateLogsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateAffiliateLogsInput = z.infer<typeof createAffiliateLogsSchema>;
type UpdateAffiliateLogsInput = z.infer<typeof updateAffiliateLogsSchema>;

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
 * Finds multiple AffiliateLogs records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of AffiliateLogs records.
 */
export const findManyAffiliateLogs = async (c: Context): Promise<AffiliateLogsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.affiliate_logs.findMany();
  } catch (error) {
    console.error('Error fetching AffiliateLogss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AffiliateLogss');
  }
};

/**
 * Creates a new AffiliateLogs record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new AffiliateLogs.
 * @returns A promise resolving to the created AffiliateLogs record.
 */
export const createAffiliateLogs = async (
  c: Context, 
  data: CreateAffiliateLogsInput
): Promise<AffiliateLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.affiliate_logs.create({ data });
  } catch (error) {
    console.error('Error creating AffiliateLogs:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create AffiliateLogs');
  }
};

/**
 * Finds a single AffiliateLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AffiliateLogs to find.
 * @returns A promise resolving to the AffiliateLogs record or null if not found.
 */
export const findAffiliateLogsById = async (
  c: Context, 
  id: string
): Promise<AffiliateLogsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.affiliate_logs.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching AffiliateLogs by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch AffiliateLogs by ID');
  }
};

/**
 * Updates a AffiliateLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AffiliateLogs to update.
 * @param data The data to update the AffiliateLogs with.
 * @returns A promise resolving to the updated AffiliateLogs record.
 */
export const updateAffiliateLogs = async (
  c: Context, 
  id: string, 
  data: UpdateAffiliateLogsInput
): Promise<AffiliateLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.affiliate_logs.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating AffiliateLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update AffiliateLogs');
  }
};

/**
 * Deletes a AffiliateLogs record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the AffiliateLogs to delete.
 * @returns A promise resolving to the deleted AffiliateLogs record.
 */
export const deleteAffiliateLogs = async (
  c: Context, 
  id: string
): Promise<AffiliateLogsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.affiliate_logs.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting AffiliateLogs ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete AffiliateLogs');
  }
};
