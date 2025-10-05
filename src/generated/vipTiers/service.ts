
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { vip_tiers as VipTiersType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createVipTiersSchema, updateVipTiersSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateVipTiersInput = z.infer<typeof createVipTiersSchema>;
type UpdateVipTiersInput = z.infer<typeof updateVipTiersSchema>;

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
 * Finds multiple VipTiers records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of VipTiers records.
 */
export const findManyVipTiers = async (c: Context): Promise<VipTiersType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_tiers.findMany();
  } catch (error) {
    console.error('Error fetching VipTierss:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipTierss');
  }
};

/**
 * Creates a new VipTiers record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new VipTiers.
 * @returns A promise resolving to the created VipTiers record.
 */
export const createVipTiers = async (
  c: Context, 
  data: CreateVipTiersInput
): Promise<VipTiersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_tiers.create({ data });
  } catch (error) {
    console.error('Error creating VipTiers:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create VipTiers');
  }
};

/**
 * Finds a single VipTiers record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipTiers to find.
 * @returns A promise resolving to the VipTiers record or null if not found.
 */
export const findVipTiersById = async (
  c: Context, 
  id: string
): Promise<VipTiersType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_tiers.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching VipTiers by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipTiers by ID');
  }
};

/**
 * Updates a VipTiers record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipTiers to update.
 * @param data The data to update the VipTiers with.
 * @returns A promise resolving to the updated VipTiers record.
 */
export const updateVipTiers = async (
  c: Context, 
  id: string, 
  data: UpdateVipTiersInput
): Promise<VipTiersType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_tiers.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating VipTiers ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update VipTiers');
  }
};

/**
 * Deletes a VipTiers record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipTiers to delete.
 * @returns A promise resolving to the deleted VipTiers record.
 */
export const deleteVipTiers = async (
  c: Context, 
  id: string
): Promise<VipTiersType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_tiers.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting VipTiers ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete VipTiers');
  }
};
