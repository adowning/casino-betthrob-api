
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { otps as OtpsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createOtpsSchema, updateOtpsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateOtpsInput = z.infer<typeof createOtpsSchema>;
type UpdateOtpsInput = z.infer<typeof updateOtpsSchema>;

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
 * Finds multiple Otps records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of Otps records.
 */
export const findManyOtps = async (c: Context): Promise<OtpsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.otps.findMany();
  } catch (error) {
    console.error('Error fetching Otpss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Otpss');
  }
};

/**
 * Creates a new Otps record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new Otps.
 * @returns A promise resolving to the created Otps record.
 */
export const createOtps = async (
  c: Context, 
  data: CreateOtpsInput
): Promise<OtpsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.otps.create({ data });
  } catch (error) {
    console.error('Error creating Otps:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create Otps');
  }
};

/**
 * Finds a single Otps record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Otps to find.
 * @returns A promise resolving to the Otps record or null if not found.
 */
export const findOtpsById = async (
  c: Context, 
  id: string
): Promise<OtpsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.otps.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching Otps by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch Otps by ID');
  }
};

/**
 * Updates a Otps record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Otps to update.
 * @param data The data to update the Otps with.
 * @returns A promise resolving to the updated Otps record.
 */
export const updateOtps = async (
  c: Context, 
  id: string, 
  data: UpdateOtpsInput
): Promise<OtpsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.otps.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating Otps ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update Otps');
  }
};

/**
 * Deletes a Otps record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the Otps to delete.
 * @returns A promise resolving to the deleted Otps record.
 */
export const deleteOtps = async (
  c: Context, 
  id: string
): Promise<OtpsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.otps.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting Otps ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete Otps');
  }
};
