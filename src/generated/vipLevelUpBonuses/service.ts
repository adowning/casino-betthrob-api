
import type { PrismaClient } from 'src/prisma/client';
// We need to import the actual model type separately when verbatimModuleSyntax is true
import type { vip_level_up_bonuses as VipLevelUpBonusesType } from 'src/prisma/client';
// Import input types from Zod schemas (adjust path if necessary)
import { createVipLevelUpBonusesSchema, updateVipLevelUpBonusesSchema } from './schema';
import { z } from 'zod';
import type { Context } from 'hono';

// Define types inferred from Zod schemas for input validation
type CreateVipLevelUpBonusesInput = z.infer<typeof createVipLevelUpBonusesSchema>;
type UpdateVipLevelUpBonusesInput = z.infer<typeof updateVipLevelUpBonusesSchema>;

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
 * Finds multiple VipLevelUpBonuses records.
 * @param c The Hono context containing the Prisma client.
 * @returns A promise resolving to an array of VipLevelUpBonuses records.
 */
export const findManyVipLevelUpBonuses = async (c: Context): Promise<VipLevelUpBonusesType[]> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_level_up_bonuses.findMany();
  } catch (error) {
    console.error('Error fetching VipLevelUpBonusess:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipLevelUpBonusess');
  }
};

/**
 * Creates a new VipLevelUpBonuses record.
 * @param c The Hono context containing the Prisma client.
 * @param data The data for the new VipLevelUpBonuses.
 * @returns A promise resolving to the created VipLevelUpBonuses record.
 */
export const createVipLevelUpBonuses = async (
  c: Context, 
  data: CreateVipLevelUpBonusesInput
): Promise<VipLevelUpBonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_level_up_bonuses.create({ data });
  } catch (error) {
    console.error('Error creating VipLevelUpBonuses:', error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not create VipLevelUpBonuses');
  }
};

/**
 * Finds a single VipLevelUpBonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipLevelUpBonuses to find.
 * @returns A promise resolving to the VipLevelUpBonuses record or null if not found.
 */
export const findVipLevelUpBonusesById = async (
  c: Context, 
  id: string
): Promise<VipLevelUpBonusesType | null> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_level_up_bonuses.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error(`Error fetching VipLevelUpBonuses by ID ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not fetch VipLevelUpBonuses by ID');
  }
};

/**
 * Updates a VipLevelUpBonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipLevelUpBonuses to update.
 * @param data The data to update the VipLevelUpBonuses with.
 * @returns A promise resolving to the updated VipLevelUpBonuses record.
 */
export const updateVipLevelUpBonuses = async (
  c: Context, 
  id: string, 
  data: UpdateVipLevelUpBonusesInput
): Promise<VipLevelUpBonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    // Input data is assumed to be validated by Zod schema in the route handler
    return await prisma.vip_level_up_bonuses.update({
      where: { id: id },
      data,
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error updating VipLevelUpBonuses ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not update VipLevelUpBonuses');
  }
};

/**
 * Deletes a VipLevelUpBonuses record by its ID.
 * @param c The Hono context containing the Prisma client.
 * @param id The ID of the VipLevelUpBonuses to delete.
 * @returns A promise resolving to the deleted VipLevelUpBonuses record.
 */
export const deleteVipLevelUpBonuses = async (
  c: Context, 
  id: string
): Promise<VipLevelUpBonusesType> => {
  try {
    const prisma = getPrismaClient(c);
    return await prisma.vip_level_up_bonuses.delete({
      where: { id: id },
    });
  } catch (error) {
    // TODO: Differentiate between Prisma's P2025 error (Record not found) and other errors
    console.error(`Error deleting VipLevelUpBonuses ${id}:`, error);
    // TODO: Implement more specific error handling and logging
    throw new Error('Could not delete VipLevelUpBonuses');
  }
};
