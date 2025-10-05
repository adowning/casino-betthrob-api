
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { referral_codes as ReferralCodesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createReferralCodesSchema, updateReferralCodesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateReferralCodesInput = z.infer<typeof createReferralCodesSchema>;
type UpdateReferralCodesInput = z.infer<typeof updateReferralCodesSchema>;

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
 * Finds multiple ReferralCodes records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of ReferralCodes records.
 */
export const findManyReferralCodes = async (c: Context): Promise<ReferralCodesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.referral_codes.findMany();
  } catch (error) {
    console.error('Error fetching ReferralCodess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch ReferralCodess');
  }
};

/**
 * Creates a new ReferralCodes record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new ReferralCodes.
 * @returns A promise resolving to the created ReferralCodes record.
 */
export const createReferralCodes = async (
  c: Context, 
  data: CreateReferralCodesInput
): Promise<ReferralCodesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.referral_codes.create({ data });
  } catch (error) {
    console.error('Error creating ReferralCodes:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create ReferralCodes');
  }
};

/**
 * Finds a single ReferralCodes record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the ReferralCodes to find.
 * @returns A promise resolving to the ReferralCodes record or null if not found.
 */
export const findReferralCodesById = async (
  c: Context, 
  id: string
): Promise<ReferralCodesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.referral_codes.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching ReferralCodes by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch ReferralCodes by ID');
  }
};

/**
 * Updates a ReferralCodes record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the ReferralCodes to update.
 * @param data The data to update the ReferralCodes with.
 * @returns A promise resolving to the updated ReferralCodes record.
 */
export const updateReferralCodes = async (
  c: Context, 
  id: string, 
  data: UpdateReferralCodesInput
): Promise<ReferralCodesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.referral_codes.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating ReferralCodes ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update ReferralCodes');
  }
};

/**
 * Deletes a ReferralCodes record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the ReferralCodes to delete.
 * @returns A promise resolving to the deleted ReferralCodes record.
 */
export const deleteReferralCodes = async (
  c: Context, 
  id: string
): Promise<ReferralCodesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.referral_codes.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting ReferralCodes ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete ReferralCodes');
  }
};
