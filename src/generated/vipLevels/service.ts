
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { vip_levels as VipLevelsType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createVipLevelsSchema, updateVipLevelsSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateVipLevelsInput = z.infer<typeof createVipLevelsSchema>;
type UpdateVipLevelsInput = z.infer<typeof updateVipLevelsSchema>;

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
 * Finds multiple VipLevels records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of VipLevels records.
 */
export const findManyVipLevels = async (c: Context): Promise<VipLevelsType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_levels.findMany();
  } catch (error) {
    console.error('Error fetching VipLevelss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipLevelss');
  }
};

/**
 * Creates a new VipLevels record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new VipLevels.
 * @returns A promise resolving to the created VipLevels record.
 */
export const createVipLevels = async (
  c: Context, 
  data: CreateVipLevelsInput
): Promise<VipLevelsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_levels.create({ data });
  } catch (error) {
    console.error('Error creating VipLevels:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create VipLevels');
  }
};

/**
 * Finds a single VipLevels record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipLevels to find.
 * @returns A promise resolving to the VipLevels record or null if not found.
 */
export const findVipLevelsById = async (
  c: Context, 
  id: string
): Promise<VipLevelsType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_levels.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching VipLevels by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipLevels by ID');
  }
};

/**
 * Updates a VipLevels record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipLevels to update.
 * @param data The data to update the VipLevels with.
 * @returns A promise resolving to the updated VipLevels record.
 */
export const updateVipLevels = async (
  c: Context, 
  id: string, 
  data: UpdateVipLevelsInput
): Promise<VipLevelsType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_levels.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating VipLevels ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update VipLevels');
  }
};

/**
 * Deletes a VipLevels record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipLevels to delete.
 * @returns A promise resolving to the deleted VipLevels record.
 */
export const deleteVipLevels = async (
  c: Context, 
  id: string
): Promise<VipLevelsType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_levels.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting VipLevels ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete VipLevels');
  }
};
